import { Role } from '@/src/features/auth/lib/session';
import ButtonAdminCloseService from '@/src/features/services/components/ButtonAdminCloseService';
import GridImagesSubmitted from '@/src/features/services/components/GridImagesSubmitted';
import SectionEvidencesService from '@/src/features/services/components/SectionEvidencesService';
import SelectStatusServiceEngineer from '@/src/features/services/components/SelectStatusServiceEngineer';
import { servicioService } from '@/src/features/services/services/servicioService';
import { requireAuth } from '@/src/lib/session';
import ButtonBack from '@/src/shared/components/ButtonBack';
import { Suspense } from 'react';


interface Props {
  params: Promise<{ id: string }>;
}

async function RevPageContent({ params }: Props) { 

  const { id } = await params;
  const { user } = await requireAuth();

  const [ { evidences }, { service } ] = await Promise.all([
    servicioService.getEvidencesService(user.role as Role, id), 
    servicioService.getService(user.role as Role, id)
  ]);

  return(
    <>
      <header className='flex justify-between'>
        <div>
          <ButtonBack
            url='/dashboard/revision'
          />
          <h1 className='text-3xl font-semibold'>Revisar servicios terminados</h1>
          <p className='text-gray-500'>Revisa los servicios que los ingenieros han documentado, recuerda que al terminar debes de cerrar el servicio</p>
        </div>
        {
          service.status === 'finalizado'
            ? <div className='flex flex-col items-end justify-end'>
                <SelectStatusServiceEngineer serviceId={id} role='supervisor' currentStatusOption={service.status} /> 
                <p className='text-gray-500 text-sm'>Puedes modificar el status del servicio si ves que algo salió mal</p>
              </div>
            : <div className='flex items-center  gap-x-4'>
                <SelectStatusServiceEngineer serviceId={id} role='supervisor' currentStatusOption={service.status} /> 
                <ButtonAdminCloseService evidencesImages={evidences?.images} serviceEvidence={evidences} />
              </div>
        }
      </header>
      <main className='pt-8 py-4'>
        <SectionEvidencesService serviceEvidence={evidences} />
        <GridImagesSubmitted evidencesImages={evidences?.images} />
      </main>
    </>
  )
}

export default function RevPage({ params }: Props) {
  return (
    <>
      <Suspense>
        <RevPageContent params={params} />
      </Suspense>
    </>
  )
}