'use client'

import { Route } from 'next';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import TabsFilterServicesEngineer from './TabsFilterServicesEngineer';

export default function SectionTabsServices() {

    const menuTabs = [
        { name: 'Asignado', value: 'asignado' },
        { name: 'Tránsito', value: 'en_transito' },
        { name: 'Sitio', value: 'en_sitio' },
        { name: 'Revisión', value: 'en_revision' },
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
    <section className="grid grid-cols-5 gap-4 borde-2 max-w-xl mx-auto">
        {
            menuTabs.map((tab)=> (
                <TabsFilterServicesEngineer
                    key={tab.value}
                    nameTab={tab.name}
                    valueTab={tab.value}
                    statusService={ currentStatus}
                    setStatusService={() => handleSelectTab(tab.value)}
                />
            ))
        }
    </section>
  )
}
