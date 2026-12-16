import { pgTable, uuid, varchar } from "drizzle-orm/pg-core";
import { services } from "./services_schema";

export const evidencesImages = pgTable('evidences_images', {
    id: uuid("id").defaultRandom().primaryKey(),
    serviceId: uuid("serviceId").notNull().references(()=> services.id, { onDelete: "restrict" } ),
    fileName: varchar("file_name", { length: 255 }).notNull(),
})