'use client'

import { SelectEvidencesImages, ServiceEvidence } from '../types/serviceTypes';
import { Button } from '@/src/shared/components/ui/button';
import { IconCheck } from '@tabler/icons-react';
import { closeServiceAction } from '../actions/closeServiceAction';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

interface Props {
    serviceEvidence: ServiceEvidence | null;
    evidencesImages: SelectEvidencesImages[] | undefined;
}

export default function ButtonAdminCloseService({ evidencesImages, serviceEvidence }: Props) {

    const router = useRouter();
    
    if(evidencesImages === undefined || !serviceEvidence?.id) return (
        <>
        </>
    )

    const handleCloseService = async()=> {
        const { success, message } = await closeServiceAction(serviceEvidence?.serviceId);
        if(!success) {
            toast.error(message);
        };
    
        if(success) {
            toast.success('Servicio finalizado');
            router.push('/dashboard/revision')
        };
    };


  return (
    <Button 
        className='bg-blue-600 text-white hover:to-blue-400 transition-all duration-300'
        onClick={handleCloseService}
    >
        <IconCheck />
        Cerrar Servicio
    </Button>
  )
}
