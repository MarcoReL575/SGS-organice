import Link from 'next/link';
import { ServiceInfo } from '../types/serviceTypes';
import CardRevServices from './CardRevServices';

interface Props {
    nextServices: ServiceInfo[];
}

export default function SectionNextServices({ nextServices }: Props) {
  return (
    <section className='flex flex-col space-y-4 border p-4 rounded-lg'>
        <h2 className='text-xl font-semibold'>Próximos servicios para Hoy</h2>
        {
            nextServices.length > 0 
                ?   nextServices.map((service)=> (        
                        <CardRevServices key={service.id} service={service} />
                    ))
                :   <div className='flex items-center justify-center font-semibold text-gray-500'>
                        No hay servicios asignados para el día de hoy
                    </div>
        }
        <div className='flex items-center justify-end'>
            <Link href={'http://localhost:3000/dashboard/servicios'} className='text-blue-600  border-b w-fit '>
                Ver todos los servicios
            </Link>
        </div>
    </section>
  )
}
