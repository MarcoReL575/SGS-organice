import { services } from "@/src/db";
import z from "zod";
import { EvidenceServiceSchema, ServiceSchema } from "../schema/serviceSchemas";
import { serviceEvidences } from "@/src/db/schema/service-evidences";
import { evidencesImages } from "@/src/db/schema/evidences-images";
import { TypeOf } from "zod/v3";



export type ServicioSelect = typeof services.$inferSelect;
export type ServicioInsert = typeof services.$inferInsert;

export type ServiceForm = z.infer< typeof ServiceSchema >;

export type ServiceStatus = "asignado" | "aceptado" | "en_transito" | "en_sitio" | "pendiente" | "en_revision" | "correccion" | "finalizado" | "cancelado";

export type SelectServiceEvidence = typeof serviceEvidences.$inferSelect;
export type InsertServiceEvidence = typeof serviceEvidences.$inferInsert;

export type SelectEvidencesImages = typeof evidencesImages.$inferSelect;
export type InsertEvidencesImages = typeof evidencesImages.$inferInsert;

export type EvidenceServiceInsertForm = z.infer<typeof EvidenceServiceSchema>;

export type ServiceInfo = {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    status: ServiceStatus;
    clientId: string;
    siteId: string;
    idc: string | null;
    serviceType: string;
    scheduledAt: Date;
    createdByUser: string;
    cancelledAt: Date | null;
    cancelledByUser: string | null;
    cancellationReason: string | null;
    client: {
        name: string;
    } | null;
    engenieer: {
        name: string;
    } | null;
    site: {
        name: string;
        status: "active" | "inactive";
        createdAt: Date;
        affiliationNumber: string | null;
        street: string;
        exteriorNumber: string | null;
        city: string;
        state: string;
        postalCode: string | null;
    } | null;
}


export type ServiceEvidence = {
    id: string;
    serviceId: string;
    clientName: string;
    comments: string;
    startService: Date;
    endService: Date;
    submittedAt: Date | null;
    clientVoBo: string;
    images: {
        id: string;
        serviceId: string;
        fileName: string;
    }[],
} | undefined