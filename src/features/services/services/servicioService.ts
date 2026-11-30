import { requireAuth } from "@/src/lib/session";
import { Role } from "../../auth/lib/session"
import { ServiceInsertSchema } from "../schema/serviceSchemas";
import { ServiceForm, ServiceInfo, ServicioInsert } from "../types/serviceTypes"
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
            idc: infoService.idc,
            siteId: infoService.siteId,
            serviceType: infoService.serviceType,
            scheduledAt,
            createdByUser: userId
        }
        console.log({service})
        try {
            const { success, data, error } = ServiceInsertSchema.safeParse(service);
            if(!success) return { success, message: 'Error de validación de datos' };
            await this.servicioRepository.addService(data); 
            return { success: true, message: 'El servicio fue creado' }
        } catch (error) {
            console.error({error});
            return { success: false, message: 'Hubo un error al crear el servicio' }
        }
    }

    async getAllServices(userRole: Role) {
        if( userRole !== 'supervisor') return { success: false, message: 'El usuario no tiene los permisos necesarios', services: {} as ServiceInfo[] }

        try {
            const services = await this.servicioRepository.selectAllService();
            return { success: true, message: '',  services}
        } catch (error) {
            return { success: false, message: 'Hubo un error al consultar los servicios', services: {} as ServiceInfo[] }
        }
    }
}

export const servicioService = new ServicioService(servicioRepository)