import { Role } from "@/src/features/auth/lib/session";
import CardsStats from "@/src/features/services/components/CardsStats";
import { servicioService } from "@/src/features/services/services/servicioService"
import { requireAuth } from "@/src/lib/session";
import { IconClipboardCheck, IconClipboardList, IconClock, IconHammer } from "@tabler/icons-react";
import { Suspense } from "react";

async function HomePageConetnt() {
  const { user } = await requireAuth();
  const { success, message, services } = await servicioService.getCurrentServices(user.role as Role);

  const assignedServices = services.filter((service)=> service.status === 'asignado').length;
  const currentServices = services.filter((service)=> service.status === 'en_sitio').length;
  const completedServices = services.filter((service)=> service.status === 'finalizado').length;
  const  revServices = services.filter((service)=> service.status === 'en_revision').length;

  return (
    <>
      <header className="mb-10">
        <h2 className="text-3xl font-semibold capitalize">Dashboard Administrativo: {user.role}</h2>
        <h1 className="text-2xl font-semibold text-gray-500">Bienvenido(a), <span>{user.name}</span></h1>
      </header>
      <main className="grid grid-cols-2 md:grid-cols-2 gap-4 lg:grid-cols-4">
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
      </main>
    </>
  )
}

export default async function HomePage() {

  return (
    <>
      <Suspense>
        <HomePageConetnt />
      </Suspense>
    </>
  )
}
