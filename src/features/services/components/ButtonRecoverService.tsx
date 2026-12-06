import { DropdownMenuButton } from '@/src/shared/components/DropdownMenuButton'
import { VariantButton } from '@/src/shared/types/types'
import { IconRestore } from '@tabler/icons-react'
import { recoverServiceAction } from '../actions/recoverServiceAction'
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

interface Props {
    serviceId: string;
}

export default function ButtonRecoverService({ serviceId }: Props) {
    const router = useRouter();

    const handleRecoverService = async()=> {
        const { success, message } = await recoverServiceAction(serviceId);

        if(!success) {
            toast.error(message);
        }

        if(success) {
            router.refresh();
            toast.success(message);
        }
    }

    const options = [
        {
            label: 'Recuperar',
            icon:  <IconRestore />,
            onCLick: handleRecoverService,
            variant: 'recover' as VariantButton,
        }
    ]

  return (
    <DropdownMenuButton 
        options={options}
    />
  )
}
