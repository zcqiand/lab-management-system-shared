ALTER TABLE "inspection_calculation_methods" DROP CONSTRAINT "calc_rule_report_fk";
--> statement-breakpoint
ALTER TABLE "inspection_calculation_methods" DROP COLUMN IF EXISTS "report_name_code";