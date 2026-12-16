'use server'

import { requireAuth } from "../../auth/lib/session"
import { servicioService } from "../services/servicioService";

export async function closeServiceAction(serviceId: string) {
    const { user } = await requireAuth();
    if(!user.id) return { success: false, message: 'Usuario no identificado' }

    return await servicioService.setStatusService(serviceId, 'finalizado');
}