import { user } from "@/src/db";
import { Role } from "../../auth/lib/session"
import { ServiceInsertSchema } from "../schema/serviceSchemas";
import { EvidenceServiceInsertForm, InsertServiceEvidence, SelectEvidencesImages, SelectServiceEvidence, ServiceEvidence, ServiceForm, ServiceInfo, ServicioInsert, ServicioSelect } from "../types/serviceTypes"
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

    async getCurrentServices(userRole: Role) {
        if( userRole !== 'supervisor') return { success: false, message: 'El usuario no tiene los permisos necesarios', services: {} as ServiceInfo[] }

        try {
            const services = await this.servicioRepository.selectCurrentServices();
            return { success: true, message: '',  services}
        } catch (error) {
            return { success: false, message: 'Hubo un error al consultar los servicios', services: [] as ServiceInfo[] }
        }
    }

    async getCurrentAllServices(userRole: Role, from?: Date, to?: Date) {
        if( userRole !== 'supervisor') return { success: false, message: 'El usuario no tiene los permisos necesarios', services: {} as ServiceInfo[] }

        try {
            const services = await this.servicioRepository.selectAllServices(from, to);
            return { success: true, message: '',  services}
        } catch (error) {
            return { success: false, message: 'Hubo un error al consultar los servicios', services: [] as ServiceInfo[] }
        }
    }

    async getCurrentLastServices(userRole: Role) {
        if( userRole !== 'supervisor') return { success: false, message: 'El usuario no tiene los permisos necesarios', services: {} as ServiceInfo[] }

        try {
            const services = await this.servicioRepository.selectCurrentLastServices(5);
            return { success: true, message: '',  services}
        } catch (error) {
            return { success: false, message: 'Hubo un error al consultar los servicios', services: [] as ServiceInfo[] }
        }
    }

    async getRevServices(userRole: Role) {
        if(userRole !== 'supervisor') return { success: false, message: 'El suuario no tiene los permisos necesarios', services: [] as ServiceInfo[] }
        try {
            const services = await this.servicioRepository.selectRevServices();
            return { success: true, message: '', services }
        } catch (error) {
            return { success: false, message: 'Hubo un error al obetenr los servicios', services: [] as ServiceInfo[] }
        }
    }

    async getRevLastServices(userRole: Role) {
        if(userRole !== 'supervisor') return { success: false, message: 'El suuario no tiene los permisos necesarios', services: [] as ServiceInfo[] }
        try {
            const services = await this.servicioRepository.selectLastRevServices();
            return { success: true, message: '', services }
        } catch (error) {
            return { success: false, message: 'Hubo un error al obetenr los servicios', services: [] as ServiceInfo[] }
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

    async submitEvidencesService(serviceId: string, serviceInfo: EvidenceServiceInsertForm) {
        const { clientName, comments, initDate, initTime, endTime, endDate, clientVoBo } = serviceInfo;
        const startService =  new Date(`${serviceInfo.initDate}T${serviceInfo.initTime}`);
        const endService =  new Date(`${serviceInfo.endDate}T${serviceInfo.endTime}`);
        const service = {
            clientName,
            comments,
            startService, 
            endService,
            clientVoBo,
            serviceId
        }
        try {
            await this.servicioRepository.addEvidences(service);
            return { success: true, message: 'Las evidencias se han subido' }
        } catch (error) {
            return { success: false, message: 'Hubo un error al subir las evidencias' }
        }
    }

    async getServiceEvidence(serviceId: string) {
        try {
            const evidences = await this.servicioRepository.selectEvidences(serviceId);
            return { success: true, message: '', evidences }
        } catch (error) {
            return { success: false, message: 'Hubo un error al obetenr las evidencias', evidences: {} as SelectServiceEvidence }
        }
    }

    async updateEvidencesService(evidencesId: string, serviceInfo: EvidenceServiceInsertForm, serviceId: string) {
        const { clientName, comments, initDate, initTime, endTime, endDate, clientVoBo } = serviceInfo;
        const startService =  new Date(`${serviceInfo.initDate}T${serviceInfo.initTime}`);
        const endService =  new Date(`${serviceInfo.endDate}T${serviceInfo.endTime}`);
        const service = {
            clientName,
            comments,
            startService, 
            endService,
            clientVoBo,
            serviceId
        }
        try {
            await this.servicioRepository.setEvidences(evidencesId, service);
            return { success: true, message: 'Las evidencias se han actualizado' }
        } catch (error) {
            return { success: false, message: 'No se pudieron actualizar las evidencias' }
        }
    }

    async getEvidencesService(userRole: Role, serviceId: string) {
        if(userRole === 'supervisor' || userRole === 'admin') {
            try {
                const evidences = await this.servicioRepository.selectRevImagesEvidence(serviceId);
                return { success: true, message: '', evidences }
            } catch (error) {
                return { success: false, message: 'Hubo un error al obtener las evidencias', evidences: {} as ServiceEvidence }
            }
        }   
        return { success: false, message: 'El usuario no tiene permisos necesarios', evidences: {} as ServiceEvidence }
    }
}

export const servicioService = new ServicioService(servicioRepository)