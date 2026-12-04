import { useState } from 'react';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useAuth } from '../hooks/useAuth.js';
import BookFormDialog from './BookFormDialog.jsx';
import DeleteBookDialog from './DeleteBookDialog.jsx';

// Edit + Delete buttons and their dialogs.
// Renders nothing unless the logged-in user posted this book (the API checks this too).
function BookOwnerActions({ book, onDeleted, sx }) {
    const { user } = useAuth();
    const [editing, setEditing] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const isOwner = Boolean(user) && book.postedBy?._id === user.id;
    if (!isOwner) return null;

    return (
        <>
            <Stack direction="row" spacing={1} sx={sx}>
                <Button size="small" startIcon={<EditIcon />} onClick={() => setEditing(true)}>
                    Edit
                </Button>
                <Button
                    size="small"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={() => setDeleting(true)}
                >
                    Delete
                </Button>
            </Stack>

            {editing && <BookFormDialog book={book} onClose={() => setEditing(false)} />}
            {deleting && (
                <DeleteBookDialog
                    book={book}
                    onClose={() => setDeleting(false)}
                    onDeleted={onDeleted}
                />
            )}
        </>
    );
}

export default BookOwnerActions;