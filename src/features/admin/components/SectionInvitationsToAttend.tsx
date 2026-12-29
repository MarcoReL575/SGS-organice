import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';
import { clsx } from 'cn';
import { optionRoles } from '@/src/shared/db/optionRoles';
import ButtonResendInvitation from '../../user/components/ButtonResendInvitation';
import { InvitationToAttend } from '../types/adminTypes';

interface Props {
    invitations: InvitationToAttend[];
}

export default function SectionInvitationsToAttend({ invitations }: Props) {
    // Primero las vencidas, que son las que requieren una acción del admin
    const sortedInvitations = [...invitations].sort((a, b) => Number(b.isExpired) - Number(a.isExpired));

    return (
        <section className='flex flex-col space-y-4 border p-4 rounded-lg'>
            <h2 className='text-xl font-semibold'>Invitaciones por atender</h2>
            {
                sortedInvitations.length > 0
                    ?   <ul className='divide-y'>
                            {sortedInvitations.map((invitation) => (
                                <li key={invitation.id} className='flex flex-col md:flex-row md:items-center justify-between gap-4 py-3'>
                                    <div className='min-w-0'>
                                        <p className='font-semibold truncate'>{invitation.name}</p>
                                        <p className='text-sm text-gray-500 truncate'>
                                            {invitation.email} · {optionRoles.find((option) => option.value === invitation.role)?.label ?? invitation.role}
                                        </p>
                                        <p className={clsx('text-sm', invitation.isExpired ? 'text-red-600' : 'text-gray-500')}>
                                            {invitation.isExpired ? 'Venció ' : 'Vence '}
                                            {formatDistanceToNow(invitation.expiresAt, { addSuffix: true, locale: es })}
                                        </p>
                                    </div>
                                    <div className='w-44 shrink-0'>
                                        {
                                            invitation.isExpired
                                                ?   <ButtonResendInvitation email={invitation.email} />
                                                :   <span className='flex items-center justify-center p-1 rounded-lg bg-yellow-100 text-yellow-700 text-sm font-semibold'>
                                                        Pendiente
                                                    </span>
                                        }
                                    </div>
                                </li>
                            ))}
                        </ul>
                    :   <div className='flex items-center justify-center font-semibold text-gray-500'>
                            No hay invitaciones pendientes
                        </div>
            }
            <div className='flex items-center justify-end'>
                <Link href='/dashboard/usuarios' className='text-blue-600 border-b w-fit'>
                    Ver todos los usuarios
                </Link>
            </div>
        </section>
    )
}
