import { Role } from '@/src/features/auth/lib/session';
import { servicioService } from '@/src/features/services/services/servicioService'
import { requireAuth } from '@/src/lib/session';
import ButtonBack from '@/src/shared/components/ButtonBack'
import { redirect } from 'next/navigation';
import { Suspense } from 'react'
import NotFound from '../clientes/not-found';
import TableServices from '@/src/features/services/components/TableServices';

async function PageServicesContent() {

  const { user } = await requireAuth();
  if(!user.id) redirect('/auth/login');
  const { success, services } = await servicioService.getAllServices(user.role as Role);

  if(!success) NotFound();

  return (
    <>
      <TableServices services={services} />
    </>
  )
}


export default async function PageServices() {
  return (
    <section className='space-y-8'>
      <header>
        <div className='flex items-center w-full justify-end'>
          <ButtonBack url='/dashboard/servicios/agregar' type='redirigir' name='Agregar Servicio' />
        </div>
        <h1 className='text-3xl font-semibold'>Lleva un registro total de los servicios</h1>
        <p className='text-gray-500'>En esta página están listados los servicios que has dado de alta.</p>
      </header>
      <Suspense>
        <PageServicesContent />
      </Suspense>
    </section>
  )
}

