import { DropdownMenuButton } from '@/src/shared/components/DropdownMenuButton'
import { VariantButton } from '@/src/shared/types/types';
import { IconEdit } from '@tabler/icons-react'
import { TrashIcon } from 'lucide-react';

interface Props {
    serviceId: string;
}

export default function DropdownOptionsServices({ serviceId }: Props) {

    const handleOpenDeleteService = ()=> {

    }

    const options = [
        {
            label: 'Editar',
            icon: <IconEdit />,
            href: `/dashboard/servicios/${serviceId}/editar`
        },
        {
            label: 'Eliminar',
            icon: <TrashIcon />,
            onCLick:  handleOpenDeleteService,
            variant: 'destructive' as VariantButton
        }
    ]

  return (
    <DropdownMenuButton 
        options={options}
    />
  )
}
