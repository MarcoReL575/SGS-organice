import { services } from "@/src/db";
import z from "zod";
import { ServiceSchema } from "../schema/serviceSchemas";


export type ServicioSelect = typeof services.$inferSelect;
export type ServicioInsert = typeof services.$inferInsert;

export type ServiceForm = z.infer< typeof ServiceSchema >