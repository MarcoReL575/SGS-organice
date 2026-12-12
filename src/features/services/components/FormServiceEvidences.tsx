'use client'

import { FormComponent, FormError, FormInput, FormLabel, FormSubmit } from '@/src/shared/components/form'
import { IconCheck } from '@tabler/icons-react'
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from 'react-hook-form'
import { EvidenceServiceSchema } from '../schema/serviceSchemas';
import { EvidenceServiceInsertForm, InsertServiceEvidence, SelectServiceEvidence } from '../types/serviceTypes';
import { submitEvidenceServiceAction } from '../actions/submitEvidenceServiceAction';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { editEvidencesAction } from '../actions/editEvidencesAction';
import { set } from 'zod';
import { useMemo } from 'react';

interface Props {
    serviceId: string;
    evidences?: SelectServiceEvidence;
}

export default function FormServiceEvidences({ serviceId, evidences }: Props) {

    const router = useRouter();
    const isEdit = evidences?.id;

    const formValues = useMemo(()=> {
        if(!isEdit) {
            return {
                clientName: '',
                clientVoBo: '',
                comments: '',
                endDate: '',
                endTime: '',
                initDate: '',
                initTime: ''
            }
        }

        return {
            clientName: evidences.clientName,
            clientVoBo: evidences.clientVoBo,
            comments: evidences.comments,
            endDate: format(new Date(evidences.endService), 'yyyy-MM-dd'),
            endTime: format(new Date(evidences.endService), 'HH:mm'),
            initDate: format(new Date(evidences.startService), 'yyyy-MM-dd'),
            initTime: format(new Date(evidences.startService), 'HH:mm')
        }
    }, [evidences])

    const { register, reset, handleSubmit, formState: { errors } } = useForm({
        mode: 'onBlur',
        resolver: zodResolver(EvidenceServiceSchema),
        defaultValues: formValues,
        values: formValues
    });

    
    const handleSubmitEvidenceService = async(evidenceService: EvidenceServiceInsertForm)=> {

        const { success, message } = isEdit 
            ? await  editEvidencesAction(evidences.id, evidenceService, serviceId)
            : await submitEvidenceServiceAction(serviceId, evidenceService)

        if(!success) {
            toast.error(message)
        }

        if(success) {
            toast.success(message);
            reset(evidenceService);
            router.push('/dashboard/servicios?status=asignado');
            router.refresh();
        }
    }

  return (
    <FormComponent
        className='border p-8 rounded-lg flex flex-col'
        onSubmit={handleSubmit(handleSubmitEvidenceService)}
    >
        <FormLabel id=''>Cliente que atiende</FormLabel>
        <FormInput {...register('clientName')} type='text' placeholder='' />
        {errors.clientName && <FormError>{errors.clientName.message}</FormError>}

        <FormLabel>Comentarios</FormLabel>
        <textarea 
            placeholder='Agrega los comentarios del servicio...'
            className='border rounded-lg p-1'
             {...register('comments')}
        />
        {errors.comments && <FormError>{errors.comments.message}</FormError>}

        <div className='border p-4 rounded-lg'> 
            <legend className='text-xl font-semibold'>Inicio de Labores</legend>
            <div className='flex items-center justify-between'>
                <div>
                    <FormLabel>Fecha Inicio</FormLabel>
                    <FormInput  {...register('initDate')} type='date' />
                </div>
                <div>
                    <FormLabel>Hora Inicio</FormLabel>
                    <FormInput  {...register('initTime')} type='time' />
                </div>
            </div>
            {errors.initDate && <FormError>{errors.initDate.message}</FormError>}
            {errors.initTime && <FormError>{errors.initTime.message}</FormError>}
        </div>

        <div className='border p-4 rounded-lg'>
            <legend className='text-xl font-semibold'>Termino de Labores</legend>
            <div className='flex justify-between'>
                <div className=''>
                    <FormLabel>Fecha Fin</FormLabel>
                    <FormInput  {...register('endDate')} type='date' />
                </div>
                <div>
                    <FormLabel>Hora Fin</FormLabel>
                    <FormInput  {...register('endTime')} type='time' />
                </div>
            </div>
            {errors.endDate && <FormError>{errors.endDate.message}</FormError>}
            {errors.endTime && <FormError>{errors.endTime.message}</FormError>}
        </div> 

        <FormLabel>VoBo del Cliente</FormLabel>
        <FormInput  {...register('clientVoBo')} type='text' placeholder='' />
        {errors.clientVoBo && <FormError>{errors.clientVoBo.message}</FormError>}

        <FormSubmit>
            <IconCheck />
            {
                isEdit ? 'Editar comentarios' : 'Subir comentarios'
            }
        </FormSubmit>
    </FormComponent>
  )
}
