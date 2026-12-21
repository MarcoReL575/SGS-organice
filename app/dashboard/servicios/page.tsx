import { Role } from '@/src/features/auth/lib/session';
import { servicioService } from '@/src/features/services/services/servicioService'
import { requireAuth } from '@/src/lib/session';
import ButtonBack from '@/src/shared/components/ButtonBack'
import { redirect } from 'next/navigation';
import { Suspense } from 'react'
import NotFound from '../clientes/not-found';
import TableServices from '@/src/features/services/components/TableServices';
import GridCardsServiceEngineer from '@/src/features/services/components/GridCardsServiceEngineer';
import SectionTabsServices from '@/src/features/services/components/SectionTabsServices';

interface Props {
  searchParams: Promise<{ status?: string }>;
}

const ENGINEER_STATUSES = new Set([
  'asignado',
  'en_transito',
  'en_sitio',
  'en_revision',
  'correcion',
  'finalizados',
]);

async function PageServicesContent({ searchParams }: Props) {
  const { user } = await requireAuth();
  if(!user.id) redirect('/auth/login');
  const { status } = await searchParams

  const { success, services } = user.role === 'supervisor'
    ? await servicioService.getCurrentServices(user.role as Role)
    : await servicioService.getServicesByEngineer(user.id) 

  if(!success) NotFound();

  if(user.role === 'supervisor') 
  return (
    <>
      <header>
        <div className='flex items-center w-full justify-end'>
          <ButtonBack url='/dashboard/servicios/agregar' type='redirigir' name='Agregar Servicio' />
        </div>
        <h1 className='text-3xl font-semibold'>Lleva un registro total de los servicios</h1>
        <p className='text-gray-500'>En esta página están listados los servicios que has dado de alta.</p>
      </header>
      <main>
        <TableServices services={services} />
      </main>
    </>
  )

  if(user.role === 'ingeniero') {
    if (!status || !ENGINEER_STATUSES.has(status)) {
      redirect('/dashboard/servicios?status=asignado');
    }
    return (
      <>
        <header>
          <h1 className='text-3xl font-semibold'>Lista de los servicios que te han asignado</h1>
          <p className='text-gray-500'>Revisa todos los servicios que te han asignado, recuerda que debes de documentar tus servicios </p>
        </header>
        <main>
          <SectionTabsServices services={services} />
          <GridCardsServiceEngineer servicesList={services} params={status} />
        </main>
      </>
    )   
  }
}


export default async function PageServices({ searchParams }: Props) {
  return (
    <section className='space-y-8'>
      <Suspense>
        <PageServicesContent searchParams={searchParams} />
      </Suspense>
    </section>
  )
}

