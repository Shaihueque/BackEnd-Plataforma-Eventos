import { Router } from 'express';

import {getInscriptions, getInscriptionById, createInscription, cancelInscription} from '../controllers/inscriptions.controller.js';

import { passportAuthenticate } from '../middlewares/passport.middleware.js';
import { authorizeRoles } from '../middlewares/authorization.middleware.js';

const router = Router();

// Consultar inscripciones según el usuario autenticado
router.get('/', passportAuthenticate('current'), authorizeRoles('user', 'organizer', 'admin'), getInscriptions);

// Consultar una inscripción por ID
router.get('/:id', passportAuthenticate('current'), authorizeRoles('user', 'organizer', 'admin'), getInscriptionById);

// Crear o reactivar una inscripción
router.post('/', passportAuthenticate('current'), authorizeRoles('user', 'organizer', 'admin'), createInscription);

// Cancelar una inscripción
router.patch('/:id/cancel', passportAuthenticate('current'), authorizeRoles('user', 'organizer', 'admin'), cancelInscription);

export default router;