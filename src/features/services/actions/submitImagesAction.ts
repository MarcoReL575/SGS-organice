'use server'

import { requireAuth } from "@/src/lib/session"
import { servicioService } from "../services/servicioService";
import { Role } from "../../auth/lib/session";
import { SelectEvidencesImages } from "../types/serviceTypes";
import { revalidatePath } from "next/cache";

export async function submitImagesAction(files: string[], serviceId: string) {
    if (!files?.length) {
        return { success: false, message: 'No hay URLs para guardar' };
    }
    const { user } = await requireAuth();
    if(!user.id) return { success: false, message: 'Usuario no identificado' }

    const result = await servicioService.submitImagesEvidences(files, user.role as Role, serviceId);
    
    if (result.success) {
        revalidatePath(`/dashboard/servicios/${serviceId}`);
    }

    return result;
}