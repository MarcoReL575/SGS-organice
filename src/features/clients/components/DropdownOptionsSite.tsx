'use client'

import { DropdownMenuButton } from '@/src/shared/components/DropdownMenuButton'
import { useModalStore } from '@/src/shared/store/useModalStore';
import { VariantButton } from '@/src/shared/types/types';
import { IconEdit, IconTrash } from '@tabler/icons-react';
import { SiteInfoDelete } from '../types/clientsTypes';

interface Props {
    infoSite: SiteInfoDelete;
}

export default function DropdownOptionsSite({ infoSite }: Props) {

    const { setOpen } = useModalStore();
    const handleOpenModalDeleteSite = ()=> {
        setOpen('modalDeleteSite', infoSite);        
    }

    const options = [
        {
            label: 'Editar',
            icon: <IconEdit />,
            href: `/dashboard/clientes-sitios/KioskoTech/${infoSite.id}/editar`,
            variant: 'edit' as VariantButton,
        },
        {
            label: 'Eliminar',
            icon: <IconTrash />,
            variant: 'destructive' as VariantButton,
            onCLick: handleOpenModalDeleteSite,
        },

    ]

  return (
    <DropdownMenuButton options={options} />
  )
}