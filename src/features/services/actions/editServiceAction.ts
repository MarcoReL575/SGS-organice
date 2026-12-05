'use server'

import { requireAuth } from "@/src/lib/session"
import { servicioService } from "../services/servicioService";
import { Role } from "../../auth/lib/session";
import { ServiceForm } from "../types/serviceTypes";

export async function editServiceAction(infoService: ServiceForm, serviceId: string) {
    const { user } = await requireAuth();
    if(!user.id) return { success: false, message: 'Usuario no identificado' }

    return await servicioService.editService(user.role as Role, user.id, infoService, serviceId);
}