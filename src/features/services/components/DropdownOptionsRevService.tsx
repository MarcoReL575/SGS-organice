import { DropdownMenuButton } from '@/src/shared/components/DropdownMenuButton'
import { VariantButton } from '@/src/shared/types/types';
import { IconChecklist, IconEdit } from '@tabler/icons-react'

interface Props {
    serviceId: string;
}

export default function DropdownOptionsRevService({ serviceId }: Props) {
    const options = [
        {
            label: 'Revisar Servicio',
            icon: <IconEdit />,
            href: `/dashboard/revision/${serviceId}/revisar`,
            variant: 'destructive' as VariantButton
        },
        {
            label: 'Cerrar Servicio',
            icon: <IconChecklist />,
            href: `/dashboard/servicios/${serviceId}/editar`,
            variant: 'edit' as VariantButton
        },
    ]

  return (
    <DropdownMenuButton 
        options={options}
    />
  )
}
