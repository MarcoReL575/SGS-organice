'use client'

import { Route } from 'next';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import TabsFilterServicesEngineer from './TabsFilterServicesEngineer';
import { ServiceInfo } from '../types/serviceTypes';

interface Props {
    services: ServiceInfo[];
}

export default function SectionTabsServices({ services }: Props) {

    const menuTabs = [
        { name: 'Asignado', value: 'asignado' },
        { name: 'Tránsito', value: 'en_transito' },
        { name: 'Sitio', value: 'en_sitio' },
        { name: 'Revisión', value: 'en_revision' },
        { name: 'Corregir', value: 'correcion' },
        { name: 'Finalizados', value: 'finalizados' },
    ];

    
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const currentStatus = searchParams.get('status') ?? 'asignado';
    
    const handleSelectTab = (value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('status', value);
        router.replace(`${pathname}?${params.toString()}` as Route);
    };

  return (
    <section className="grid grid-cols-3 sm:grid-cols-6 gap-4 borde-2 max-w-xl mx-auto">
        {
            menuTabs.map((tab)=> {
                const servicesNumber = services.filter((service)=> service.status === tab.value).length;
                return (
                    <div key={tab.value} className='flex items-center justify-around'>
                        <TabsFilterServicesEngineer
                            key={tab.value}
                            nameTab={tab.name}
                            valueTab={tab.value}
                            statusService={ currentStatus}
                            setStatusService={() => handleSelectTab(tab.value)}
                            number={servicesNumber}
                        />
                    </div>
                )
            })
        }
    </section>
  )
}
