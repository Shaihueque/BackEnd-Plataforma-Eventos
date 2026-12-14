import mongoose from 'mongoose';

import { AppError } from '../utils/AppError.js';
import { executeTransaction } from '../utils/transaction.utils.js';

import {validateCreateInscriptionData, validateInscriptionId, isValidInscriptionId} from '../validations/inscriptions.validation.js';

import * as inscriptionsRepository from '../repositories/inscriptions.repository.js';
import * as eventsRepository from '../repositories/events.repository.js';
import * as usersRepository from '../repositories/users.repository.js';

// Obtener las inscripciones según el usuario autenticado
export const getAllInscriptions = async (authenticatedUser) => {

    // Verificar que exista un usuario autenticado válido
    if (!authenticatedUser || !mongoose.isObjectIdOrHexString(authenticatedUser.id)) {
        throw new AppError('No autenticado', 401);
    }

    // Verificar que el rol esté autorizado
    if (!['user', 'organizer', 'admin'].includes(authenticatedUser.role)) {
        throw new AppError(
            'No tenés permisos para realizar esta acción',
            403
        );
    }

    // Los administradores pueden consultar todas las inscripciones
    if (authenticatedUser.role === 'admin') {
        return await inscriptionsRepository.getAllInscriptions();
    }

    // Los demás usuarios solo pueden consultar sus propias inscripciones
    return await inscriptionsRepository.getAllInscriptions({
        user: authenticatedUser.id
    });
};

// Obtener una inscripción por su ID según el usuario autenticado
export const getInscriptionById = async (id, authenticatedUser) => {

    // Verificar que exista un usuario autenticado válido
    if (!authenticatedUser || !mongoose.isObjectIdOrHexString(authenticatedUser.id)) {
        throw new AppError('No autenticado', 401);
    }

    // Verificar que el rol esté autorizado
    if (!['user', 'organizer', 'admin'].includes(authenticatedUser.role)) {
        throw new AppError(
            'No tenés permisos para realizar esta acción',
            403
        );
    }

    // Comprobar que el identificador sea válido
    if (!isValidInscriptionId(id)) {
        return null;
    }

    // Buscar la inscripción
    const inscription =
        await inscriptionsRepository.getInscriptionById(id);

    // Verificar que la inscripción exista
    if (!inscription) {
        return null;
    }

    // Verificar la propiedad de la inscripción
    if (authenticatedUser.role !== 'admin' && inscription.user.toString() !== authenticatedUser.id) {
        throw new AppError(
            'No tenés permisos para realizar esta acción',
            403
        );
    }

    return inscription;
};

// Crear o reactivar una inscripción
export const createInscription = async (inscriptionData, authenticatedUser) => {

    // Verificar que exista un usuario autenticado válido
    if (!authenticatedUser || !mongoose.isObjectIdOrHexString(authenticatedUser.id)) {
        throw new AppError('No autenticado', 401);
    }

    // Verificar que el rol esté autorizado
    if (!['user', 'organizer', 'admin'].includes(authenticatedUser.role)) {
        throw new AppError(
            'No tenés permisos para realizar esta acción',
            403
        );
    }

    // Impedir inscripciones a nombre de otros usuarios
    if (Object.hasOwn(inscriptionData ?? {}, 'user') && inscriptionData.user !== authenticatedUser.id) {
        throw new AppError(
            'No tenés permisos para realizar esta acción',
            403
        );
    }

    // Validar los datos utilizando el identificador autenticado
    const { user, event, quantity } =
        validateCreateInscriptionData({
            ...inscriptionData,
            user: authenticatedUser.id
        });

    // Verificar que el usuario exista
    const existingUser = await usersRepository.getUserById(user);

    if (!existingUser) {
        throw new AppError(
            'El usuario no existe',
            404
        );
    }

    // Verificar que el evento exista
    const existingEvent = await eventsRepository.getEventById(event);

    if (!existingEvent) {
        throw new AppError(
            'El evento no existe',
            404
        );
    }

    // Verificar que el evento esté publicado
    if (existingEvent.status !== 'published') {
        throw new AppError(
            'El evento no está disponible para inscripciones',
            409
        );
    }

    try {
        // Ejecutar las operaciones dentro de una transacción
        return await executeTransaction(async (session) => {

            // Buscar si el usuario ya tiene una inscripción
            const existingInscription =
                await inscriptionsRepository.getInscriptionByUserAndEvent(
                    user,
                    event,
                    session
                );

            // Evitar inscripciones duplicadas
            if (
                existingInscription &&
                existingInscription.status !== 'cancelled'
            ) {
                throw new AppError(
                    'El usuario ya tiene una inscripción activa para este evento',
                    409
                );
            }

            // Reservar entradas de forma atómica
            const updatedEvent = await eventsRepository.reserveTickets(
                event,
                quantity,
                session
            );

            if (!updatedEvent) {
                throw new AppError(
                    'No hay suficientes entradas disponibles para este evento',
                    409
                );
            }

            // Reactivar una inscripción cancelada
            if (existingInscription) {
                const reactivatedInscription =
                    await inscriptionsRepository.updateInscription(
                        existingInscription._id,
                        {
                            quantity,
                            status: 'pending'
                        },
                        session
                    );

                if (!reactivatedInscription) {
                    throw new Error(
                        'No se pudo reactivar la inscripción'
                    );
                }

                return reactivatedInscription;
            }

            // Crear una nueva inscripción
            return await inscriptionsRepository.createInscription(
                {
                    user,
                    event,
                    quantity,
                    status: 'pending'
                },
                session
            );
        });

    } catch (error) {
        // Controlar inscripciones duplicadas en MongoDB
        if (error.code === 11000) {
            throw new AppError(
                'El usuario ya tiene una inscripción para este evento',
                409
            );
        }

        // Propagar el error original al middleware global
        throw error;
    }
};

// Cancelar una inscripción y liberar sus entradas
export const cancelInscription = async (id, authenticatedUser) => {

    // Verificar que exista un usuario autenticado válido
    if (!authenticatedUser || !mongoose.isObjectIdOrHexString(authenticatedUser.id)) {
        throw new AppError('No autenticado', 401);
    }

    // Verificar que el rol esté autorizado
    if (!['user', 'organizer', 'admin'].includes(authenticatedUser.role)) {
        throw new AppError(
            'No tenés permisos para realizar esta acción',
            403
        );
    }

    // Validar el identificador
    validateInscriptionId(id);

    // Ejecutar las operaciones dentro de una transacción
    return await executeTransaction(async (session) => {

        // Buscar la inscripción
        const inscription =
            await inscriptionsRepository.getInscriptionById(
                id,
                session
            );

        if (!inscription) {
            throw new AppError(
                'La inscripción no existe',
                404
            );
        }

        // Verificar la propiedad de la inscripción
        if (authenticatedUser.role !== 'admin' && inscription.user.toString() !== authenticatedUser.id) {
            throw new AppError(
                'No tenés permisos para realizar esta acción',
                403
            );
        }

        // Evitar cancelar una inscripción dos veces
        if (inscription.status === 'cancelled') {
            throw new AppError(
                'La inscripción ya se encuentra cancelada',
                409
            );
        }

        // Cambiar el estado a cancelled
        const cancelledInscription =
            await inscriptionsRepository.cancelInscription(
                id,
                session
            );

        if (!cancelledInscription) {
            throw new Error(
                'No se pudo cancelar la inscripción'
            );
        }

        // Liberar las entradas reservadas
        const updatedEvent = await eventsRepository.releaseTickets(
            inscription.event,
            inscription.quantity,
            session
        );

        if (!updatedEvent) {
            throw new Error(
                'No se pudieron liberar las entradas reservadas'
            );
        }

        // Devolver la inscripción cancelada
        return cancelledInscription;
    });
};