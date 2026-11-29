import z from "zod";

export const ServiceSchema = z.object({
    clientId: z.uuid({ message: 'Este campo es obligatorio' }).min(1, { message: 'El id del cliente es obligatorio' }),
    service_engineer: z.uuid({ message: 'Este campo es obligatorio' }).min(1, { message: 'Se debe de asignar un ingeniero' }),
    siteId: z.uuid({ message: 'Este campo es obligatorio' }).min(1, { message: 'El sitio es obligatorio' }),
    serviceType: z.string().min(1, { message: 'El tipo del servicio es obligatorio' }),
    scheduledDate: z.string().min(1, "Selecciona una fecha"),
    scheduledTime: z.string().min(1, "Selecciona una hora"),
});

export const ServiceInsertSchema = ServiceSchema.pick({
    clientId: true,
    service_engineer: true,
    serviceType: true,
    siteId: true
}).extend({
    scheduledAt: z.date().min(1, "Selecciona una fecha"),
    createdByUser:  z.uuid({ message: 'Este campo es obligatorio' }).min(1, { message: 'El id del cliente es obligatorio' }),
});