import ModalGlobal from '@/src/shared/components/modal/ModalGlobal'
import { useModalStore } from '@/src/shared/store/useModalStore'
import { deleteSiteAction } from '../actions/deleteSiteAction'
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { SiteInfoDelete } from '../types/clientsTypes';


export default function ModalDeleteSite() {
    const router = useRouter();
    const { data, setClose } = useModalStore();
    const info: SiteInfoDelete = data;
    const handleOpenModalDeleteSite = async() => {
        const { success, message } = await deleteSiteAction(info.id);
        if(!success) {
            toast.error(message);
            setClose();
        }

        if(success) {
            toast.success(message);
            setClose();
            router.push(`/dashboard/clientes-sitios/${info.slug}`);
        }

    }

  return (
        <ModalGlobal 
            title='Seguro que deseas eliminar al cliente'
            description='Recuerda que si cotinúas perderás toda la información de la sucursal y no podrás recuperarla'
            content='¿Seguro que deseas continuar y eliminar la sucursal?'
            handleFunction={handleOpenModalDeleteSite}
        />
  )
}