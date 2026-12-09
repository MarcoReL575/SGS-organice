import { integer, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";
import { services } from "./services_schema";

export const serviceEvidences = pgTable("service_evidences", {
  id: uuid("id").defaultRandom().primaryKey(),
  serviceId: uuid("serviceId").notNull().references(()=> services.id, { onDelete: "restrict" } ),
  clientName: text('atiende').notNull(),
  comments: text('comentarios').notNull(),
  startService: timestamp('fecha inicio', { withTimezone: true, mode: "date" }).notNull(),
  endService: timestamp('fecha fin', { withTimezone: true, mode: "date" }).notNull(),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).defaultNow(),
  clientVoBo:  text('VoBo_cliente').notNull(),
});