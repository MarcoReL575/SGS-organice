import ButtonBack from '@/src/shared/components/ButtonBack'

export default function PageServices() {
  return (
    <section>
        <div className='flex items-center w-full justify-end'>
          <ButtonBack url='/dashboard/servicios/agregar' type='redirigir' name='Agregar Servicio' />
        </div>
        <header>
          <h1 className='text-3xl font-semibold'>Lleva un registro total de los servicios</h1>
          <p className='text-gray-500'>En esta página están listados los servicios que has dado de alta.</p>
        </header>
    </section>
  )
}
