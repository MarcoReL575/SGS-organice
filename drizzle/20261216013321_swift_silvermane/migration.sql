CREATE TYPE "client_status" AS ENUM('active', 'inactive');--> statement-breakpoint
CREATE TYPE "client_site_status" AS ENUM('active', 'inactive');--> statement-breakpoint
CREATE TYPE "service_active" AS ENUM('active', 'inactive');--> statement-breakpoint
CREATE TYPE "service_status" AS ENUM('asignado', 'aceptado', 'en_transito', 'en_sitio', 'pendiente', 'en_revision', 'correccion', 'finalizado', 'cancelado');--> statement-breakpoint
CREATE TABLE "account" (
	"id" text PRIMARY KEY,
	"account_id" text NOT NULL,
	"provider_id" text NOT NULL,
	"user_id" text NOT NULL,
	"access_token" text,
	"refresh_token" text,
	"id_token" text,
	"access_token_expires_at" timestamp,
	"refresh_token_expires_at" timestamp,
	"scope" text,
	"password" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" text PRIMARY KEY,
	"expires_at" timestamp NOT NULL,
	"token" text NOT NULL UNIQUE,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp NOT NULL,
	"ip_address" text,
	"user_agent" text,
	"user_id" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" text PRIMARY KEY,
	"name" text NOT NULL,
	"email" text NOT NULL UNIQUE,
	"email_verified" boolean DEFAULT false NOT NULL,
	"image" text,
	"role" text DEFAULT 'ingeniero' NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "verification" (
	"id" text PRIMARY KEY,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "clients" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" varchar(150) NOT NULL,
	"contact_name" varchar(150) NOT NULL,
	"email" varchar(255) NOT NULL,
	"phone" varchar(30) NOT NULL,
	"status" "client_status" DEFAULT 'active'::"client_status" NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "client_sites" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"client_id" uuid NOT NULL,
	"name" varchar(150) NOT NULL,
	"affiliation_number" varchar(20),
	"street" varchar(150) NOT NULL,
	"number" varchar(20),
	"city" varchar(100) NOT NULL,
	"state" varchar(100) NOT NULL,
	"postal_code" varchar(10),
	"status" "client_site_status" DEFAULT 'active'::"client_site_status" NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "evidences_images" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"serviceId" uuid NOT NULL,
	"file_name" varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invitations" (
	"id" text PRIMARY KEY,
	"email" text NOT NULL,
	"role" text NOT NULL,
	"token" text NOT NULL UNIQUE,
	"status" text DEFAULT 'pending' NOT NULL,
	"invited_by" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"expires_at" timestamp NOT NULL,
	"used_at" timestamp,
	"user_id" text
);
--> statement-breakpoint
CREATE TABLE "service_evidences" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"serviceId" uuid NOT NULL,
	"atiende" text NOT NULL,
	"comentarios" text NOT NULL,
	"fecha inicio" timestamp with time zone NOT NULL,
	"fecha fin" timestamp with time zone NOT NULL,
	"submitted_at" timestamp with time zone DEFAULT now(),
	"VoBo_cliente" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "services" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"client_id" uuid NOT NULL,
	"site_id" uuid NOT NULL,
	"ingeniero_asignado" text,
	"isActive" "service_active" DEFAULT 'active'::"service_active" NOT NULL,
	"service_type" varchar(100) NOT NULL,
	"scheduled_at" timestamp with time zone NOT NULL,
	"status" "service_status" DEFAULT 'asignado'::"service_status" NOT NULL,
	"created_by_user" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"cancelled_at" timestamp,
	"cancelled_by_user" text,
	"cancellation_reason" text
);
--> statement-breakpoint
CREATE INDEX "account_userId_idx" ON "account" ("user_id");--> statement-breakpoint
CREATE INDEX "session_userId_idx" ON "session" ("user_id");--> statement-breakpoint
CREATE INDEX "verification_identifier_idx" ON "verification" ("identifier");--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "client_sites" ADD CONSTRAINT "client_sites_client_id_clients_id_fkey" FOREIGN KEY ("client_id") REFERENCES "clients"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "evidences_images" ADD CONSTRAINT "evidences_images_serviceId_services_id_fkey" FOREIGN KEY ("serviceId") REFERENCES "services"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "invitations" ADD CONSTRAINT "invitations_invited_by_user_id_fkey" FOREIGN KEY ("invited_by") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "invitations" ADD CONSTRAINT "invitations_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "service_evidences" ADD CONSTRAINT "service_evidences_serviceId_services_id_fkey" FOREIGN KEY ("serviceId") REFERENCES "services"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "services" ADD CONSTRAINT "services_client_id_clients_id_fkey" FOREIGN KEY ("client_id") REFERENCES "clients"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "services" ADD CONSTRAINT "services_site_id_client_sites_id_fkey" FOREIGN KEY ("site_id") REFERENCES "client_sites"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "services" ADD CONSTRAINT "services_ingeniero_asignado_user_id_fkey" FOREIGN KEY ("ingeniero_asignado") REFERENCES "user"("id");--> statement-breakpoint
ALTER TABLE "services" ADD CONSTRAINT "services_created_by_user_user_id_fkey" FOREIGN KEY ("created_by_user") REFERENCES "user"("id") ON DELETE RESTRICT;--> statement-breakpoint
ALTER TABLE "services" ADD CONSTRAINT "services_cancelled_by_user_user_id_fkey" FOREIGN KEY ("cancelled_by_user") REFERENCES "user"("id") ON DELETE RESTRICT;