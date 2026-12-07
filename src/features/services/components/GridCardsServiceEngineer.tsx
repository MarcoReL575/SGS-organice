'use client'

import { useState } from 'react'
import TabsFilterServicesEngineer from './TabsFilterServicesEngineer';
import { ServiceInfo } from '../types/serviceTypes';
import CardServiceEngineer from './CardServiceEngineer';

interface Props {
    servicesList: ServiceInfo[];
}

export default function GridCardsServiceEngineer({ servicesList }: Props) {
    const [statusService, setStatusService] = useState('asignado');
    const services = servicesList.filter((services)=> services.status === statusService);

  return (
    <>
        <section className="flex flex-col w-2/3 mx-auto xl:grid grid-cols-5 gap-4 borde-2">
            <TabsFilterServicesEngineer
                nameTab='Asignado'
                valueTab='asignado'
                setStatusService={()=> setStatusService('asignado')}
                statusService={statusService}
            />
            <TabsFilterServicesEngineer
                nameTab='En Tránsito'
                valueTab='en_transito'
                setStatusService={()=> setStatusService('en_transito')}
                statusService={statusService}
            />
            <TabsFilterServicesEngineer
                nameTab='En Sitio'
                valueTab='en_sitio'
                setStatusService={()=> setStatusService('en_sitio')}
                statusService={statusService}
            />
            <TabsFilterServicesEngineer
                nameTab='En Revisión'
                valueTab='rev'
                setStatusService={()=> setStatusService('rev')}
                statusService={statusService}
            />
            <TabsFilterServicesEngineer
                nameTab='Finalizados'
                valueTab='finalizados'
                setStatusService={()=> setStatusService('finalizados')}
                statusService={statusService}
            />
        </section>
        <section className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-4 gap-y-12 mt-8'>
            {
                services.map((service)=> (
                    <CardServiceEngineer key={service.id} service={service} />
                ))
            }
        </section>
    </>
  )
}