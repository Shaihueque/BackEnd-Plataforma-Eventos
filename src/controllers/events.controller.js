import * as eventsService from '../services/events.service.js';

// Obtener únicamente los eventos publicados
export const getEvents = async (req, res) => {
    const events = await eventsService.getPublishedEvents();

    return res.status(200).json({
        status: 'success',
        message: 'Eventos obtenidos correctamente',
        payload: events
    });
};

// Crear un evento asociado al usuario autenticado
export const createEvent = async (req, res) => {

    // Obtener el identificador del usuario autenticado
    const userId = req.user.id;

    // Crear el evento mediante la capa de servicios
    const newEvent = await eventsService.createEvent(
        req.body,
        userId
    );

    // Devolver la respuesta de creación exitosa
    return res.status(201).json({
        status: 'success',
        message: 'Evento creado correctamente',
        payload: newEvent
    });
};

// Actualizar un evento verificando los permisos del usuario
export const updateEvent = async (req, res) => {

    // Obtener el identificador del evento
    const { id } = req.params;

    // Obtener el usuario autenticado
    const user = req.user;

    // Actualizar el evento mediante la capa de servicios
    const updatedEvent = await eventsService.updateEvent(
        id,
        req.body,
        user
    );

    // Devolver la respuesta de actualización exitosa
    return res.status(200).json({
        status: 'success',
        message: 'Evento actualizado correctamente',
        payload: updatedEvent
    });
};

// Cancelar un evento y todas sus inscripciones activas
export const cancelEvent = async (req, res) => {

    // Obtener el identificador del evento
    const { id } = req.params;

    // Obtener el usuario autenticado
    const user = req.user;

    // Cancelar el evento mediante la capa de servicios
    const result = await eventsService.cancelEvent(id, user);

    // Devolver la respuesta de cancelación exitosa
    return res.status(200).json({
        status: 'success',
        message: 'Evento cancelado correctamente',
        payload: result
    });
};