import Image from 'next/image';
import { SelectEvidencesImages } from '../types/serviceTypes';

interface Props {
    evidencesImages: SelectEvidencesImages[] | undefined;
}

export default function GridImagesSubmitted({ evidencesImages }: Props) {

    if(evidencesImages === undefined || evidencesImages === undefined) return (
        <div>
            Aún no has subido ninguna imagen a este servicio...
        </div>
    )

  return (
    <div className="mt-6 w-full max-w-2xl bg-gray-200 p-2 rounded-lg mx-auto">
        <h2 className="mb-3 text-lg font-bold">
            Imágenes subidas
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {evidencesImages.map((image) => (
                <Image
                    key={image.fileName}
                    src={image.fileName}
                    alt={`Imagen subida ${image.id}`}
                    width={300}
                    height={200}
                    className="h-32 w-full rounded-lg object-cover"
                />
            ))}
        </div>
    </div>
  )
}
