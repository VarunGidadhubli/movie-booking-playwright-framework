export const API_END_POINTS = {

    AUTH: {
        LOGIN: '/api/auth/login',
        REGISTER: '/api/auth/register',
    },

    ROLES: {
        BASE: '/api/roles',
        BY_ID: (id: number) => `${API_END_POINTS.ROLES.BASE}/${id}`,
    },

    USERS: {
        BASE: '/api/users',
        BY_ID: (id: number) => `${API_END_POINTS.USERS.BASE}/${id}`,
    },

    MOVIES: {
        BASE: '/api/movies',
        BY_ID: (id: number) => `${API_END_POINTS.MOVIES.BASE}/${id}`,
    },

    THEATRES: {
        BASE: '/api/theatres',
        BY_ID: (id: number) => `${API_END_POINTS.THEATRES.BASE}/${id}`,
    },

    BOOKINGS: {
        BASE: '/api/bookings',
        BY_ID: (id: number) => `${API_END_POINTS.BOOKINGS.BASE}/${id}`,
    },

    CREATEUSER: {
        BASE: '/api/user',
    },
};