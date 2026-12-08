CREATE TABLE "evidences_images" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"serviceId" uuid NOT NULL,
	"file_name" varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "service_evidences" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"serviceId" uuid NOT NULL,
	"comentarios" text NOT NULL,
	"submitted_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "evidences_images" ADD CONSTRAINT "evidences_images_serviceId_services_id_fkey" FOREIGN KEY ("serviceId") REFERENCES "services"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "service_evidences" ADD CONSTRAINT "service_evidences_serviceId_services_id_fkey" FOREIGN KEY ("serviceId") REFERENCES "services"("id") ON DELETE RESTRICT;