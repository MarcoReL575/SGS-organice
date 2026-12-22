import Link from 'next/link';
import { ServiceInfo } from '../types/serviceTypes';
import CardRevServices from './CardRevServices';

interface Props {
    services: ServiceInfo[];
}

export default function SectionRevServices({ services }: Props) {
  return (
    <section className='flex flex-col space-y-4 border p-4 rounded-lg'>
        <h2 className='text-xl font-semibold'>Pendientes de Revisión</h2>
        {
            services.length > 0 
                ?   services.map((service)=> (        
                        <CardRevServices key={service.id} service={service} />
                    ))
                :   <div className='flex items-center justify-center font-semibold text-gray-500'>
                        Por ahora no hay servicios en revisión
                    </div>
        }
        <div className='flex items-center justify-end'>
            <Link href={'http://localhost:3000/dashboard/revision'} className='text-blue-600  border-b w-fit '>
                Ver todos los servicios
            </Link>
        </div>
    </section>
  )
}
