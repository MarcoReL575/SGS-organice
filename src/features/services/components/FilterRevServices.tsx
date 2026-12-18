'use client'

import { Button } from '@/src/shared/components/ui/button';
import { clsx } from 'cn';

interface Props {
    activeTab: string;
    setActiveTab: (value: string)=> void;
    value: string;
    label: string;
}

export default function FilterRevServices({ setActiveTab, activeTab, value, label }: Props) {

  return (
    <Button
        onClick={() => setActiveTab(value)}
        className={clsx(
            "px-4 py-1.5 rounded-lg border border-gray-300 text-sm font-medium capitalize transition-colors",
            activeTab === value && 'border-blue-600 bg-blue-100 text-blue-600'
        )}
    >
        {label}
    </Button>
  )
}
