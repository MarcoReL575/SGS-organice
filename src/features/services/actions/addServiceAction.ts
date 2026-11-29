'use server'

import { requireAuth } from "@/src/lib/session"
import { servicioService } from "../services/servicioService";
import { ServiceForm, ServicioInsert } from "../types/serviceTypes";
import { Role } from "../../auth/lib/session";

export async function addServiceAction(infoService: ServiceForm) {
    const { user, } = await requireAuth();
    if(!user.id) return { success: false, message: 'Usuario no identificado' }

    return await servicioService.createService(user.role as Role, user.id, infoService)
}   