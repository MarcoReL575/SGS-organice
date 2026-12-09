'use client'

import { Button } from '@/src/shared/components/ui/button'
import { IconCheck } from '@tabler/icons-react'
import toast from 'react-hot-toast';
import { submitServiceAction } from '../actions/submitServiceAction';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Route } from 'next';

interface Props {
  serviceId: string;
}

export default function ButtonFinishService({ serviceId }: Props) {
  
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const params = new URLSearchParams(searchParams.toString());
  
  const handleSubmitService = async()=> {
    const { success, message } = await submitServiceAction(serviceId);
    if(!success) {
      toast.error(message);
    }

    if(success){
      toast.success(message);
      params.set("status", "en_revision");
      router.replace(`${pathname}?${params.toString()}` as Route);
    }
  }


  return (
    <Button 
      variant={'outline'} 
      className='text-xs bg-black text-white font-semibold hover:bg-black/80'
      onClick={handleSubmitService}
    >
      <IconCheck />
      Cerrar servicio
    </Button>
  )
}
