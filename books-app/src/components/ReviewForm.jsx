import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import { createReview, updateReview } from '../api/booksApi.js';

// Write a new review (no review prop) or edit an existing one (review prop given).
// onDone is called after saving or cancelling an edit.
function ReviewForm({ bookId, review, onDone }) {
    const isEdit = Boolean(review);
    const queryClient = useQueryClient();
    const [rating, setRating] = useState(review?.rating ?? 0);
    const [text, setText] = useState(review?.text ?? '');

    const mutation = useMutation({
        mutationFn: (data) =>
            isEdit ? updateReview(bookId, review._id, data) : createReview(bookId, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reviews', bookId] });
            if (!isEdit) {
                setRating(0);
                setText('');
            }
            onDone?.();
        }
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        // rating 0 = no stars picked: send nothing so the API answers "Rating is required"
        mutation.mutate({ rating: rating || undefined, text });
    };

    return (
        <Stack component="form" spacing={2} onSubmit={handleSubmit}>
            {mutation.isError && <Alert severity="error">{mutation.error.message}</Alert>}

            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                <Typography component="legend">Your rating:</Typography>
                <Rating
                    name={`rating-${review?._id ?? 'new'}`}
                    value={rating}
                    onChange={(event, newValue) => setRating(newValue ?? 0)}
                />
            </Stack>

            <TextField
                label={isEdit ? 'Edit your review' : 'What did you think?'}
                value={text}
                onChange={(event) => setText(event.target.value)}
                multiline
                minRows={3}
                required
            />

            <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                {isEdit && (
                    <Button onClick={onDone} disabled={mutation.isPending}>
                        Cancel
                    </Button>
                )}
                <Button type="submit" variant="contained" disabled={mutation.isPending}>
                    {mutation.isPending ? 'Saving…' : isEdit ? 'Save review' : 'Post review'}
                </Button>
            </Stack>
        </Stack>
    );
}

export default ReviewForm;