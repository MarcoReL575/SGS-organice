'use server'

import { requireAuth } from "@/src/lib/session"
import { servicioService } from "../services/servicioService";

export async function setStatusServiceAction(serviceId: string, status: string) {
    const { user } = await requireAuth();
    if(!user.id) return { success: false, message: 'Usuario no identificado' }

    return await servicioService.setStatusService(serviceId, status);
}