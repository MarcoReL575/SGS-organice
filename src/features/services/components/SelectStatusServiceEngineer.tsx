'use client'

import toast from "react-hot-toast";
import { servicioService } from "../services/servicioService";
import { setStatusServiceAction } from "../actions/setStatusServiceAction";
import { useRouter } from "next/navigation";

interface Props {
    serviceId: string;
    currentStatusOption: string;
}

export default function SelectStatusServiceEngineer({ serviceId, currentStatusOption }: Props) {

    const router = useRouter();
    const options = [
        { value:  "asignado", label: 'Asignado' },
        { value: "en_transito",  label: 'En Transito'  },
        { value:  "en_sitio",  label: 'En Sitio' },
        { value: "pendiente",  label: 'Pendiente' },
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

  return (
    <select name="" value={currentStatusOption} className='border p-2 w-1/2 rounded-lg ' onChange={(e)=> handleChangeStatusService(e.target.value)}>
        {options.map((option)=> (
           <option key={option.value} value={option.value}>{option.label}</option>
        ))}
    </select>
  )
}