import { Link as RouterLink, useNavigate } from 'react-router';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { useAuth } from '../hooks/useAuth.js';

function SiteHeader() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <AppBar position="sticky">
            <Toolbar>
                <MenuBookIcon sx={{ mr: 1 }} />
                <Typography
                    variant="h6"
                    component={RouterLink}
                    to="/"
                    sx={{ color: 'inherit', textDecoration: 'none' }}
                >
                    Books Forum
                </Typography>

                {/* Pushes the buttons to the right */}
                <Box sx={{ flexGrow: 1 }} />

                <Button color="inherit" component={RouterLink} to="/">
                    Books
                </Button>

                {isAuthenticated ? (
                    <>
                        <Button color="inherit" component={RouterLink} to="/my-books">
                            My books
                        </Button>
                        <Typography sx={{ mx: 2 }}>
                            Hi, {user.username}
                        </Typography>
                        <Button variant="outlined" color="inherit" onClick={handleLogout}>
                            Log out
                        </Button>
                    </>
                ) : (
                    <>
                        <Button color="inherit" component={RouterLink} to="/login">
                            Log in
                        </Button>
                        <Button
                            variant="contained"
                            color="secondary"
                            component={RouterLink}
                            to="/signup"
                            sx={{ ml: 1 }}
                        >
                            Sign up
                        </Button>
                    </>
                )}
            </Toolbar>
        </AppBar>
    );
}

export default SiteHeader;