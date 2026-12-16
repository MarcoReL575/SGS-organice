import { Role } from '@/src/features/auth/lib/session';
import ButtonAdminCloseService from '@/src/features/services/components/ButtonAdminCloseService';
import GridImagesSubmitted from '@/src/features/services/components/GridImagesSubmitted';
import SectionEvidencesService from '@/src/features/services/components/SectionEvidencesService';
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

  const { evidences } = await servicioService.getEvidencesService(user.role as Role, id)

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
        <ButtonAdminCloseService evidencesImages={evidences?.images} serviceEvidence={evidences} />
      </header>
      <main className='pt-8 py-4'>
      </main>



      <SectionEvidencesService serviceEvidence={evidences} />
      <GridImagesSubmitted evidencesImages={evidences?.images} />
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