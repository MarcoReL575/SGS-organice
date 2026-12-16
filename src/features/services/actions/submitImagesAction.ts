'use server'

import { requireAuth } from "@/src/lib/session"
import { servicioService } from "../services/servicioService";
import { Role } from "../../auth/lib/session";
import { SelectEvidencesImages } from "../types/serviceTypes";

export async function submitImagesAction(files: string[], serviceId: string) {
    console.log({files, serviceId});
    const { user } = await requireAuth();
    if(!user.id) return { success: false, message: 'Usuario no identificado' }

    return await servicioService.submitImagesEvidences(files, user.role as Role, serviceId);
}