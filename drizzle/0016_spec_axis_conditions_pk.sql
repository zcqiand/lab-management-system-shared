-- V020 同款人工回填：条件列 NULL→''（drizzle generate 不生成回填；漏插 SET NOT NULL 直接炸 NULL 行）
UPDATE "inspection_technical_requirements" SET "conditions" = '' WHERE "conditions" IS NULL;--> statement-breakpoint
ALTER TABLE "inspection_technical_requirements" ALTER COLUMN "conditions" SET DEFAULT '';--> statement-breakpoint
ALTER TABLE "inspection_technical_requirements" ALTER COLUMN "conditions" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "inspection_technical_requirements" DROP CONSTRAINT "inspection_technical_requirements_pkey";
--> statement-breakpoint
ALTER TABLE "inspection_technical_requirements" ADD CONSTRAINT "inspection_technical_requirements_pkey" PRIMARY KEY("inspection_object_code","inspection_parameter_code","judgment_standard_code","conditions","brand","model","spec","grade","sieve");