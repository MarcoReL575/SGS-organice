import { Role } from "../../auth/lib/session"
import { ServiceInsertSchema } from "../schema/serviceSchemas";
import { SelectEvidencesImages, ServiceForm, ServiceInfo, ServicioInsert, ServicioSelect } from "../types/serviceTypes"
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

    async editService(userRole: Role, userId: string, infoService: ServiceForm, serviceId: string) {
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
        try {
            // Validar los datos con el schema de zod
            const { success, data, error } = ServiceInsertSchema.safeParse(service);
            if(!success) return { success, message: 'Error de validación de datos' };

            // Editar 
            await this.servicioRepository.setService(serviceId, data); 
            return { success: true, message: 'Servicio editado correctamente' }
        } catch (error) {
            console.error({error});
            return { success: false, message: 'Hubo un error al editar el servicio' }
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

    async getService(userRole: Role, serviceId: string) {
        if(userRole !== 'supervisor') return { success: false, message: 'El usuario no tiene los permisos necesarios', service: {} as ServicioSelect }

        try {
            const service = await this.servicioRepository.selectService(serviceId);
            return { success: true, message: '', service }
        } catch (error) {
            return { success: false, message: 'Hubo un error al traer la información del servicio', service: {} as ServicioSelect }
        }
    }

    async deleteService(userRole: Role, serviceId: string) {
        if(userRole !== 'supervisor') return { success: false, message: 'El usuario no tiene los permisos necesarios' }
        try {   
            await this.servicioRepository.setDeleteService(serviceId);
            return { success: true, message: 'El servicio fue eliminado' }
        } catch (error) {
            return { success: false, message: 'Hubo un error al eliminar el servicio' } 
        }
    }

    async recoverService(userRole: Role, serviceId: string) {
        if(userRole !== 'supervisor') return { success: false, message: 'El usuario no tiene los permisos necesarios' };
        try {   
            await this.servicioRepository.setRecoverService(serviceId);
            return { success: true, message: 'Servicio recuperado' }
        } catch (error) {
            return { success: false, message: 'Hubo un error al recuperar el servicio' } 
        }
    }

    async getServicesByEngineer(userId: string) {
        try {
            const services = await this.servicioRepository.selectServicesByEngineer(userId);
            return { success: false, message: '',  services}
        } catch (error) {
            return { success: false, message: 'Hubo un error al obtener los servicios',  services: [] as ServiceInfo[]}
        }
    }

    async setStatusService(serviceId: string, statusService: string) {
        try {
            await this.servicioRepository.setStatusService(serviceId, statusService);
            return { success: true, message: 'Status actualizado' } 
        } catch (error) {
            return { success: false, message: 'Hubo un error al actualizar el status del servicio' } 
        }
    }

    async submitImagesEvidences(files: string[], userRole: Role, serviceId: string) {
        if(userRole !== 'ingeniero') return { success: false, message: 'El usuario no tiene permitido subir evidencias' }
        try {
            await Promise.all(
                files.map(async(file)=> this.servicioRepository.addImagesEvidences(file, serviceId)) 
            )
           return { success: true, message: 'Los archivos se han subido' }
        } catch (error) {
            return { success: false, message: 'Error al subir los archivos' }
        }
    }

    async getEvidencesImages(serviceId: string) {
        try {
            const evidencesImages = await this.servicioRepository.selectImages(serviceId);
            return { success: true, message: '', evidencesImages }
        } catch (error) {
            return { success: false, message: 'Hubo un error al tarer las evidencias', evidencesImages: [] as SelectEvidencesImages[] }
        }
    }
}

export const servicioService = new ServicioService(servicioRepository)