'use client'

import { FormComponent, FormError, FormInput, FormLabel, FormSubmit } from "@/src/shared/components/form";
import { serviceOptions } from "@/src/shared/db/serviceOptions";
import { IconCheck } from "@tabler/icons-react";
import { User } from "better-auth/types";
import { ClientSelect, SiteSelect } from "../../clients/types/clientsTypes";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ServiceSchema } from "../schema/serviceSchemas";
import { ServiceForm } from "../types/serviceTypes";
import { addServiceAction } from "../actions/addServiceAction";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface Props {
    engineers: User[];
    clients: ClientSelect[];
    sites: SiteSelect[];
}

export default function FormService({ engineers, clients, sites }: Props) {
    const [clientId, setClientId] = useState('');
    const router = useRouter();

    const optionsSites = sites.filter((site)=> site.clientId === clientId);

    const { register, reset, handleSubmit, formState: { errors } } = useForm({
        mode: 'all',
        resolver: zodResolver(ServiceSchema),
    });

    const handleCreateService = async(dataService: ServiceForm)=> {
        const { success, message } = await addServiceAction(dataService);
        if(!success) {
            toast.error(message);
        }

        if(success) {
            toast.success(message);
            reset();
            router.push('/dashboard/servicios');
        }
    }

  return (
    <FormComponent
        className="flex flex-col p-4 border rounded-lg space-y-2"
        onSubmit={handleSubmit(handleCreateService)}
    >
        <FormLabel>Selecciona un cliente</FormLabel>
        <select
            {...register('clientId')}
            className="border p-2 rounded-lg"
            onChange={(e)=> setClientId(e.target.value)}
        >
            <option value=''>--Elige una opción--</option>
            {
                clients.map((client)=> (
                    <option key={client.id} value={client.id}>{client.name}</option>
                ))
            }
        </select>
        { errors.clientId && <FormError>{errors.clientId.message}</FormError> }

        <FormLabel>Seleccion una sucursal</FormLabel>
        <select
            {...register('siteId')}
            className="border p-2 rounded-lg"
        >
            <option value=''>--Elige una opción--</option>
            {
                optionsSites.map((site)=> (
                    <option key={site.id} value={site.id}>{site.name} Id:{site.affiliationNumber}</option>
                ))
            }
        </select>
        { errors.siteId && <FormError>{errors.siteId.message}</FormError> }

        <FormLabel>Tipo de servicio</FormLabel>
        <select
            {...register('serviceType')}
            className="border p-2 rounded-lg"
        >
            <option value=''>--Elige una opción--</option>
            {
                serviceOptions.map((service)=> (
                    <option key={service.value} value={service.value}>{service.label}</option>
                ))
            }
        </select>
        { errors.serviceType && <FormError>{errors.serviceType.message}</FormError> }

        <FormLabel>Asignar Ingeniero</FormLabel>
        <select
            {...register('service_engineer')}
            className="border p-2 rounded-lg"
        >
            <option value=''>--Elige una opción--</option>
            {
                engineers.map((engineer)=> (
                    <option key={engineer.id} value={engineer.id}>{engineer.name}</option>
                ))
            }
        </select>
        { errors.service_engineer && <FormError>{errors.service_engineer.message}</FormError> }

        <FormLabel>Agrega fecha de cita</FormLabel>
        <FormInput {...register('scheduledDate')} type="date" />
        { errors.scheduledDate && <FormError>{errors.scheduledDate.message}</FormError> }

        <FormLabel>Agrega hora de cita</FormLabel>
        <FormInput {...register('scheduledTime')} type="time"/>
        { errors.scheduledTime && <FormError>{errors.scheduledTime.message}</FormError> }

        <FormSubmit>
            <IconCheck />
            Crear servicio
        </FormSubmit>

    </FormComponent>
  )
}




