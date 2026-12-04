import { Navigate, Outlet, useLocation } from 'react-router';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { useAuth } from '../hooks/useAuth.js';

function ProtectedRoute() {
    const { isAuthenticated, checking } = useAuth();
    const location = useLocation();

    // Still checking a saved token - don't redirect yet
    if (checking) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (!isAuthenticated) {
        // Remember where the user wanted to go, so login can send them back
        return <Navigate to="/login" replace state={{ from: location.pathname }} />;
    }

    return <Outlet />;
}

export default ProtectedRoute;