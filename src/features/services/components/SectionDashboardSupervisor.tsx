import GridStatsSupervisor from './GridStatsSupervisor'
import { Role } from '../../auth/lib/session';
import SectionRevServices from './SectionRevServices';
import { servicioService } from '../services/servicioService';
import SectionNextServices from './SectionNextServices';

interface Props {
    userRole: Role; 
    searchParams?: Promise<{ month?: string; year?: string }>;
}

export default async function SectionDashboardSupervisor({ userRole, searchParams }: Props) {

    const [{services: revServices}, {services: nextServices}] = await Promise.all([
        servicioService.getRevLastServices(userRole), 
        servicioService.getCurrentLastServices(userRole)
    ]);

  return (
    <>
        <GridStatsSupervisor userRole={userRole} searchParams={searchParams} />
        <div className="grid grid-cols-2 gap-4">
            <SectionRevServices services={revServices} />
            <SectionNextServices nextServices={nextServices} />
        </div>
    </>
  )
}
