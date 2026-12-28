import { ServiceInfo } from '../types/serviceTypes'
import { serviceOptions } from '@/src/shared/db/serviceOptions';
import { format } from 'date-fns';
import { IconClipboardList, IconMapPin, IconSend } from '@tabler/icons-react';
import { estadosMexico } from '@/src/shared/db/listStates';
import SelectStatusServiceEngineer from './SelectStatusServiceEngineer';
import { DropdownMenuButton } from '@/src/shared/components/DropdownMenuButton';
import { servicioService } from '../services/servicioService';
import ButtonFinishService from './ButtonFinishService';

interface Props {
    service: ServiceInfo;
}

export default async function CardServiceEngineer({ service }: Props) {

    const [evidencesImages, evidencesService] = await Promise.all([
        servicioService.getEvidencesImages(service.id),
        servicioService.getServiceEvidence(service.id)
    ]);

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
        },
    ]

    const closeService = evidencesImages.evidencesImages.length > 0 && evidencesService.evidences !== undefined
    const statusRev = service.status === 'asignado' || service.status === 'en_transito' || service.status === 'en_sitio'

  return (
    <div className='border-2 rounded-lg p-4 space-y-4 shadow-2xl text-sm flex flex-col items-center justify-between'>
        <div className='flex items-center justify-between font-bold text-lg'>
            <h2 className=''>{service.client?.name}</h2>
            <h3> Id: {service.site?.affiliationNumber}</h3>
            <div>
                { closeService && statusRev &&  <ButtonFinishService  serviceId={service.id} />}
            </div>
        </div>
        <div className='flex gap-x-4 w-full'>
            <div className='border w-1/2 p-2 rounded-lg'>
                <p className='font-semibold'>Tipo de servico:</p>
                <p>{serviceType?.label}</p>
            </div>
            <div className='border w-1/2 p-2 rounded-lg '>
                <p className='font-semibold'>Fecha de servicio</p>
                <div className='flex items-center justify-between gap-1 flex-col '>
                    <p className='border p-2 rounded-lg'>Dia: {format(service.scheduledAt, 'dd/MM/yyyy')}</p>
                    <p className='border p-2 rounded-lg'>Hora: {format(service.scheduledAt, 'HH:mm')} hrs</p>
                </div>
            </div>
        </div>
        <div className='border p-2 rounded-lg'>
            <p className='flex gap-x-2 items-center font-semibold w-full'>
                <IconMapPin />
                Datos del sitio: 
            </p>
            <div className='text-center'>
                <p>{service.site?.name}</p>
                <p>Calle: {service.site?.street}, #{service.site?.exteriorNumber}, CP:{service.site?.postalCode}.</p>
                <p>{service.site?.city}, {state?.nombre}.</p>
            </div>
        </div>
        <div className='flex items-center justify-between gap-4 w-full'>
            <div className='w-1/2'>
                {
                    statusRev && <SelectStatusServiceEngineer serviceId={service.id} currentStatusOption={service.status} />
                }
            </div>
            <DropdownMenuButton options={options} />               
        </div>
    </div>
  )
}
