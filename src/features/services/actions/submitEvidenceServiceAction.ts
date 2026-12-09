'use server'

import { requireAuth } from "@/src/lib/session"
import { servicioService } from "../services/servicioService";
import { EvidenceServiceInsertForm } from "../types/serviceTypes";

export async function submitEvidenceServiceAction(serviceId: string, serviceInfo: EvidenceServiceInsertForm){
    const { user } = await requireAuth();
    if(!user.id) return { success: false, message: 'Usuario no identificado' }

    return await servicioService.submitEvidencesService(serviceId, serviceInfo)
}