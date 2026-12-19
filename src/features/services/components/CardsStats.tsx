import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/src/shared/components/ui/card'
import { clsx } from 'cn';
import { ReactNode } from 'react';

interface Props {
    title: string;
    number: number;
    description: string;
    className?: string;
    icon?: ReactNode;
}

export default function CardsStats({ title, description, number, className, icon }: Props) {
  return (
    <Card className={`text-center border-2 ${className}`}>
        <CardHeader className='flex items-center justify-around'>
            <CardTitle className=' text-5xl font-bold flex items-center justify-center gap-x-4'>
                <span>
                    {number}
                </span>
            </CardTitle>
            <CardDescription className='flex flex-col w-1/2'>
                <span className=' border-2 w-fit rounded-full p-0.5 mx-auto'>
                    {icon && icon}
                </span>
                <span className=' text-center font-semibold'>
                    {title}
                </span>
            </CardDescription>
        </CardHeader>
        <CardContent>
            <p>{description}</p>
        </CardContent>
    </Card>
  )
}
