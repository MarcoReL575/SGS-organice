import { db } from "@/src";
import { InsertServiceEvidence, SelectEvidencesImages, SelectServiceEvidence, ServiceEvidence, ServiceInfo, ServiceStatus, ServicioInsert, ServicioSelect } from "../types/serviceTypes";
import { services } from "@/src/db";
import { and, eq, gte, ne, notInArray, or } from "drizzle-orm";
import { evidencesImages } from "@/src/db/schema/evidences-images";
import { serviceEvidences } from "@/src/db/schema/service-evidences";

export interface IServicioRepository {
    addService(service: ServicioInsert): Promise< void >;
    selectCurrentServices(): Promise<ServiceInfo[]>;
    selectAllServices(from?: Date, to?: Date): Promise<ServiceInfo[]>;
    selectCurrentLastServices(limit: number): Promise<ServiceInfo[]>;
    selectService(serviceId: string): Promise<ServicioSelect>;
    setService(serviceId: string, service: ServicioInsert): Promise<void>;
    setDeleteService(serviceId: string): Promise<void>;
    setRecoverService(serviceId: string): Promise<void>;
    selectServicesByEngineer(userId: string): Promise< ServiceInfo[] >;
    setStatusService(serviceId: string, statusService: string): Promise<void>;

    selectRevServices(): Promise< ServiceInfo[] >;
    selectLastRevServices(): Promise< ServiceInfo[] >;
    selectRevImagesEvidence(serviceId: string): Promise< ServiceEvidence >;

    addImagesEvidences(fileName: string, serviceId: string): Promise< void >;
    selectImages(serviceId: string): Promise< SelectEvidencesImages[] >;
    addEvidences(serviceInfo: InsertServiceEvidence): Promise< void >;
    selectEvidences(serviceId: string): Promise< SelectServiceEvidence >;
    setEvidences(evidencesId: string, serviceInfo: InsertServiceEvidence): Promise<void>;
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

    async selectCurrentServices(): Promise< ServiceInfo[] > {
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
            where: {
                scheduledAt: {
                    gte: new Date()
                },
                status: {
                    notIn: ['finalizado', 'en_revision']
                }
            },
            orderBy: {
                isActive: 'asc',
                scheduledAt: "asc"
            },
        });
        return service;
    }

    async selectAllServices(from?: Date, to?: Date): Promise< ServiceInfo[] > {
        const whereClause = from && to
            ?   {
                    scheduledAt: {
                        gte: from,
                        lt: to,
                    },
                }
            : undefined;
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
            where: whereClause,
            orderBy: {
                isActive: 'asc',
                scheduledAt: "asc"
            },
        });
        return service;
    }

    async selectCurrentLastServices(limit: number): Promise<ServiceInfo[]> {
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);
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
            where: {
                scheduledAt: {
                    eq: startOfToday
                },
                status: {
                    notIn: ['finalizado', 'en_revision']
                }
            },
            orderBy: {
                isActive: 'asc',
                scheduledAt: "asc"
            },
            limit: limit
        });
        return service;
    }

    async selectService(serviceId: string): Promise<ServicioSelect> {
        const [service] = await db
            .select()
            .from(services)
            .where(eq(services.id, serviceId))
        return service;
    }

    async setService(serviceId: string, service: ServicioInsert): Promise<void> {
        const { clientId, scheduledAt, serviceType, siteId,  } = service;
        await db
            .update(services)
            .set({
                clientId,
                scheduledAt,
                serviceType,
                siteId
            })
            .where(eq(services.id, serviceId))
    }

    async setDeleteService(serviceId: string): Promise<void> {
        await db
            .update(services)
            .set({
                isActive: 'inactive',
            })
            .where(eq(services.id, serviceId))
    }

    async setRecoverService(serviceId: string): Promise<void> {
        await db
            .update(services)
            .set({
                isActive: 'active'
            })
            .where(eq(services.id, serviceId))
    }

    async selectServicesByEngineer(userId: string): Promise< ServiceInfo[] > {
        const serviceList = await db.query.services.findMany({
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
            where: {
                idc: userId,
                isActive: 'active',
            },
            orderBy: {
                scheduledAt: "asc"
            }
        })
        return serviceList
    }

    async setStatusService(serviceId: string, statusService: string): Promise<void> {
        await db
            .update(services)
            .set({
                status: statusService as ServiceStatus
            })
            .where(eq(services.id, serviceId))
    }

    async addImagesEvidences(fileName: string, serviceId: string): Promise<void> {
        await db
            .insert(evidencesImages)
            .values({
                serviceId,
                fileName,
            })
    }

    async selectImages(serviceId: string): Promise<SelectEvidencesImages[]> {
        const evidences = await db
            .select()
            .from(evidencesImages)
            .where(eq(evidencesImages.serviceId, serviceId))
        return evidences;
    }

    async addEvidences(serviceInfo: InsertServiceEvidence): Promise<void> {
        const { clientName, comments, startService, endService, clientVoBo, serviceId} = serviceInfo;
        await db
            .insert(serviceEvidences)
            .values({
                clientName,
                comments,
                startService,
                endService,
                clientVoBo,
                serviceId
            })
    }

    async selectEvidences(serviceId: string): Promise<SelectServiceEvidence> {
        const [evidences] = await db
            .select()
            .from(serviceEvidences)
            .where(eq(serviceEvidences.serviceId, serviceId))
        return evidences
    }

    async setEvidences(evidencesId: string, serviceInfo: InsertServiceEvidence): Promise<void> {
        const { clientName, clientVoBo, comments, endService, startService,  } = serviceInfo;
        await db
            .update(serviceEvidences)
            .set({
                clientName,
                clientVoBo,
                comments,
                endService,
                startService
            })
            .where(eq(serviceEvidences.id, evidencesId))
    }

    async selectRevServices(): Promise<ServiceInfo[]> {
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
           where: {
                status: {
                    in: ["en_revision", "finalizado"],
                },
                scheduledAt: {
                    gte: new Date(),
                },
            },
            orderBy: {
                isActive: 'asc',
                scheduledAt: "asc"
            }
        });
        return service;
    }

    async selectLastRevServices(): Promise<ServiceInfo[]> {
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
           where: {
                status: {
                    in: ["en_revision"],
                },
            },
            orderBy: {
                isActive: 'asc',
                scheduledAt: "asc"
            },
            limit: 5
        });
        return service;
    }

    async selectRevImagesEvidence(serviceId: string): Promise<ServiceEvidence> {
        const evidences = await db.query.serviceEvidences.findFirst({
            with: {
               images: true,
            },
            where: {
                serviceId
            }
        })
        return evidences;
    }
}

export const servicioRepository = new ServicioRepository();
