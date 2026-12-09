'use client'

import { clsx } from 'cn';

interface Props {
    nameTab: string;
    valueTab: string;
    statusService: string;
    setStatusService: (value: string) => void;
}

export default function TabsFilterServicesEngineer({ setStatusService, statusService, valueTab, nameTab }: Props) {
    return (
        <div
            className={clsx('cursor-pointer text-center ', statusService === valueTab && 'text-blue-600 font-bold border-b-2 border-b-blue-600')}
            onClick={() => setStatusService(valueTab)}
        >
            { nameTab }
        </div>
)
}
