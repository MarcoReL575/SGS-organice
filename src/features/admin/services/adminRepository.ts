import { db } from "@/src";
import { clients, clientSites, invitations, services, user } from "@/src/db";
import { and, count, eq, gt, gte, lt, lte, sql, SQL } from "drizzle-orm";
import { AdminStats, ServicesPeriod } from "../types/adminTypes";

export interface IAdminRepository {
    countActiveUsersByRole(): Promise<AdminStats['users']>;
    countInvitations(): Promise<AdminStats['invitations']>;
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

    async countInvitations(): Promise<AdminStats['invitations']> {
        const now = new Date();
        const [pending, expiredByDate, expiredByStatus] = await Promise.all([
            db.$count(invitations, and(eq(invitations.status, 'pending'), gt(invitations.expiresAt, now))),
            db.$count(invitations, and(eq(invitations.status, 'pending'), lte(invitations.expiresAt, now))),
            db.$count(invitations, eq(invitations.status, 'expired')),
        ]);

        return { pending, expired: expiredByDate + expiredByStatus }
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
