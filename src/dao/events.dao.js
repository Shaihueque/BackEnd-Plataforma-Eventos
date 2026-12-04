import Event from '../models/Event.js';

// Obtener todos los eventos
export const getAllEvents = async () => {
    return await Event.find().lean();
};

// Obtener únicamente los eventos publicados
export const getPublishedEvents = async () => {
    return await Event.find({
        status: 'published'
    }).lean();
};

// Obtener un evento por su ID
export const getEventById = async (id, session = null) => {
    return await Event.findById(id)
        .session(session)
        .lean();
};

// Crear un evento
export const createEvent = async (eventData) => {
    return await Event.create(eventData);
};

// Actualizar un evento aplicando las condiciones de seguridad
export const updateEvent = async (id, eventData, organizerId = null) => {

    // Construir el filtro de actualización
    const filter = {
        _id: id,
        status: { $in: ['draft', 'published'] }
    };

    // Restringir la actualización al propietario cuando corresponda
    if (organizerId !== null) {
        filter.organizer = organizerId;
    }

    // Verificar que la capacidad no sea inferior a las reservas
    if (Object.hasOwn(eventData, 'capacity')) {
        filter.$expr = {
            $lte: [
                { $ifNull: ['$reservedTickets', 0] },
                eventData.capacity
            ]
        };
    }

    // Impedir que un evento con reservas vuelva a borrador
    if (eventData.status === 'draft') {
        filter.reservedTickets = 0;
    }

    // Actualizar el evento únicamente si cumple las condiciones
    return await Event.findOneAndUpdate(
        filter,
        {
            $set: eventData
        },
        {
            returnDocument: 'after',
            runValidators: true
        }
    );
};

// Cancelar un evento y liberar todas sus entradas reservadas
export const cancelEvent = async (id, organizerId, session) => {

    // Construir el filtro de cancelación
    const filter = {
        _id: id,
        status: { $in: ['draft', 'published'] }
    };

    // Restringir la cancelación al propietario cuando corresponda
    if (organizerId !== null) {
        filter.organizer = organizerId;
    }

    // Cancelar el evento dentro de la transacción
    return await Event.findOneAndUpdate(
        filter,
        {
            $set: {
                status: 'cancelled',
                reservedTickets: 0
            }
        },
        {
            returnDocument: 'after',
            runValidators: true,
            session
        }
    );
};

// Eliminar un evento
export const deleteEvent = async (id) => {
    return await Event.findByIdAndDelete(id);
};

// Reservar entradas si existe capacidad suficiente
export const reserveTickets = async (eventId, quantity, session) => {
    return await Event.findOneAndUpdate(
        {
            _id: eventId,
            status: 'published',
            $expr: {
                $lte: [
                    {
                        $add: [
                            { $ifNull: ['$reservedTickets', 0] },
                            quantity
                        ]
                    },
                    '$capacity'
                ]
            }
        },
        {
            $inc: { reservedTickets: quantity }
        },
        {
            returnDocument: 'after',
            runValidators: true,
            session
        }
    );
};

// Liberar entradas reservadas de un evento
export const releaseTickets = async (eventId, quantity, session) => {
    return await Event.findOneAndUpdate(
        {
            _id: eventId,
            reservedTickets: { $gte: quantity }
        },
        {
            $inc: { reservedTickets: -quantity }
        },
        {
            returnDocument: 'after',
            runValidators: true,
            session
        }
    );
};