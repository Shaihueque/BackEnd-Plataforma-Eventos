import * as inscriptionsService from '../services/inscriptions.service.js';
import { AppError } from '../utils/AppError.js';

// Obtener las inscripciones según el usuario autenticado
export const getInscriptions = async (req, res) => {
    const user = req.user;

    const inscriptions = await inscriptionsService.getAllInscriptions(user);

    return res.status(200).json({
        status: 'success',
        message: 'Inscripciones obtenidas correctamente',
        payload: inscriptions
    });
};

// Obtener una inscripción por ID
export const getInscriptionById = async (req, res) => {
    const { id } = req.params;
    const user = req.user;

    const inscription = await inscriptionsService.getInscriptionById(id, user);

    // Verificar que la inscripción exista
    if (!inscription) {
        throw new AppError(
            'La inscripción no existe o su identificador no es válido',
            404
        );
    }

    return res.status(200).json({
        status: 'success',
        message: 'Inscripción obtenida correctamente',
        payload: inscription
    });
};

// Crear o reactivar una inscripción
export const createInscription = async (req, res) => {
    const user = req.user;

    const inscription = await inscriptionsService.createInscription(
        req.body,
        user
    );

    return res.status(201).json({
        status: 'success',
        message: 'Inscripción creada o reactivada correctamente',
        payload: inscription
    });
};

// Cancelar una inscripción
export const cancelInscription = async (req, res) => {
    const { id } = req.params;
    const user = req.user;

    const inscription = await inscriptionsService.cancelInscription(id, user);

    return res.status(200).json({
        status: 'success',
        message: 'Inscripción cancelada correctamente',
        payload: inscription
    });
};