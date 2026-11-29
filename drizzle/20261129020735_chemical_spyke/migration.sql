ALTER TABLE "services" ADD COLUMN "ingeniero_asignado" text;--> statement-breakpoint
ALTER TABLE "clients" ALTER COLUMN "contact_name" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "clients" ALTER COLUMN "email" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "clients" ALTER COLUMN "phone" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "services" ADD CONSTRAINT "services_ingeniero_asignado_user_id_fkey" FOREIGN KEY ("ingeniero_asignado") REFERENCES "user"("id");