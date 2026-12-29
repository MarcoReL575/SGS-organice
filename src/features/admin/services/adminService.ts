import { Role } from "../../auth/lib/session";
import { AdminStats, ServicesPeriod } from "../types/adminTypes";
import { adminRepository, IAdminRepository } from "./adminRepository";

const emptyStats: AdminStats = {
    users: { supervisors: 0, engineers: 0 },
    invitations: { pending: 0, expired: 0 },
    clients: { active: 0, activeSites: 0 },
    services: { total: 0, finished: 0, cancelled: 0 },
}

class AdminService {
    constructor(
        private adminRepository: IAdminRepository
    ) {}

    async getDashboardStats(userRole: Role, period: ServicesPeriod) {
        if(userRole !== 'admin') return { success: false, message: 'El usuario no tiene los permisos necesarios', stats: emptyStats }

        try {
            const [users, invitations, clients, services] = await Promise.all([
                this.adminRepository.countActiveUsersByRole(),
                this.adminRepository.countInvitations(),
                this.adminRepository.countActiveClients(),
                this.adminRepository.countServicesByStatus(period),
            ]);
            return { success: true, message: '', stats: { users, invitations, clients, services } }
        } catch (error) {
            return { success: false, message: 'Hubo un error al obtener las estadísticas', stats: emptyStats }
        }
    }
}

export const adminService = new AdminService(adminRepository);
