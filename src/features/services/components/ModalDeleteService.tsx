import ModalGlobal from '@/src/shared/components/modal/ModalGlobal'
import { deleteServiceAction } from '../actions/deleteServiceAction'
import { useModalStore } from '@/src/shared/store/useModalStore'
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function ModalDeleteService() {
    const router = useRouter();    
    const { data, setClose } = useModalStore();

    const handleDeleteService = async()=> {
        const { success, message } = await deleteServiceAction(data as string);
        if(!success) {
            toast.error(message);
        }

        if(success) {
            setClose();
            toast.success(message);
            router.refresh();
        }
    }

  return (
    <ModalGlobal
        title='Seguro que deseas eliminar el Servicio'
        description='Recuerda que al eliminar el servicio, perderás toda la información y no podrás recuperarla'
        content='¿Seguro que deseas continuar y eliminar el servicio?'
        handleFunction={handleDeleteService}
    />
  )
}
