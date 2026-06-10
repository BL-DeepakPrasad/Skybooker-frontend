import axios from 'axios';

const AUTH_URL = 'http://localhost:8081/api/auth';

export const loginUser = async ({email, password}) => {
    try {
        const response = await axios.post(`${AUTH_URL}/login`, { email, password });
        return response.data; // should contain { token: "..." }
    } catch (error) {
        throw new Error('Login failed. Please check your credentials.', { cause: error });
    }
};

export const registerUser = async (userData) => {
    try {
        const response = await axios.post(`${AUTH_URL}/register`, userData);
        return response.data;
    } catch (error) {
        throw new Error('Registration failed.', { cause: error });
    }
};

// URL for Google OAuth2
export const getGoogleAuthUrl = () => {
    return `http://localhost:8081/oauth2/authorization/google`;
};
