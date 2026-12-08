"use client";

import { submitImagesAction } from "@/src/features/services/actions/submitImagesAction";
import GridImagesSubmitted from "@/src/features/services/components/GridImagesSubmitted";
import { useUploadThing } from "@/src/utils/uploadthing";
import { UploadButton, UploadDropzone } from "@/src/utils/uploadthing";
import { IconX } from "@tabler/icons-react";
import Image from "next/image";
import { useRef, useState } from "react";
import toast from "react-hot-toast";


interface Props {
    mode?: string 
    serviceId: string;
}

export default function UploadThing({ mode, serviceId }: Props) {
    const MAX_IMAGES = mode === 'perfil' ? 1 : 10
    const [files, setFiles] = useState<File[]>([]);
    const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);

    const { startUpload } = useUploadThing("imageUploader");

    // Vista previa de los archivos seleccionados
    const previews = files.map((file) => ({
        file,
        url: URL.createObjectURL(file),
    }));

    const removeImage = (index: number) => {
        URL.revokeObjectURL(previews[index].url);
        setFiles((prev) => prev.filter((_, i) => i !== index));
    };

    const clearPreviews = () => {
        previews.forEach((p) => URL.revokeObjectURL(p.url));
        setFiles([]);
    };

    const handleSubmitImages = async(urls: string[])=> {
        const { success, message } = await submitImagesAction(uploadedUrls, serviceId);
        if(!success) {
            toast.error(message)
        }

        if(success) {
            toast.success(message);
            clearPreviews();
        }
    }

    return (
        <section className="flex flex-col items-center justify-between">
            <UploadDropzone
                endpoint={'imageUploader'}
                className="mt-4 cursor-pointer ut-button:bg-blue-500 hover:ut-button:bg-blue-400 ut-button:ut-readying:bg-blue-400 ut-button:font-semibold"
                content={{
                    button: 'Subir Evidencias',
                    label: 'Elige tus imágenes o arrastralas aquí',
                    allowedContent: 'Máximo 10 imágenes de 1MB'
                }}
                config={{
                    mode: 'manual'
                }}
                onChange={(selected) => {
                    if (selected.length > MAX_IMAGES) {
                        toast.error(`Solo puedes subir un máximo de ${MAX_IMAGES} imágenes`);
                        setFiles(selected.slice(0, MAX_IMAGES));
                        return;
                    }
                    setFiles(selected);
                }}
                onClientUploadComplete={(res) => {
                    const urls = res.map((r) => r.ufsUrl)
                    setUploadedUrls(urls);
                    handleSubmitImages(urls);
                }}
                onUploadError={(error: Error) => {
                    toast.error(`ERROR! ${error.message}`);
                }}
            />

            {
                previews.length > 0 && (
                    <div className="mt-6 w-full max-w-2xl bg-gray-200 rounded-lg p-4">
                        <p className="mb-3 text-lg font-bold">
                            Imágenes seleccionadas ({files.length}/{MAX_IMAGES})
                        </p>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                            {previews.map(({ url }, index) => (
                                <div key={url} className="group relative">
                                    <Image
                                        src={url}
                                        alt={`Imagen seleccionada ${index + 1}`}
                                        width={300}
                                        height={200}
                                        className="h-32 w-full rounded-lg object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white opacity-0 transition group-hover:opacity-100"
                                        title="Quitar imagen"
                                    >
                                        <IconX size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                        <p className="mt-3 text-sm text-gray-500">
                            Presiona "Subir Evidencias" en el botón azul para subirlas
                        </p>
                    </div>
                )
            }
        </section>
    );
}
