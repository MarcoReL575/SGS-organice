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
        <section className='grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-x-12 gap-y-12 mt-8'>
            {
                services.map((service)=> (
                    <CardServiceEngineer key={service.id} service={service} />
                ))
            }
        </section>
    </>
  )
}

