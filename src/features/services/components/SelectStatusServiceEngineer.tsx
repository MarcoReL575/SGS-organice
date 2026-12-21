'use client'

import toast from "react-hot-toast";
import { servicioService } from "../services/servicioService";
import { setStatusServiceAction } from "../actions/setStatusServiceAction";
import { useRouter } from "next/navigation";

interface Props {
    serviceId: string;
    currentStatusOption: string;
    role?: 'supervisor' | 'ingeniero';
}

export default function SelectStatusServiceEngineer({ serviceId, currentStatusOption, role }: Props) {

    const router = useRouter();
    const isAdmin = role !== undefined && role === 'supervisor';

    const optionsEngineer = [
        { value:  "asignado", label: 'Asignado' },
        { value: "en_transito",  label: 'En Transito'  },
        { value:  "en_sitio",  label: 'En Sitio' },
        { value: "pendiente",  label: 'Pendiente' },
    ];

    const optionsSupervisor = [
        { value:  "asignado", label: 'Asignado' },
        { value: "en_transito",  label: 'En Transito'  },
        { value:  "en_sitio",  label: 'En Sitio' },
        { value: "pendiente",  label: 'Pendiente' },
        { value: "en_revision",  label: 'Revisión' },
        { value: "correccion",  label: 'Corrección' },
        { value: "finalizado",  label: 'Finalizado' },
        { value: "cancelado",  label: 'Cancelado' },
    ];

    const handleChangeStatusService = async(status: string)=> {
        const { success, message } = await setStatusServiceAction(serviceId, status);
        if(!success) {
            toast.error(message);
        }

        if(success) {
            router.refresh();
            toast.success(message);
        }
    }

    const options = isAdmin ? optionsSupervisor : optionsEngineer

  return (
    <select 
        name="" 
        value={currentStatusOption} 
        className='border h-fit w-fit py-0.5 px-2 rounded-lg ' 
        onChange={(e)=> handleChangeStatusService(e.target.value)}
    >
        {   options.map((option)=> (
                <option key={option.value} value={option.value}>{option.label}</option>
            ))  
        }
    </select>
  )
}