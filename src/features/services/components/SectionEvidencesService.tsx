import { format } from "date-fns";
import { SelectServiceEvidence, ServiceEvidence } from "../types/serviceTypes"

interface Props {
    serviceEvidence: ServiceEvidence | null;
}

export default function SectionEvidencesService({ serviceEvidence }: Props) {
    console.log({serviceEvidence})

    if(serviceEvidence === null || !serviceEvidence?.startService) return (
        <div>Aún no se ha documentado este servicio</div>
    )

  return (
    <div className="border rounded-lg space-y-4 p-8">
        <h1 className="text-2xl font-black">Evidencias del servicio</h1>
        <div>
            <h2 className="font-bold text-lg">Datos Del Cliente</h2>
            <p className="font-semibold">Id: <span className="font-normal">{serviceEvidence?.serviceId}</span></p>
            <p className="font-semibold">Cliente que atendió en sitio: <span className="font-normal">{serviceEvidence?.clientName}</span></p>
            <p className="font-semibold">VoBo del cliente: <span className="font-normal">{serviceEvidence?.clientVoBo}</span></p>
        </div>
        <div>
            <h2 className="font-bold text-lg" >Datos del Servicio</h2>
            <p className="font-semibold">
                Fecha de Inicio: 
                <span className="font-normal"> {format(serviceEvidence.startService, 'HH:mm')}hrs</span>
                <span className="font-normal"> - {format(serviceEvidence.startService, 'dd-MM-yyyy')}</span>
            </p>
            <p className="font-semibold">
                Fecha de Terminación: 
                <span className="font-normal"> {format(serviceEvidence.endService, 'HH:mm')}hrs.</span>
                <span className="font-normal"> - {format(serviceEvidence.endService, 'dd-MM-yyyy')}.</span>
            </p>
            <p className="font-semibold">Comentarios del Ingeniero: <span className="font-normal">{serviceEvidence?.comments}</span></p>
        </div>
    </div>
  )
}
