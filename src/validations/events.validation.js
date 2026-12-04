import { AppError } from '../utils/AppError.js';

// Verificar que un valor sea una cadena no vacía
const isNonEmptyString = (value) => {
    return typeof value === 'string' && value.trim().length > 0;
};

// Validar y normalizar los datos para crear un evento
export const validateCreateEventData = (eventData) => {
    const {
        title,
        description,
        date,
        location,
        capacity,
        category,
        status = 'draft'
    } = eventData ?? {};

    // Validar los campos de texto obligatorios
    if (
        !isNonEmptyString(title) ||
        !isNonEmptyString(description) ||
        !isNonEmptyString(location) ||
        !isNonEmptyString(category)
    ) {
        throw new AppError(
            'Faltan campos obligatorios del evento',
            400
        );
    }

    // Validar que se haya proporcionado una fecha
    if (!isNonEmptyString(date)) {
        throw new AppError(
            'La fecha del evento es obligatoria',
            400
        );
    }

    // Validar el formato de la fecha
    const eventDate = new Date(date);

    if (Number.isNaN(eventDate.getTime())) {
        throw new AppError(
            'La fecha del evento no es válida',
            400
        );
    }

    // Validar la capacidad del evento
    if (!Number.isInteger(capacity) || capacity < 1) {
        throw new AppError(
            'La capacidad debe ser un número entero mayor o igual a 1',
            400
        );
    }

    // Validar los estados permitidos durante la creación
    if (!['draft', 'published'].includes(status)) {
        throw new AppError(
            'El estado inicial del evento no es válido',
            400
        );
    }

    // Devolver únicamente los datos permitidos y normalizados
    return {
        title: title.trim(),
        description: description.trim(),
        date: eventDate,
        location: location.trim(),
        capacity,
        category: category.trim(),
        status
    };
};

// Validar y normalizar los datos para actualizar un evento
export const validateUpdateEventData = (eventData) => {

    // Validar que los datos recibidos sean un objeto
    if (!eventData || typeof eventData !== 'object' || Array.isArray(eventData)) {
        throw new AppError(
            'Los datos del evento no son válidos',
            400
        );
    }

    // Preparar los datos permitidos para la actualización
    const validatedData = {};

    // Definir los campos de texto que pueden modificarse
    const textFields = [
        'title',
        'description',
        'location',
        'category'
    ];

    // Validar y normalizar los campos de texto recibidos
    for (const field of textFields) {
        if (Object.hasOwn(eventData, field)) {
            if (!isNonEmptyString(eventData[field])) {
                throw new AppError(
                    'Los campos de texto no pueden estar vacíos',
                    400
                );
            }

            validatedData[field] = eventData[field].trim();
        }
    }

    // Validar la fecha si fue proporcionada
    if (Object.hasOwn(eventData, 'date')) {
        if (!isNonEmptyString(eventData.date)) {
            throw new AppError(
                'La fecha del evento no es válida',
                400
            );
        }

        const eventDate = new Date(eventData.date);

        if (Number.isNaN(eventDate.getTime())) {
            throw new AppError(
                'La fecha del evento no es válida',
                400
            );
        }

        validatedData.date = eventDate;
    }

    // Validar la capacidad si fue proporcionada
    if (Object.hasOwn(eventData, 'capacity')) {
        if (
            !Number.isInteger(eventData.capacity) ||
            eventData.capacity < 1
        ) {
            throw new AppError(
                'La capacidad debe ser un número entero mayor o igual a 1',
                400
            );
        }

        validatedData.capacity = eventData.capacity;
    }

    // Validar el estado si fue proporcionado
    if (Object.hasOwn(eventData, 'status')) {
        if (!['draft', 'published'].includes(eventData.status)) {
            throw new AppError(
                'El estado del evento no es válido para esta operación',
                400
            );
        }

        validatedData.status = eventData.status;
    }

    // Verificar que exista al menos un campo permitido
    if (Object.keys(validatedData).length === 0) {
        throw new AppError(
            'No se proporcionaron campos válidos para actualizar',
            400
        );
    }

    // Devolver únicamente los datos permitidos y normalizados
    return validatedData;
};