import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import { useAuth } from '../hooks/useAuth.js';
import { deleteReview } from '../api/booksApi.js';
import ReviewForm from './ReviewForm.jsx';

function ReviewItem({ bookId, review }) {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const [editing, setEditing] = useState(false);
    const [confirmingDelete, setConfirmingDelete] = useState(false);

    const isAuthor = Boolean(user) && review.author?._id === user.id;

    const deleteMutation = useMutation({
        mutationFn: () => deleteReview(bookId, review._id),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['reviews', bookId] })
    });

    if (editing) {
        return (
            <Paper sx={{ p: 2 }}>
                <ReviewForm bookId={bookId} review={review} onDone={() => setEditing(false)} />
            </Paper>
        );
    }

    return (
        <Paper sx={{ p: 2 }}>
            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Typography sx={{ fontWeight: 'bold' }}>
                        {review.author?.username ?? 'unknown'}
                    </Typography>
                    <Rating value={review.rating} readOnly size="small" />
                </Stack>
                <Typography variant="caption" color="text.secondary">
                    {new Date(review.createdAt).toLocaleDateString()}
                    {review.updatedAt !== review.createdAt && ' (edited)'}
                </Typography>
            </Stack>

            <Typography sx={{ mt: 1, whiteSpace: 'pre-line' }}>{review.text}</Typography>

            {deleteMutation.isError && (
                <Alert severity="error" sx={{ mt: 1 }}>{deleteMutation.error.message}</Alert>
            )}

            {isAuthor && (
                <Stack direction="row" spacing={1} sx={{ mt: 1, alignItems: 'center' }}>
                    {confirmingDelete ? (
                        <>
                            <Typography variant="body2">Delete your review?</Typography>
                            <Button
                                size="small"
                                color="error"
                                onClick={() => deleteMutation.mutate()}
                                disabled={deleteMutation.isPending}
                            >
                                Yes, delete
                            </Button>
                            <Button size="small" onClick={() => setConfirmingDelete(false)}>
                                Cancel
                            </Button>
                        </>
                    ) : (
                        <>
                            <Button size="small" onClick={() => setEditing(true)}>Edit</Button>
                            <Button size="small" color="error" onClick={() => setConfirmingDelete(true)}>
                                Delete
                            </Button>
                        </>
                    )}
                </Stack>
            )}
        </Paper>
    );
}

export default ReviewItem;