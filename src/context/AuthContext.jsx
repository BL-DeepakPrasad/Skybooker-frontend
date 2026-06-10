import { createContext, useState, useEffect } from 'react';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

// Helper to decode JWT without a library
function parseJwt(t) {
    try {
        return JSON.parse(atob(t.split('.')[1]));
    } catch {
        return null;
    }
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || null);

    useEffect(() => {
        if (token) {
            localStorage.setItem('token', token);
            const decoded = parseJwt(token);
            if (decoded) {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setUser({ email: decoded.sub }); // assuming sub is email/username
            }
        } else {
            localStorage.removeItem('token');
            // eslint-disable-next-line react-hooks/exhaustive-deps
            setUser(null);
        }
    }, [token]);

    const login = (newToken, userData) => {
        setToken(newToken);
        if (userData) setUser(userData);
    };

    const logout = () => {
        setToken(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!token }}>
            {children}
        </AuthContext.Provider>
    );
};
