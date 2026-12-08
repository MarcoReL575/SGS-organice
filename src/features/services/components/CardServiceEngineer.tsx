import { ServiceInfo } from '../types/serviceTypes'
import { serviceOptions } from '@/src/shared/db/serviceOptions';
import { format } from 'date-fns';
import { IconClipboardList, IconImageInPicture, IconMapPin, IconSend } from '@tabler/icons-react';
import { estadosMexico } from '@/src/shared/db/listStates';
import { Button } from '@/src/shared/components/ui/button';
import SelectStatusServiceEngineer from './SelectStatusServiceEngineer';
import ButtonBack from '@/src/shared/components/ButtonBack';
import { DropdownMenuButton } from '@/src/shared/components/DropdownMenuButton';

interface Props {
    service: ServiceInfo;
}

export default function CardServiceEngineer({ service }: Props) {

    const serviceType = serviceOptions.find((type)=> type.value === service.serviceType);
    const state = estadosMexico.find((state)=> state.clave === service.site?.state);

    const options = [
        {
            label: 'Subir Imágenes',
            icon: <IconSend />,
            href: `/dashboard/servicios/${service.id}/evidencias-imagenes`,
        },
        {
            label: 'Documentar',
            icon: <IconClipboardList />,
            href: `/dashboard/servicios/${service.id}/documentar`,
        }
    ]

  return (
    <div className='border-2 rounded-lg p-4 space-y-4'>
        <div className='flex items-center justify-between font-bold text-lg'>
            <h2 className=''>{service.client?.name}</h2>
            <h3> Id: {service.site?.affiliationNumber}</h3>
        </div>
        <div className='border p-2 rounded-lg'>
            <p className='font-semibold'>Tipo de servico:</p>
            <p>{serviceType?.label}</p>
        </div>
        <div className='border p-2 rounded-lg'>
            <p className='font-semibold'>Fecha de servicio</p>
            <div className='flex items-center justify-between gap-2'>
                <p className='border p-2 rounded-lg'>Dia: {format(service.scheduledAt, 'dd/MM/yyyy')}</p>
                <p className='border p-2 rounded-lg'>Hora: {format(service.scheduledAt, 'HH:mm')} hrs</p>
            </div>
        </div>
        <div className='border p-2 rounded-lg'>
            <p className='flex gap-x-2 items-center font-semibold justify-center w-full'>
                Datos del sitio: 
                <IconMapPin />
            </p>
            <div>
                <p>{service.site?.name}</p>
                <p>Calle: {service.site?.street}, #{service.site?.exteriorNumber}, CP:{service.site?.postalCode}.</p>
                <p>{service.site?.city}, {state?.nombre}.</p>
            </div>
        </div>
        <div className='flex items-center justify-between gap-4'>
            <SelectStatusServiceEngineer serviceId={service.id} currentStatusOption={service.status} />
            <DropdownMenuButton options={options} />               
        </div>
    </div>
  )
}
