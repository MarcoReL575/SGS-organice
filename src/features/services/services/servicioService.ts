import { Role } from "../../auth/lib/session"
import { ServiceInsertSchema } from "../schema/serviceSchemas";
import { ServiceForm, ServicioInsert } from "../types/serviceTypes"
import { IServicioRepository, servicioRepository } from "./servicioRepository"

class ServicioService {
    constructor(
        private  servicioRepository: IServicioRepository,
    ) {}

    async createService(userRole: Role, userId: string, infoService: ServiceForm) {
        if(userRole !== 'supervisor') return { success: false, message: 'El usuario no tiene los permisos necesarios' };
        const scheduledAt = new Date(`${infoService.scheduledDate}T${infoService.scheduledTime}`);
        const service = {
            clientId: infoService.clientId,
            service_engineer: infoService.service_engineer,
            siteId: infoService.siteId,
            serviceType: infoService.serviceType,
            scheduledAt,
            createdByUser: userId
        }

        try {
            const { success, data, error } = ServiceInsertSchema.safeParse(service);
            console.log(error?.message);
            if(!success) return { success, message: 'Error de validación de datos' };
            console.log({data})
            await this.servicioRepository.addService(data); 
            return { success: true, message: 'El servicio fue creado' }
        } catch (error) {
            console.error({error});
            return { success: false, message: 'Hubo un error al crear el servicio' }
        }
    }
}

export const servicioService = new ServicioService(servicioRepository)