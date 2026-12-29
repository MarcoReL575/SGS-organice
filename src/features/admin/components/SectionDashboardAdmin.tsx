import { IconBuildingStore, IconClipboardList, IconMailForward, IconUsers } from '@tabler/icons-react';
import { Role } from '../../auth/lib/session';
import { adminService } from '../services/adminService';
import CardsStats from '../../services/components/CardsStats';
import FilterSelectMonth from '../../services/components/FilterSelectMonth';
import { getPeriodFilter } from '../../services/helper/getPeriodFilter';
import { getLastFiveYears } from '../../services/helper/getLastFiveYears';
import SectionInvitationsToAttend from './SectionInvitationsToAttend';

interface Props {
    userRole: Role;
    searchParams?: Promise<{ month?: string; year?: string }>;
}

export default async function SectionDashboardAdmin({ userRole, searchParams }: Props) {
    const resolvedParams = searchParams ? await searchParams : {};
    const { selectedMonth, selectedYear, monthOnlyIndex, range } = getPeriodFilter(
        resolvedParams.month,
        resolvedParams.year
    );

    const { success, message, stats, invitations: invitationsList } = await adminService.getDashboardStats(userRole, {
        from: range?.from,
        to: range?.to,
        monthOnlyIndex,
    });

    if(!success) return <div className='text-center font-semibold text-gray-500'>{message}</div>

    const { users, invitations, clients, services } = stats;

    return (
        <>
            <section className='w-full flex items-center justify-end'>
                <FilterSelectMonth
                    month={selectedMonth}
                    year={selectedYear}
                    years={getLastFiveYears()}
                />
            </section>
            <section className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4'>
                <CardsStats
                    title="Usuarios activos"
                    description={`${users.supervisors} supervisores · ${users.engineers} ingenieros`}
                    number={users.supervisors + users.engineers}
                    icon={<IconUsers size={30}/>}
                />
                <CardsStats
                    title="Invitaciones"
                    description={`Pendientes · ${invitations.expired} vencidas sin usar`}
                    number={invitations.pending}
                    className={invitations.expired > 0 ? 'text-yellow-600 border-yellow-700' : ''}
                    icon={<IconMailForward size={30}/>}
                />
                <CardsStats
                    title="Clientes activos"
                    description={`${clients.activeSites} sitios activos`}
                    number={clients.active}
                    className='text-blue-600 border-blue-700'
                    icon={<IconBuildingStore size={30}/>}
                />
                <CardsStats
                    title="Servicios del periodo"
                    description={`${services.finished} finalizados · ${services.cancelled} cancelados`}
                    number={services.total}
                    className='text-green-600 border-green-700'
                    icon={<IconClipboardList size={30}/>}
                />
            </section>
            <SectionInvitationsToAttend invitations={invitationsList} />
        </>
    )
}
