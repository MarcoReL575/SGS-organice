import GridImagesSubmitted from '@/src/features/services/components/GridImagesSubmitted';
import { servicioService } from '@/src/features/services/services/servicioService';
import ButtonBack from '@/src/shared/components/ButtonBack'
import UploadThing from '@/src/shared/components/uploadThing/UploadThing';
import { UploadDropzone } from '@/src/utils/uploadthing';
import { Suspense } from 'react'

interface Props {
    params: Promise<{ id: string }>
}

async function ServicePageContent({ params }: Props) {

    const { id } = await params;
    const { success, message, evidencesImages } = await servicioService.getEvidencesImages(id);

    return (
        <main>
            <UploadThing serviceId={id} />
            <GridImagesSubmitted evidencesImages={evidencesImages} />
        </main>
    )
}

export default async function ServicePage({ params }: Props) {
    return (
        <>
            <header>
                <ButtonBack
                    url='/dashboard/servicios'
                />
                <h1 className='text-3xl font-semibold'>Documentos y evidencias del Servicio</h1>
                <p>Documenta el servicio, recuerda subir fotos como evidencias y después cerrar el servicio</p>
            </header>
            <Suspense>
                <ServicePageContent params={params} />
            </Suspense>
        </>
    )
}
