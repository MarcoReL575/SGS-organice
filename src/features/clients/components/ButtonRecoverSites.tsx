'use client'

import { DropdownMenuButton } from '@/src/shared/components/DropdownMenuButton'
import { IconRestore } from '@tabler/icons-react'
import { recoverSiteAction } from '../actions/recoverSite'
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { SiteInfoDelete,  } from '../types/clientsTypes';

interface Props {
    site: SiteInfoDelete;
}

export default function ButtonRecoverSites({ site }: Props) {
    const router = useRouter();
    
    const recoverSite = async()=> {
        const { success, message } = await recoverSiteAction(site.id);
        if(!success) {
            toast.error(message);
        }

        if(success) {
            toast.success(message);
            router.push(`/dashboard/clientes-sitios/${site.slug}`);
        }
    }

    const options = [
        {
            label: 'Recuperar Sitio',
            icon: <IconRestore />,
            onCLick: recoverSite
        }
    ]

  return (
    <DropdownMenuButton 
        options={options}
    />
  )
}
