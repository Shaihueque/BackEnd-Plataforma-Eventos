import { Router } from 'express';
import { getUsers } from '../controllers/users.controller.js';
import { passportAuthenticate } from '../middlewares/passport.middleware.js';
import { authorizeRoles } from '../middlewares/authorization.middleware.js';

const router = Router();

// Obtener todos los usuarios: únicamente administradores
router.get('/', passportAuthenticate('current'), authorizeRoles('admin'), getUsers);

export default router;