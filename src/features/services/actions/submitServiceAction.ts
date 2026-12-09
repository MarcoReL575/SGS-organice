'use server'

import { requireAuth } from "@/src/lib/session"
import { servicioService } from "../services/servicioService";

export async function submitServiceAction(serviceId: string) {
    const { user } = await requireAuth();
    if(!user.id) return { success: false, message: 'Usuario no identificado' }

    return await servicioService.setStatusService(serviceId, 'en_revision'); 
}