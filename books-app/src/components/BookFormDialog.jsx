import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import { createBook, updateBook } from '../api/booksApi.js';
import { GENRES } from '../constants/genres.js';

// One dialog for both "post a new book" (no book prop) and "edit" (book prop given).
function BookFormDialog({ book, onClose }) {
    const isEdit = Boolean(book);
    const queryClient = useQueryClient();

    // Start with the book's current values when editing, or empty fields when creating
    const [form, setForm] = useState({
        title: book?.title ?? '',
        author: book?.author ?? '',
        genre: book?.genre ?? '',
        publishedYear: book?.publishedYear ?? '',
        coverUrl: book?.coverUrl ?? '',
        description: book?.description ?? ''
    });

    const mutation = useMutation({
        mutationFn: (data) => (isEdit ? updateBook(book._id, data) : createBook(data)),
        onSuccess: () => {
            // Refresh every query whose key starts with 'books' (home + my books)
            queryClient.invalidateQueries({ queryKey: ['books'] });
            onClose();
        }
    });

    // One change handler for every field, using the input's "name"
    const handleChange = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        mutation.mutate({
            ...form,
            // empty year box -> null (no year), otherwise a number
            publishedYear: form.publishedYear === '' ? null : Number(form.publishedYear)
        });
    };

    return (
        <Dialog open onClose={onClose} fullWidth maxWidth="sm">
            <form onSubmit={handleSubmit}>
                <DialogTitle>{isEdit ? 'Edit book' : 'Post a book'}</DialogTitle>

                <DialogContent>
                    <Stack spacing={2} sx={{ pt: 1 }}>
                        {mutation.isError && (
                            <Alert severity="error">{mutation.error.message}</Alert>
                        )}

                        <TextField
                            label="Title"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            required
                            autoFocus
                        />
                        <TextField
                            label="Author"
                            name="author"
                            value={form.author}
                            onChange={handleChange}
                            required
                        />
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                            <TextField
                                select
                                label="Genre"
                                name="genre"
                                value={form.genre}
                                onChange={handleChange}
                                required
                                fullWidth
                            >
                                {GENRES.map((genre) => (
                                    <MenuItem key={genre} value={genre}>{genre}</MenuItem>
                                ))}
                            </TextField>
                            <TextField
                                label="Published year"
                                name="publishedYear"
                                type="number"
                                value={form.publishedYear}
                                onChange={handleChange}
                                fullWidth
                            />
                        </Stack>
                        <TextField
                            label="Cover image URL"
                            name="coverUrl"
                            value={form.coverUrl}
                            onChange={handleChange}
                            placeholder="https://..."
                        />
                        <TextField
                            label="What would you like to discuss?"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            multiline
                            minRows={3}
                        />
                    </Stack>
                </DialogContent>

                <DialogActions sx={{ px: 3, pb: 2 }}>
                    <Button onClick={onClose} disabled={mutation.isPending}>
                        Cancel
                    </Button>
                    <Button type="submit" variant="contained" disabled={mutation.isPending}>
                        {mutation.isPending ? 'Saving…' : isEdit ? 'Save changes' : 'Post book'}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}

export default BookFormDialog;