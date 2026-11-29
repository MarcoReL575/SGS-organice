import { db } from "@/src";
import { ServicioInsert } from "../types/serviceTypes";
import { services } from "@/src/db";

export interface IServicioRepository {
    addService(service: ServicioInsert): Promise< void >;
}

class ServicioRepository implements IServicioRepository {
    async addService(service: ServicioInsert): Promise<void> {
        const { clientId, createdByUser, scheduledAt, serviceType, siteId } = service;
        await db
            .insert(services)
            .values({
                clientId,
                createdByUser, 
                scheduledAt,
                serviceType,
                siteId
            })
    }
}

export const servicioRepository = new ServicioRepository();
