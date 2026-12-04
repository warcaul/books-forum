import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext.js';

// Custom hook so components can write: const { user, login } = useAuth();
export function useAuth() {
    return useContext(AuthContext);
}