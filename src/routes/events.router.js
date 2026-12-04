import { Router } from 'express';
import {getEvents, createEvent, updateEvent, cancelEvent} from '../controllers/events.controller.js';
import { passportAuthenticate } from '../middlewares/passport.middleware.js';
import { authorizeRoles } from '../middlewares/authorization.middleware.js';

const router = Router();

// Obtener únicamente los eventos publicados
router.get('/', getEvents);

// Crear un evento: únicamente organizadores y administradores
router.post('/', passportAuthenticate('current'), authorizeRoles('organizer', 'admin'), createEvent);

// Actualizar un evento: organizadores propietarios y administradores
router.put('/:id', passportAuthenticate('current'), authorizeRoles('organizer', 'admin'), updateEvent);

// Cancelar un evento: organizadores propietarios y administradores
router.patch('/:id/cancel', passportAuthenticate('current'), authorizeRoles('organizer', 'admin'), cancelEvent);

export default router;