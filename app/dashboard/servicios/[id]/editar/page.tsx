import NotFound from '@/app/dashboard/clientes/not-found';
import { Role } from '@/src/features/auth/lib/session';
import { authService } from '@/src/features/auth/service/authService';
import { clientService } from '@/src/features/clients/services/clientService';
import FormService from '@/src/features/services/components/FormService'
import { servicioService } from '@/src/features/services/services/servicioService';
import { requireAuth } from '@/src/lib/session';
import ButtonBack from '@/src/shared/components/ButtonBack'
import { Suspense } from 'react'

interface Props {
    params: Promise<{ id: string }>
}

async function EditServicePageContent({ params }: Props) {

    const { id: serviceId } = await params;

    const { user } = await requireAuth();
    if(!user.id) return NotFound();

    const { users } = await authService.selectAllUsers(user.email);
    const { clients } = await clientService.getAllClients();
    const { sitesList } = await clientService.getAllSites(user.role as Role);
    const engineerList = users.filter((user)=> user.role === 'ingeniero');
    const { service } = await servicioService.getService(user.role as Role, serviceId);

    return (
        <main>
            <FormService 
                clients={clients} 
                engineers={engineerList} 
                sites={sitesList} 
                service={service}  
            />
        </main>
    )
}

export default function EditServicePage({ params }: Props) {
  return (
    <section className='space-y-8'>
        <header>
            <div className='mb-4'>
                <ButtonBack url='/dashboard/servicios/' />
            </div>
            <h1 className='text-3xl font-semibold'>Edita la información del servicio </h1>
            <p className='text-gray-500'>Asegpurate de llenar todos los campos y verificarlos antes de guardar la información</p>
        </header>
        <Suspense>
            <EditServicePageContent params={params} />
        </Suspense>
    </section>
  )
}
