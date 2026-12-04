import { useState } from 'react';
import { Link as RouterLink, NavLink, useNavigate } from 'react-router';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import MenuIcon from '@mui/icons-material/Menu';
import { useAuth } from '../hooks/useAuth.js';

function SiteHeader() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    // The element the mobile menu is attached to (null = menu closed)
    const [menuAnchor, setMenuAnchor] = useState(null);

    // Links shown to everyone / only when logged in
    const links = [
        { label: 'Books', to: '/' },
        ...(isAuthenticated
            ? [
                { label: 'My books', to: '/my-books' },
                { label: 'Reading list', to: '/reading-list' }
            ]
            : [])];

    const closeMenu = () => setMenuAnchor(null);

    const handleLogout = () => {
        closeMenu();
        logout();
        navigate('/');
    };

    // Underline the link for the page we're on
    const activeStyle = ({ isActive }) => ({
        textDecoration: isActive ? 'underline' : 'none',
        textUnderlineOffset: 6
    });

    return (
        <AppBar position="sticky">
            <Toolbar>
                <MenuBookIcon sx={{ mr: 1 }} />
                <Typography
                    variant="h6"
                    component={RouterLink}
                    to="/"
                    sx={{ color: 'inherit', textDecoration: 'none', whiteSpace: 'nowrap' }}
                >
                    Books Forum
                </Typography>

                {/* Pushes everything after it to the right */}
                <Box sx={{ flexGrow: 1 }} />

                {/* ---------- Desktop: buttons (hidden on small screens) ---------- */}
                <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
                    {links.map((link) => (
                        <Button
                            key={link.to}
                            color="inherit"
                            component={NavLink}
                            to={link.to}
                            end
                            style={activeStyle}
                        >
                            {link.label}
                        </Button>
                    ))}

                    {isAuthenticated ? (
                        <>
                            <Typography sx={{ mx: 2 }}>Hi, {user.username}</Typography>
                            <Button variant="outlined" color="inherit" onClick={handleLogout}>
                                Log out
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button color="inherit" component={NavLink} to="/login" style={activeStyle}>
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
                </Box>

                {/* ---------- Mobile: menu icon (hidden on large screens) ---------- */}
                <IconButton
                    color="inherit"
                    aria-label="Open menu"
                    onClick={(event) => setMenuAnchor(event.currentTarget)}
                    sx={{ display: { xs: 'inline-flex', md: 'none' } }}
                >
                    <MenuIcon />
                </IconButton>
                <Menu
                    anchorEl={menuAnchor}
                    open={Boolean(menuAnchor)}
                    onClose={closeMenu}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                >
                    {isAuthenticated && (
                        <MenuItem disabled>Signed in as {user.username}</MenuItem>
                    )}
                    {links.map((link) => (
                        <MenuItem key={link.to} component={RouterLink} to={link.to} onClick={closeMenu}>
                            {link.label}
                        </MenuItem>
                    ))}
                    <Divider />
                    {isAuthenticated ? (
                        <MenuItem onClick={handleLogout}>Log out</MenuItem>
                    ) : [
                        <MenuItem key="login" component={RouterLink} to="/login" onClick={closeMenu}>
                            Log in
                        </MenuItem>,
                        <MenuItem key="signup" component={RouterLink} to="/signup" onClick={closeMenu}>
                            Sign up
                        </MenuItem>
                    ]}
                </Menu>
            </Toolbar>
        </AppBar>
    );
}

export default SiteHeader;