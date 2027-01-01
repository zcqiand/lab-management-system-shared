using TypeSpec.Http;

// M03.F03 样品管理（数据录入的样品维度）— CRUD
@route("/samples")
@tag("samples")
namespace Lab.Management.Shared.Samples {
  // M03.F03.I01 样品列表
  @get
  @doc("分页 1 基切片：page 缺省 1，pageSize 缺省 20，返回对应页 items 与 total。")
  op listSamples(
    @query page?: int32,
    @query pageSize?: int32,
    @query receiptId?: string,
    @query keyword?: string,
  ): Page<Sample> | ErrorResponse;

  // M03.F03.I03 创建样品
  @post
  op createSample(@body body: CreateSampleRequest): Sample | ErrorResponse;

  // M03.F03.I02 样品详情
  @get
  @route("/{id}")
  op getSample(@path id: string): Sample | ErrorResponse;

  // M03.F01.I07 ext 字段补录（独立端点：sample.ext 字段按当前类别 extFields 补录）
  @put
  @route("/{id}/ext")
  op updateSampleExt(@path id: string, @body body: UpdateSampleExtRequest): Sample | ErrorResponse;

// M03.F03.I04 更新样品
  @put
  @route("/{id}")
  op updateSample(@path id: string, @body body: UpdateSampleRequest): Sample | ErrorResponse;

  // M03.F03.I05 删除样品
  @delete
  @route("/{id}")
  op deleteSample(@path id: string): void | ErrorResponse;
}