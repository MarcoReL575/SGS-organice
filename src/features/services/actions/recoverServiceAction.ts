'use server'

import { requireAuth } from "@/src/lib/session"
import { servicioService } from "../services/servicioService";
import { Role } from "../../auth/lib/session";

export async function recoverServiceAction(serviceId: string) {
    const { user } = await requireAuth();
    if(!user.id) return { success: false, message: 'Usuario no identificado' }

    return await servicioService.recoverService(user.role as Role, serviceId);
}