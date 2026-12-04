import { useState } from 'react';
import { Link as RouterLink } from 'react-router';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import { useAuth } from '../hooks/useAuth.js';
import BookFormDialog from './BookFormDialog.jsx';

function PostBookButton() {
    const { isAuthenticated } = useAuth();
    const [open, setOpen] = useState(false);

    // Logged-out visitors are sent to the login page instead
    if (!isAuthenticated) {
        return (
            <Button variant="outlined" component={RouterLink} to="/login">
                Log in to post a book
            </Button>
        );
    }

    return (
        <>
            <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpen(true)}>
                Post a book
            </Button>
            {open && <BookFormDialog onClose={() => setOpen(false)} />}
        </>
    );
}

export default PostBookButton;