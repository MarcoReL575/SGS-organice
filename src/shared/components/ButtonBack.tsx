import React from 'react'
import { Button } from './ui/button'
import Link from 'next/link'
import { Route } from 'next'
import { IconArrowLeft, IconCirclePlus } from '@tabler/icons-react'
import { clsx } from 'cn'

interface Props {
  url: string;
  type?: 'redirigir'
  name?: string
}

export default function ButtonBack({ url, type, name = 'Regresar' }: Props) {
  return (
    <Link href={url as Route} className='w-fit'>
        <Button className={clsx('flex items-center text-white duration-300 transition-all', 
          type === 'redirigir' ? 'bg-green-500 hover:bg-green/70' : 'bg-black hover:bg-black/70'
        )}>
            {
              type === 'redirigir'
                ? <>
                    <IconCirclePlus />
                    {name}
                  </>
                : <>
                    <IconArrowLeft />
                    Regresar
                  </>
            }
        </Button>
    </Link>
  )
}
