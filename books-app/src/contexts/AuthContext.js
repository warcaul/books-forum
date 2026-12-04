import { createContext } from 'react';

// The context object on its own: AuthProvider.jsx fills it, useAuth.js reads it
export const AuthContext = createContext(null);