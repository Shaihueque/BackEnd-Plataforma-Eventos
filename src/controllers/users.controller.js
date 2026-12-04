import * as usersService from '../services/users.service.js';

// Obtener todos los usuarios
export const getUsers = async (req, res) => {

    // Obtener los usuarios mediante la capa de servicios
    const users = await usersService.getAllUsers();

    // Devolver la respuesta de consulta exitosa
    return res.status(200).json({
        status: 'success',
        message: 'Usuarios obtenidos correctamente',
        payload: users
    });
};