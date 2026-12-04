import { AppError } from '../utils/AppError.js';

// Autorizar el acceso según los roles permitidos
export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {

        // Verificar que exista un usuario autenticado
        if (!req.user) {
            return next(
                new AppError('No autenticado', 401)
            );
        }

        // Verificar que el usuario tenga un rol permitido
        if (!allowedRoles.includes(req.user.role)) {
            return next(
                new AppError(
                    'No tenés permisos para realizar esta acción',
                    403
                )
            );
        }

        // Continuar si el usuario tiene los permisos necesarios
        return next();
    };
};