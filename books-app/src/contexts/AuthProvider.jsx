import { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext.js';
import { login as apiLogin, signup as apiSignup, getCurrentUser } from '../api/booksApi.js';

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    // true until we know whether a saved token is still valid
    const [checking, setChecking] = useState(() => Boolean(localStorage.getItem('token')));

    // On first load: if a token was saved, ask the API who it belongs to.
    // This also catches expired tokens (the API answers 401).
    useEffect(() => {
        if (!localStorage.getItem('token')) return;
        getCurrentUser()
            .then((me) => setUser({ id: me._id, username: me.username }))
            .catch(() => localStorage.removeItem('token'))
            .finally(() => setChecking(false));
    }, []);

    const login = async (username, password) => {
        const result = await apiLogin(username, password); // throws on failure
        localStorage.setItem('token', result.token);
        const me = await getCurrentUser();
        setUser({ id: me._id, username: me.username });
    };

    const signup = async (username, password) => {
        await apiSignup(username, password); // throws on failure
        await login(username, password);     // log straight in after signing up
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    const value = {
        user,
        isAuthenticated: Boolean(user),
        checking,
        login,
        signup,
        logout
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}