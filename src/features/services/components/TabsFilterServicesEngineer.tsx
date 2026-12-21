'use client'

import { clsx } from 'cn';

interface Props {
    nameTab: string;
    valueTab: string;
    statusService: string;
    setStatusService: (value: string) => void;
    number: number;
}

export default function TabsFilterServicesEngineer({ setStatusService, statusService, valueTab='asignado', nameTab, number }: Props) {
    return (
        <div
            className={clsx('cursor-pointer text-sm text-center flex items-center gap-x-1', statusService === valueTab && 'text-blue-600 font-bold border-b-2 border-b-blue-600')}
            onClick={() => setStatusService(valueTab)}
        >
           <span> { nameTab } </span>
            <span className='flex items-center justify-center px-2 bg-blue-100 rounded-lg'>{number}</span>
        </div>
)
}
