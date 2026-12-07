'use client'

import { clsx } from 'cn';

interface Props {
    statusService: string;
    setStatusService: () => void;
    nameTab: string;
    valueTab: string;
}

export default function TabsFilterServicesEngineer({ setStatusService, statusService, valueTab, nameTab }: Props) {
    return (
        <div
            className={clsx('transirion-all duration-500 cursor-pointer text-lg text-center ', statusService === valueTab && 'text-blue-600 font-bold border-b-2 border-b-blue-600')}
            onClick={setStatusService}
        >
            { nameTab }
        </div>
)
}
