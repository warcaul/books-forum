import { useMutation, useQueryClient } from '@tanstack/react-query';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import { deleteBook } from '../api/booksApi.js';

// onDeleted (optional) runs after a successful delete, e.g. to leave the book's page
function DeleteBookDialog({ book, onClose, onDeleted }) {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: () => deleteBook(book._id),
        onSuccess: () => {
            // Forget the deleted book's own cache entry, then refresh the lists
            queryClient.removeQueries({ queryKey: ['books', 'detail', book._id] });
            queryClient.invalidateQueries({ queryKey: ['books'] });
            onClose();
            onDeleted?.();
        }
    });

    return (
        <Dialog open onClose={onClose}>
            <DialogTitle>Delete “{book.title}”?</DialogTitle>
            <DialogContent>
                {mutation.isError && (
                    <Alert severity="error" sx={{ mb: 2 }}>{mutation.error.message}</Alert>
                )}
                <DialogContentText>
                    This will permanently remove the book from the forum.
                </DialogContentText>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button onClick={onClose} disabled={mutation.isPending}>
                    Cancel
                </Button>
                <Button
                    color="error"
                    variant="contained"
                    onClick={() => mutation.mutate()}
                    disabled={mutation.isPending}
                >
                    {mutation.isPending ? 'Deleting…' : 'Delete'}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default DeleteBookDialog;