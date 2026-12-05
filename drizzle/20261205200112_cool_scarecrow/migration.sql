CREATE TYPE "service_active" AS ENUM('active', 'inactive');--> statement-breakpoint
ALTER TABLE "services" ADD COLUMN "isActive" "service_active" DEFAULT 'active'::"service_active" NOT NULL;