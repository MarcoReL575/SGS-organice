import { integer, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { services } from "./services_schema";

export const serviceEvidences = pgTable("service_evidences", {
  id: uuid("id").defaultRandom().primaryKey(),
  serviceId: uuid("serviceId").notNull().references(()=> services.id, { onDelete: "restrict" } ),
  comments: text('comentarios').notNull(),
  submittedAt: timestamp("submitted_at", {
    withTimezone: true,
  })
});