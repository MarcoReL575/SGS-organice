import { db } from "@/src";
import { ServiceInfo, ServiceStatus, ServicioInsert, ServicioSelect } from "../types/serviceTypes";
import { services } from "@/src/db";

export interface IServicioRepository {
    addService(service: ServicioInsert): Promise< void >;
    selectAllService(): Promise<ServiceInfo[]>
}

class ServicioRepository implements IServicioRepository {
    async addService(service: ServicioInsert): Promise<void> {
        const { clientId, createdByUser, scheduledAt, serviceType, siteId, idc} = service;
        await db
            .insert(services)
            .values({
                clientId,
                createdByUser, 
                scheduledAt,
                serviceType,
                siteId,
                idc
            })
    }

    async selectAllService(): Promise< ServiceInfo[] > {
        const service = await db.query.services.findMany({
            with: {
                client: {
                    columns: {
                        name: true,
                    },
                },
                site: {
                    columns: {
                        name: true,
                        status: true,
                        street: true,
                        state: true,
                        city: true,
                        postalCode: true,
                        affiliationNumber: true,
                        exteriorNumber: true,
                        createdAt: true
                    }
                },
                engenieer: {
                    columns: {
                        name: true
                    }
                }
            },
            orderBy: {
                scheduledAt: "asc"
            }
        });
        return service;
    }
}

export const servicioRepository = new ServicioRepository();
