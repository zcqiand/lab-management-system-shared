#!/usr/bin/env python3
"""OpenAPI tag 过滤器 — REQ-2026-044 批④（ADR-0062）家族单一 filter。

shared 主 spec 恢复含 M06/M04 后，消费方按需裁面：
  --drop-tags t1,t2  去掉挂这些 tag 的 path（8 后端栈 gen 面维持批②摘面形状）
  --keep-tags t1,t2  只留挂这些 tag 的 path（rules api-types 对拍面）

规则：保序（dict 插入序=原文件序）；paths 过滤后做可达 schema BFS 剪枝
（未被剩余 path 引用的 component schemas 删除）；tags 段同步裁剪。
输出为消费方 gen 管道的瞬时输入，不落库不提交。

用法：
  python filter-openapi.py <in.yaml> <out.yaml> --drop-tags calc,calculation-methods,...
  python filter-openapi.py <in.yaml> <out.yaml> --keep-tags calc,...
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

import yaml

# js-yaml 发射的 YAML 1.2 文档里裸 "=" 标量（如枚举值 =）会被 PyYAML 的 YAML 1.1
# 解析器挂 tag:yaml.org,2002:value——覆盖为按标量原值读入。
yaml.SafeLoader.add_constructor(
    "tag:yaml.org,2002:value", lambda loader, node: loader.construct_scalar(node)
)


# $ref JSON-pointer 转义（~0 → ~、~1 → /）
def _ptr_escape(name: str) -> str:
    return name.replace("~", "~0").replace("/", "~1")


def collect_refs(node) -> set[str]:
    """递归收集节点内所有 '#/components/schemas/X' 的 X。"""
    found: set[str] = set()
    if isinstance(node, dict):
        for key, value in node.items():
            if (
                key == "$ref"
                and isinstance(value, str)
                and value.startswith("#/components/schemas/")
            ):
                found.add(value[len("#/components/schemas/") :])
            else:
                found |= collect_refs(value)
    elif isinstance(node, list):
        for item in node:
            found |= collect_refs(item)
    return found


def main() -> int:
    parser = argparse.ArgumentParser(description="OpenAPI tag 过滤（保序 + 可达 schema 剪枝）")
    parser.add_argument("src", help="输入 openapi.yaml")
    parser.add_argument("dst", help="输出 yaml（瞬时产物）")
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument("--drop-tags", help="逗号分隔 tag 名，删除挂这些 tag 的 path")
    group.add_argument("--keep-tags", help="逗号分隔 tag 名，只保留挂这些 tag 的 path")
    args = parser.parse_args()

    tags = [t.strip() for t in (args.drop_tags or args.keep_tags).split(",") if t.strip()]
    doc = yaml.safe_load(Path(args.src).read_text(encoding="utf-8"))

    paths = doc.get("paths") or {}
    kept_paths = {}
    for path, item in paths.items():
        if not isinstance(item, dict):
            kept_paths[path] = item
            continue
        ops = {
            k: v
            for k, v in item.items()
            if k.lower() in {"get", "put", "post", "delete", "patch", "head", "options", "trace"}
        }
        if not ops:
            kept_paths[path] = item  # 非 path-item 键（x- 扩展等）原样保留
            continue
        op_tags = {t for op in ops.values() for t in (op.get("tags") or [])}
        hit = bool(op_tags & set(tags))
        wanted = (not hit) if args.drop_tags else hit
        if wanted:
            kept_paths[path] = item

    doc["paths"] = kept_paths

    # 可达 schema 剪枝：从剩余 paths（及 document 级参数/webhooks 等）BFS
    schemas = (doc.get("components") or {}).get("schemas") or {}
    reachable = collect_refs(kept_paths)
    seen: set[str] = set()
    while reachable:
        new_refs: set[str] = set()
        for name in reachable:
            body = schemas.get(name)
            if body is not None:
                new_refs |= collect_refs(body)
        seen |= reachable
        reachable = new_refs - seen
    doc.setdefault("components", {})["schemas"] = {k: v for k, v in schemas.items() if k in seen}

    # tags 段同步裁剪（保留未声明 tag 清单的原样语义：只删命中面）
    for tag_def in doc.get("tags", [])[:]:
        if (
            args.keep_tags
            and tag_def.get("name") not in tags
            or args.drop_tags
            and tag_def.get("name") in tags
        ):
            doc["tags"].remove(tag_def)

    text = yaml.safe_dump(doc, allow_unicode=True, sort_keys=False, width=10_000)
    Path(args.dst).write_text(text, encoding="utf-8")

    kept_n = len(kept_paths)
    total_n = len(paths)
    print(
        f"[filter-openapi] {'drop' if args.drop_tags else 'keep'} {len(tags)} tags "
        f"→ {kept_n}/{total_n} paths, schemas {len(doc['components']['schemas'])}/{len(schemas)}"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
