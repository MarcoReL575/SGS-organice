import { authService } from '@/src/features/auth/service/authService'
import { requireAuth } from '@/src/lib/session';
import ButtonBack from '@/src/shared/components/ButtonBack'
import NotFound from '../../clientes/not-found';
import FormService from '@/src/features/services/components/FormService';
import { Suspense } from 'react';
import { clientService } from '@/src/features/clients/services/clientService';
import { Role } from '@/src/features/auth/lib/session';

async function AddServicePageContent() {
    const { user } = await requireAuth();
    if(!user.id) return NotFound();
    const { users } = await authService.selectAllUsers(user.email);
    const { clients } = await clientService.getAllClients();
    const { sitesList } = await clientService.getAllSites(user.role as Role);
    
    const engineerList = users.filter((user)=> user.role === 'ingeniero');

    return (
        <main>
            <FormService engineers={engineerList} clients={clients} sites={sitesList} />
        </main>
    )
}

export default async function AddServicePage() {
  return (
    <section className='space-y-8'>
        <header>
            <ButtonBack name='' url='/dashboard/servicios' />
            <h1 className='text-3xl font-semibold'>Crea un nuevo servicio</h1>
            <p className='text-gray-500'>Recuerda llenar todos los campos</p>
        </header>
        <Suspense>
            <AddServicePageContent />
        </Suspense>
    </section>
  )
}
