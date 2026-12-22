'use client'

import { monthList } from '@/src/shared/db/monthList'
import { Route } from 'next';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { getLastFiveYears } from '../helper/getLastFiveYears';

interface Props {
    month: string;
    year: string;
    years: number[];
}

export default function FilterSelectMonth({ month, year, years }: Props) {

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const handleUpdateParams = ( nextMonth: string, nextYear: string)=> {
        const params = new URLSearchParams(searchParams.toString());
        
        nextMonth === 'all' 
            ?   params.set('month', 'all')
            :   params.set('month', nextMonth)        

        nextYear === 'all'
            ?   params.set('year', 'all')
            :   params.set('year', nextYear)

        const query = params.toString();
        const nextUrl = (query ? `${pathname}?${query}` : pathname) as Route;
        router.replace(nextUrl);
    }

    const listYear = getLastFiveYears()

  return (   
    <section className='flex items-center gap-x-4'>
        <h2>Selecciona un mes y año:</h2>
        <select 
            value={month}
            onChange={(e)=> handleUpdateParams(e.target.value, year)}
            className='p-1 border rounded-lg'
        >
            <option value='all'>--Todos los meses--</option>
            {
                monthList.map((month)=> (
                    <option key={month.value} value={month.value}>{month.name}</option>
                ))
            }
        </select>

        <select
            value={year}
            onChange={(e) => handleUpdateParams(month, e.target.value)}
            className="rounded-md border px-3 py-2 text-sm"
        >
            <option value="all">Todos los años</option>
            {listYear.map((y) => (
                <option key={y} value={String(y)}>
                    {y}
                </option>
            ))}
        </select>
    </section> 
    )
}
