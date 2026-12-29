import { db } from "@/src";
import { clients, clientSites, invitations, services, user } from "@/src/db";
import { and, count, desc, eq, gte, inArray, lt, sql, SQL } from "drizzle-orm";
import { AdminStats, InvitationToAttend, ServicesPeriod } from "../types/adminTypes";

export interface IAdminRepository {
    countActiveUsersByRole(): Promise<AdminStats['users']>;
    selectInvitationsToAttend(): Promise<InvitationToAttend[]>;
    countActiveClients(): Promise<AdminStats['clients']>;
    countServicesByStatus(period: ServicesPeriod): Promise<AdminStats['services']>;
}

class AdminRepository implements IAdminRepository {

    async countActiveUsersByRole(): Promise<AdminStats['users']> {
        const rows = await db
            .select({ role: user.role, total: count() })
            .from(user)
            .where(eq(user.isActive, true))
            .groupBy(user.role)

        const totalByRole = (role: string) => rows.find((row) => row.role === role)?.total ?? 0;
        return {
            supervisors: totalByRole('supervisor'),
            engineers: totalByRole('ingeniero'),
        }
    }

    // Solo la invitación más reciente de cada usuario activo que aún no ha creado su contraseña
    async selectInvitationsToAttend(): Promise<InvitationToAttend[]> {
        const rows = await db
            .select({
                id: invitations.id,
                email: invitations.email,
                name: user.name,
                role: invitations.role,
                status: invitations.status,
                createdAt: invitations.createdAt,
                expiresAt: invitations.expiresAt,
            })
            .from(invitations)
            .innerJoin(user, eq(invitations.userId, user.id))
            .where(and(
                inArray(invitations.status, ['pending', 'expired']),
                eq(user.emailVerified, false),
                eq(user.isActive, true),
            ))
            .orderBy(desc(invitations.createdAt))

        const now = new Date();
        const latestByEmail = new Map<string, InvitationToAttend>();
        for(const { status, ...row } of rows) {
            if(latestByEmail.has(row.email)) continue;
            latestByEmail.set(row.email, { ...row, isExpired: status === 'expired' || row.expiresAt <= now });
        }
        return [...latestByEmail.values()];
    }

    async countActiveClients(): Promise<AdminStats['clients']> {
        const [active, activeSites] = await Promise.all([
            db.$count(clients, eq(clients.status, 'active')),
            db.$count(clientSites, eq(clientSites.status, 'active')),
        ]);

        return { active, activeSites }
    }

    async countServicesByStatus({ from, to, monthOnlyIndex }: ServicesPeriod): Promise<AdminStats['services']> {
        const filters: SQL[] = [eq(services.isActive, 'active')];
        if(from && to) filters.push(gte(services.scheduledAt, from), lt(services.scheduledAt, to));
        if(monthOnlyIndex !== undefined) {
            filters.push(sql`extract(month from ${services.scheduledAt} at time zone 'UTC') = ${monthOnlyIndex + 1}`);
        }

        const rows = await db
            .select({ status: services.status, total: count() })
            .from(services)
            .where(and(...filters))
            .groupBy(services.status)

        const totalByStatus = (status: string) => rows.find((row) => row.status === status)?.total ?? 0;
        return {
            total: rows.reduce((acc, row) => acc + row.total, 0),
            finished: totalByStatus('finalizado'),
            cancelled: totalByStatus('cancelado'),
        }
    }
}

export const adminRepository = new AdminRepository();
