import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/src/shared/components/ui/card'
import { ServiceInfo } from '../types/serviceTypes';
import { format } from 'date-fns';
import { statusList } from '@/src/shared/db/statusList';
import { serviceOptions } from '@/src/shared/db/serviceOptions';
import Link from 'next/link';

interface Props {
    service: ServiceInfo;
}

export default function CardRevServices({ service }: Props) {

    const status = statusList.find((statusService)=> service.status === statusService.label);
    const typeService = serviceOptions.find((option)=> service.serviceType === option.value);

  return (
        <div className='flex gap-4 items-center justify-between p-1'>
            <p>{service.client?.name}</p>
            <p>{typeService?.label}</p>
            <p>{format(new Date(service.scheduledAt), 'dd/mm/yyyy')}</p>
            <p className='capitalize'>{status?.value}</p>
        </div>
    )
}
