import { Role } from '@/src/features/auth/lib/session';
import TableRevServices from '@/src/features/services/components/TableRevServices';
import { servicioService } from '@/src/features/services/services/servicioService'
import { requireAuth } from '@/src/lib/session'
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { success } from 'zod';

async function RevisionPageContent() {
    const { user } = await requireAuth();
    if(!user.id) return notFound(); 
    
    const { services } = await servicioService.getRevServices(user.role as Role);
    if(!success) notFound();
    return (
        <main className='mt-8'>
            <TableRevServices services={services} />
        </main>
    )
}


export default async function RevisionPage() {
  return (
    <>
        <header>
            <h1 className='text-3xl font-semibold'>Sección para revisar los Servicios</h1>
            <p className='text-gray-500' >Revisa los servicios que ya se han documentado y cierralos</p>
        </header>
        <Suspense fallback={<div>Cargando...</div>}>
            <RevisionPageContent />
        </Suspense>
    </>
  )
}
