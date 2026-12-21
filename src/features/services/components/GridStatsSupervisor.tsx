import { IconClipboardCheck, IconClipboardList, IconClock, IconHammer } from '@tabler/icons-react';
import { Role } from '../../auth/lib/session';
import { servicioService } from '../services/servicioService';
import CardsStats from './CardsStats'

interface Props {
    userRole: Role;
}

export default async function GridStatsSupervisor({ userRole }: Props) {

    const { success, message, services } = await servicioService.getCurrentServices(userRole);

    const assignedServices = services.filter((service)=> service.status === 'asignado').length;
    const currentServices = services.filter((service)=> service.status === 'en_sitio').length;
    const completedServices = services.filter((service)=> service.status === 'finalizado').length;
    const  revServices = services.filter((service)=> service.status === 'en_revision').length;

  return (
    <section className="grid grid-cols-2 md:grid-cols-2 gap-4 lg:grid-cols-4">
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
  )
}
