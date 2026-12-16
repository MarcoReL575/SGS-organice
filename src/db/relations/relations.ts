import { defineRelations } from "drizzle-orm";
import * as schema from "../index";

// Un cliente tiene muchas ubicaciones
export const clientsRelations = defineRelations(schema, (r) => ({
    clients: {
        sites: r.many.clientSites(),
        services: r.many.services(),
    },
    clientSites: {
        client: r.one.clients({
            from: r.clientSites.clientId,
            to: r.clients.id,
        }),
        services: r.many.services(),
    },
    services: {
        client: r.one.clients({
            from: r.services.clientId,
            to: r.clients.id,
        }),
        site: r.one.clientSites({
            from: r.services.siteId,
            to:  r.clientSites.id,
        }),
        createdBy: r.one.user({
            from: r.services.createdByUser,
            to: r.user.id,
        }),
        engenieer: r.one.user({
            from: r.services.idc,
            to: r.user.id,
        }),
        evidences: r.many.serviceEvidences(),
        images: r.many.evidencesImages(),
    },
    serviceEvidences: {
        service: r.one.services({
            from: r.serviceEvidences.serviceId,   
            to: r.services.id,
        }),
        images: r.many.evidencesImages({
            from: r.serviceEvidences.serviceId,
            to: r.evidencesImages.serviceId,
        }),
    },
    evidencesImages: {
        service: r.one.services({
            from: r.evidencesImages.serviceId,
            to: r.services.id,
        }),
        evidence: r.one.serviceEvidences({
            from: r.evidencesImages.serviceId,
            to: r.serviceEvidences.serviceId,
        }),
    },
}));