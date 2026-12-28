import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/src/shared/components/ui/card'
import { ServiceInfo } from '../types/serviceTypes';
import { format } from 'date-fns';
import { statusList } from '@/src/shared/db/statusList';
import { serviceOptions } from '@/src/shared/db/serviceOptions';
import Link from 'next/link';
import { Button } from '@/src/shared/components/ui/button';
import { clsx } from 'cn';

interface Props {
    service: ServiceInfo;
}

export default function CardRevServices({ service }: Props) {

    const status = statusList.find((statusService)=> service.status === statusService.label);
    const typeService = serviceOptions.find((option)=> service.serviceType === option.value);
    const isRev = service.status === 'en_revision'

  return (
        <div className={clsx('grid gap-4 text-sm items-center', 
            isRev ? 'grid-cols-5' : 'grid-cols-4'
        )}>
            <p>{service.client?.name}</p>
            <p>{typeService?.label}</p>
            <p>{format(new Date(service.scheduledAt), 'dd/mm/yyyy')}</p>
            <p className='capitalize'>{status?.value}</p>
            {
                isRev && 
                    <Link href={`/dashboard/revision/${service.id}/revisar`}>
                        <Button variant={'outline'}>Revisar</Button>
                    </Link>
            }
        </div>
    )
}
