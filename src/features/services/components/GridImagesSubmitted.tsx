'use client'

import Image from 'next/image';
import { SelectEvidencesImages } from '../types/serviceTypes';
import { useEffect, useState } from 'react';
import { IconX } from '@tabler/icons-react';

interface Props {
    evidencesImages: SelectEvidencesImages[] | undefined;
}

export default function GridImagesSubmitted({ evidencesImages }: Props) {

    const [selectedImage, setSelectedImage] = useState<SelectEvidencesImages | null>(null);

    if(evidencesImages === undefined || evidencesImages.length === 0) return (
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
                <button
                    key={image.id ?? image.fileName}
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    className="group relative overflow-hidden rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    aria-label={`Abrir imagen ${image.id}`}
                >
                    <Image
                        src={image.fileName}
                        alt={`Imagen subida ${image.id}`}
                        width={300}
                        height={200}
                        className="h-32 w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                </button>
            ))}

            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
                    onClick={() => setSelectedImage(null)}
                    role="dialog"
                    aria-modal="true"
                    aria-label={`Vista previa de imagen ${selectedImage.id}`}
                >
                    <div
                        className="relative max-h-[90vh] max-w-4xl w-fit rounded-lg bg-neutral-900 p-8 shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedImage(null)}
                            className="absolute right-3 top-3 z-10 rounded-md bg-black/70 px-3 py-1 text-sm font-medium text-white hover:bg-black cursor-pointer"
                        >
                            <IconX />
                        </button>

                        <div className="flex max-h-[82vh] items-center justify-center overflow-hidden">
                            <Image
                                src={selectedImage.fileName}
                                alt={`Imagen subida ${selectedImage.id}`}
                                width={1200}
                                height={800}
                                className="max-h-[80vh] w-auto rounded object-contain"
                            />
                        </div>
                    </div>
                </div>
            )}            
        </div>
    </div>
  )
}
