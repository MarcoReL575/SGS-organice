import { IconClipboardCheck, IconClipboardList, IconClock, IconHammer } from '@tabler/icons-react';
import { Role } from '../../auth/lib/session';
import { servicioService } from '../services/servicioService';
import CardsStats from './CardsStats'
import { formatDate } from 'date-fns';
import { monthList } from '@/src/shared/db/monthList';
import FilterSelectMonth from './FilterSelectMonth';
import { getPeriodFilter } from '../helper/getPeriodFilter';
import { getLastFiveYears } from '../helper/getLastFiveYears';

interface Props {
  userRole: Role;
  searchParams?: Promise<{ month?: string; year?: string }>;
}

export default async function GridStatsSupervisor({ userRole , searchParams}: Props) {
  const resolvedParams = searchParams ? await searchParams : {};
  const { selectedMonth, selectedYear, monthOnlyIndex, range } = getPeriodFilter(
    resolvedParams.month,
    resolvedParams.year
  );
  const { services } = await servicioService.getCurrentAllServices(userRole, range?.from, range?.to);

  const filteredServices = monthOnlyIndex !== undefined
    ?   services.filter((service)=> new Date(service.scheduledAt).getUTCMonth() === monthOnlyIndex)
    :   services

  const years = getLastFiveYears();

  const assignedServices = filteredServices.filter((service)=> service.status === 'asignado').length;
  const currentServices = filteredServices.filter((service)=> service.status === 'en_sitio').length;
  const completedServices = filteredServices.filter((service)=> service.status === 'finalizado').length;
  const revServices = filteredServices.filter((service)=> service.status === 'en_revision').length;

  return (
    <>
      <section className='w-full flex items-center justify-end'>
        <FilterSelectMonth 
          month={selectedMonth} 
          year={selectedYear}
          years={years}
        />
      </section>
      <section className='grid grid-cols-4 gap-4'>
        <CardsStats 
          title="Asignados"
          description="Servicios asignados"
          number={assignedServices}
          icon={<IconClipboardList size={30}/>}
        />
        <CardsStats 
          title="En Ejecución"
          description="Servicios en sitio"
          number={currentServices}
          className='text-yellow-600 border-yellow-700'
          icon={<IconHammer size={30}/>}
        />
        <CardsStats 
          title="En Revisión"
          description="Servicios en revisión"
          number={revServices}
          className='text-blue-600 border-blue-700'
          icon={<IconClock size={30}/>}
        />
        <CardsStats 
          title="Completados"
          description="Servicios completados"
          number={completedServices}
          className='text-green-600 border-green-700'
          icon={<IconClipboardCheck size={30}/>}
        />
      </section>
    </>
  )
}
