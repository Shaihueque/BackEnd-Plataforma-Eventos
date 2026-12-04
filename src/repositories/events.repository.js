import * as eventsDAO from '../dao/events.dao.js';

// Obtener todos los eventos
export const getAllEvents = async () => {
    return await eventsDAO.getAllEvents();
};

// Obtener únicamente los eventos publicados
export const getPublishedEvents = async () => {
    return await eventsDAO.getPublishedEvents();
};

// Obtener un evento por su ID
export const getEventById = async (id, session = null) => {
    return await eventsDAO.getEventById(id, session);
};

// Crear un evento
export const createEvent = async (eventData) => {
    return await eventsDAO.createEvent(eventData);
};

// Actualizar un evento aplicando el control de propiedad
export const updateEvent = async (id, eventData, organizerId = null) => {
    return await eventsDAO.updateEvent(
        id,
        eventData,
        organizerId
    );
};

// Cancelar un evento dentro de una transacción
export const cancelEvent = async (id, organizerId, session) => {
    return await eventsDAO.cancelEvent(
        id,
        organizerId,
        session
    );
};

// Eliminar un evento
export const deleteEvent = async (id) => {
    return await eventsDAO.deleteEvent(id);
};

// Reservar entradas de un evento
export const reserveTickets = async (eventId, quantity, session) => {
    return await eventsDAO.reserveTickets(eventId, quantity, session);
};

// Liberar entradas reservadas de un evento
export const releaseTickets = async (eventId, quantity, session) => {
    return await eventsDAO.releaseTickets(
        eventId,
        quantity,
        session
    );
};