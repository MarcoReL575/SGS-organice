import FormServiceEvidences from '@/src/features/services/components/FormServiceEvidences'
import { servicioService } from '@/src/features/services/services/servicioService';
import ButtonBack from '@/src/shared/components/ButtonBack';
import { Suspense } from 'react'

interface Props {
  params: Promise<{ id: string }>
}

async function ContentPage({ params }: Props) {

  const { id } = await params;
  const { evidences } = await servicioService.getServiceEvidence(id);

  return (
    <FormServiceEvidences serviceId={id} evidences={evidences} />  
  )
}

export default function DocumentServicePage({ params }: Props) {
  return (
    <Suspense>
      <section className='space-y-4'>
        <header>
          <ButtonBack url='/dashboard/servicios?status=asignado' />
          <h3 className='text-xl font-semibold text-center'>Recuerda que debes agregar comentarios para poder cerrar el servicio</h3>
        </header>
        <main>
          <ContentPage params={params} />
        </main>
      </section>
    </Suspense>
  )
}
