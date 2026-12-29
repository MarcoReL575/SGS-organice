import { Role } from "../../auth/lib/session";
import { AdminStats, InvitationToAttend, ServicesPeriod } from "../types/adminTypes";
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
        if(userRole !== 'admin') return { success: false, message: 'El usuario no tiene los permisos necesarios', stats: emptyStats, invitations: [] as InvitationToAttend[] }

        try {
            const [users, invitationsList, clients, services] = await Promise.all([
                this.adminRepository.countActiveUsersByRole(),
                this.adminRepository.selectInvitationsToAttend(),
                this.adminRepository.countActiveClients(),
                this.adminRepository.countServicesByStatus(period),
            ]);
            const expired = invitationsList.filter((invitation) => invitation.isExpired).length;
            const invitations = { pending: invitationsList.length - expired, expired };

            return { success: true, message: '', stats: { users, invitations, clients, services }, invitations: invitationsList }
        } catch (error) {
            return { success: false, message: 'Hubo un error al obtener las estadísticas', stats: emptyStats, invitations: [] as InvitationToAttend[] }
        }
    }
}

export const adminService = new AdminService(adminRepository);
