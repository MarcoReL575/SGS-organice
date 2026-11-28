'use server'

import { requireAuth } from "@/src/lib/session"
import { clientService } from "../services/clientService";
import { Role } from "../../auth/lib/session";

export async function recoverSiteAction(siteId: string) {
    const { user } = await requireAuth();
    if(!user.id) return { success: false, message: 'Usuario no identificado' } 

    return await clientService.recoverSite(user.role as Role, siteId)
}