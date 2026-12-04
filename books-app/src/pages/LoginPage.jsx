import { useState } from 'react';
import { Link as RouterLink, Navigate, useLocation, useNavigate } from 'react-router';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Link from '@mui/material/Link';
import { useAuth } from '../hooks/useAuth.js';

function LoginPage() {
    const { login, isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from || '/';

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    // Already logged in? No need to see this page.
    if (isAuthenticated && !submitting) {
        return <Navigate to={from} replace />;
    }

    const handleSubmit = async (event) => {
        event.preventDefault(); // stop the browser reloading the page
        setError('');
        setSubmitting(true);
        try {
            await login(username, password);
            navigate(from, { replace: true });
        } catch (err) {
            setError(err.message);
            setSubmitting(false);
        }
    };

    return (
        <Paper sx={{ maxWidth: 400, mx: 'auto', p: 4 }}>
            <Stack component="form" spacing={2} onSubmit={handleSubmit}>
                <Typography variant="h4" component="h1">
                    Log in
                </Typography>

                {error && <Alert severity="error">{error}</Alert>}

                <TextField
                    label="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                    required
                    autoFocus
                />
                <TextField
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                />
                <Button type="submit" variant="contained" size="large" disabled={submitting}>
                    {submitting ? 'Logging in…' : 'Log in'}
                </Button>

                <Typography variant="body2" sx={{ textAlign: 'center' }}>
                    No account yet?{' '}
                    <Link component={RouterLink} to="/signup">Sign up</Link>
                </Typography>
            </Stack>
        </Paper>
    );
}

export default LoginPage;