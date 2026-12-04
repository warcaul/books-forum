import { Link as RouterLink } from 'react-router';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import MenuBookIcon from '@mui/icons-material/MenuBook';

function SiteHeader() {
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
            </Toolbar>
        </AppBar>
    );
}

export default SiteHeader;