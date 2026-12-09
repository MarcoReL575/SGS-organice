import z from "zod";

export const ServiceSchema = z.object({
    clientId: z.uuid({ message: 'Este campo es obligatorio' }).min(1, { message: 'El id del cliente es obligatorio' }),
    idc: z.uuid({ message: 'Este campo es obligatorio' }).min(1, { message: 'Se debe de asignar un ingeniero' }),
    siteId: z.uuid({ message: 'Este campo es obligatorio' }).min(1, { message: 'El sitio es obligatorio' }),
    serviceType: z.string().min(1, { message: 'El tipo del servicio es obligatorio' }),
    scheduledDate: z.string().min(1, "Selecciona una fecha"),
    scheduledTime: z.string().min(1, "Selecciona una hora"),
});

export const ServiceInsertSchema = ServiceSchema.pick({
    clientId: true,
    idc: true,
    serviceType: true,
    siteId: true
}).extend({
    scheduledAt: z.date().min(1, "Selecciona una fecha"),
    createdByUser:  z.uuid({ message: 'Este campo es obligatorio' }).min(1, { message: 'El id del cliente es obligatorio' }),
});

export const EvidenceServiceSchema = z.object({
    clientName: z.string().min(1, { message: 'El nombre del persona que atiende es obligatorio' }),
    comments: z.string().min(1, { message: 'Los comentarios son obligatorios' }),
    initDate: z.string().min(1, "Selecciona una fecha de inicio "),
    initTime: z.string().min(1, "Selecciona una hora de inicio "),
    endDate: z.string().min(1, "Selecciona una fecha de fin"),
    endTime: z.string().min(1, "Selecciona una hora de fin"),
    clientVoBo: z.string().min(1, 'El nombre de la persona que otora el VoBo es obligatorio')
})