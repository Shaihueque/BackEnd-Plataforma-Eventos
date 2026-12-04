import * as eventsRepository from '../repositories/events.repository.js';
import * as inscriptionsRepository from '../repositories/inscriptions.repository.js';
import { validateCreateEventData, validateUpdateEventData } from '../validations/events.validation.js';
import { AppError } from '../utils/AppError.js';
import { executeTransaction } from '../utils/transaction.utils.js';
import mongoose from 'mongoose';

// Obtener todos los eventos
export const getAllEvents = async () => {
    return await eventsRepository.getAllEvents();
};

// Obtener únicamente los eventos publicados
export const getPublishedEvents = async () => {
    return await eventsRepository.getPublishedEvents();
};

// Obtener un evento por su ID
export const getEventById = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        return null;
    }

    return await eventsRepository.getEventById(id);
};

// Crear un evento asociado al usuario autenticado
export const createEvent = async (eventData, userId) => {

    // Validar y normalizar los datos recibidos
    const validatedData = validateCreateEventData(eventData);

    // Preparar los datos del nuevo evento
    const newEventData = {
        ...validatedData,
        organizer: userId,
        reservedTickets: 0
    };

    // Crear el evento en MongoDB
    return await eventsRepository.createEvent(newEventData);
};

// Actualizar un evento verificando los permisos y la propiedad
export const updateEvent = async (id, eventData, user) => {

    // Verificar que el usuario esté autenticado
    if (!user || !mongoose.isObjectIdOrHexString(user.id)) {
        throw new AppError('No autenticado', 401);
    }

    // Verificar que el usuario tenga un rol permitido
    if (!['organizer', 'admin'].includes(user.role)) {
        throw new AppError(
            'No tenés permisos para realizar esta acción',
            403
        );
    }

    // Validar el identificador del evento
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new AppError(
            'El identificador del evento no es válido',
            400
        );
    }

    // Buscar el evento en MongoDB
    const event = await eventsRepository.getEventById(id);

    // Verificar que el evento exista
    if (!event) {
        throw new AppError('El evento no existe', 404);
    }

    // Verificar la propiedad del evento
    if (
        user.role === 'organizer' &&
        event.organizer.toString() !== user.id.toString()
    ) {
        throw new AppError(
            'No tenés permisos para realizar esta acción',
            403
        );
    }

    // Impedir la modificación de eventos cancelados
    if (event.status === 'cancelled') {
        throw new AppError(
            'No se puede modificar un evento cancelado',
            409
        );
    }

    // Validar y normalizar los datos recibidos
    const validatedData = validateUpdateEventData(eventData);

    // Obtener la cantidad actual de entradas reservadas
    const reservedTickets = event.reservedTickets ?? 0;

    // Verificar que la nueva capacidad sea suficiente
    if (
        Object.hasOwn(validatedData, 'capacity') &&
        validatedData.capacity < reservedTickets
    ) {
        throw new AppError(
            'La capacidad no puede ser inferior a las entradas reservadas',
            409
        );
    }

    // Impedir que un evento con reservas vuelva a borrador
    if (
        validatedData.status === 'draft' &&
        reservedTickets > 0
    ) {
        throw new AppError(
            'No se puede pasar a borrador un evento con entradas reservadas',
            409
        );
    }

    // Determinar si corresponde restringir por propietario
    const organizerId = user.role === 'organizer'
        ? user.id
        : null;

    // Actualizar el evento aplicando las condiciones de seguridad
    const updatedEvent = await eventsRepository.updateEvent(
        id,
        validatedData,
        organizerId
    );

    // Controlar posibles cambios concurrentes en el evento
    if (!updatedEvent) {
        throw new AppError(
            'El evento cambió durante la operación. Volvé a intentarlo',
            409
        );
    }

    // Devolver el evento actualizado
    return updatedEvent;
};

// Cancelar un evento y todas sus inscripciones activas
export const cancelEvent = async (id, user) => {

    // Verificar que el usuario esté autenticado
    if (!user || !mongoose.isObjectIdOrHexString(user.id)) {
        throw new AppError('No autenticado', 401);
    }

    // Verificar que el usuario tenga un rol permitido
    if (!['organizer', 'admin'].includes(user.role)) {
        throw new AppError(
            'No tenés permisos para realizar esta acción',
            403
        );
    }

    // Validar el identificador del evento
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new AppError(
            'El identificador del evento no es válido',
            400
        );
    }

    // Ejecutar la cancelación dentro de una transacción
    return await executeTransaction(async (session) => {

        // Buscar el evento dentro de la transacción
        const event = await eventsRepository.getEventById(
            id,
            session
        );

        // Verificar que el evento exista
        if (!event) {
            throw new AppError('El evento no existe', 404);
        }

        // Verificar la propiedad del evento
        if (
            user.role === 'organizer' &&
            event.organizer.toString() !== user.id.toString()
        ) {
            throw new AppError(
                'No tenés permisos para realizar esta acción',
                403
            );
        }

        // Verificar que el evento no esté cancelado
        if (event.status === 'cancelled') {
            throw new AppError(
                'El evento ya se encuentra cancelado',
                409
            );
        }

        // Determinar si corresponde restringir por propietario
        const organizerId = user.role === 'organizer'
            ? user.id
            : null;

        // Cancelar el evento y liberar sus entradas reservadas
        const cancelledEvent = await eventsRepository.cancelEvent(
            id,
            organizerId,
            session
        );

        // Verificar que la cancelación se haya realizado
        if (!cancelledEvent) {
            throw new AppError(
                'No se pudo cancelar el evento. Volvé a intentarlo',
                409
            );
        }

        // Cancelar todas las inscripciones activas del evento
        const result = await inscriptionsRepository
            .cancelInscriptionsByEvent(id, session);

        // Devolver el evento y la cantidad de inscripciones canceladas
        return {
            event: cancelledEvent,
            cancelledInscriptions: result.modifiedCount
        };
    });
};

// Eliminar un evento
export const deleteEvent = async (id) => {
    if (!mongoose.isValidObjectId(id)) {
        return null;
    }

    return await eventsRepository.deleteEvent(id);
};