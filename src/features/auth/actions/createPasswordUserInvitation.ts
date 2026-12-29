'use server'

import { authService } from "../service/authService";

export async function createPasswordUserInvitationAction(token: string, password: string) {
    return await authService.acceptInvitation(token, password);
}
