ALTER TABLE "service_evidences" ADD COLUMN "atiende" text NOT NULL;--> statement-breakpoint
ALTER TABLE "service_evidences" ADD COLUMN "fecha inicio" timestamp with time zone NOT NULL;--> statement-breakpoint
ALTER TABLE "service_evidences" ADD COLUMN "fecha fin" timestamp with time zone NOT NULL;--> statement-breakpoint
ALTER TABLE "service_evidences" ALTER COLUMN "submitted_at" SET DEFAULT now();