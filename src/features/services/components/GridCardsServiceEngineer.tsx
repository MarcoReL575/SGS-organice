import { ServiceInfo } from '../types/serviceTypes';
import CardServiceEngineer from './CardServiceEngineer';

interface Props {
    servicesList: ServiceInfo[];
    params: string | undefined;
}

export default function GridCardsServiceEngineer({ servicesList, params }: Props) {

    const services = servicesList.filter((service)=> service.status === params);

  return (
    <>
        <section className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-4 gap-y-12 mt-8'>
            {
                services.map((service)=> (
                    <CardServiceEngineer key={service.id} service={service} />
                ))
            }
        </section>
    </>
  )
}

