import { useState } from 'react';
import { Link as RouterLink, Navigate, useNavigate } from 'react-router';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Link from '@mui/material/Link';
import { useAuth } from '../hooks/useAuth.js';

function SignupPage() {
    const { signup, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [passwordAgain, setPasswordAgain] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    if (isAuthenticated && !submitting) {
        return <Navigate to="/" replace />;
    }

    const passwordsMatch = passwordAgain === '' || password === passwordAgain;

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');
        if (password !== passwordAgain) {
            setError('Passwords do not match.');
            return;
        }
        setSubmitting(true);
        try {
            await signup(username, password);
            navigate('/', { replace: true });
        } catch (err) {
            // e.g. "Username is already taken." or the password rules
            setError(err.message);
            setSubmitting(false);
        }
    };

    return (
        <Paper sx={{ maxWidth: 400, mx: 'auto', p: 4 }}>
            <Stack component="form" spacing={2} onSubmit={handleSubmit}>
                <Typography variant="h4" component="h1">
                    Sign up
                </Typography>

                {error && <Alert severity="error">{error}</Alert>}

                <TextField
                    label="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    helperText="3–30 characters: letters, numbers and underscores"
                    autoComplete="username"
                    required
                    autoFocus
                />
                <TextField
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    helperText="At least 8 characters, with upper and lower case, a number and one of @$!%*?&"
                    autoComplete="new-password"
                    required
                />
                <TextField
                    label="Confirm password"
                    type="password"
                    value={passwordAgain}
                    onChange={(e) => setPasswordAgain(e.target.value)}
                    error={!passwordsMatch}
                    helperText={passwordsMatch ? ' ' : 'Passwords do not match'}
                    autoComplete="new-password"
                    required
                />
                <Button type="submit" variant="contained" size="large" disabled={submitting}>
                    {submitting ? 'Creating account…' : 'Sign up'}
                </Button>

                <Typography variant="body2" sx={{ textAlign: 'center' }}>
                    Already have an account?{' '}
                    <Link component={RouterLink} to="/login">Log in</Link>
                </Typography>
            </Stack>
        </Paper>
    );
}

export default SignupPage;