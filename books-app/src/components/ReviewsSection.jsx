import { Link as RouterLink } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import Link from '@mui/material/Link';
import { useAuth } from '../hooks/useAuth.js';
import { getReviews } from '../api/booksApi.js';
import QueryState from './QueryState.jsx';
import ReviewForm from './ReviewForm.jsx';
import ReviewItem from './ReviewItem.jsx';

function ReviewsSection({ bookId }) {
    const { user, isAuthenticated } = useAuth();

    const reviewsQuery = useQuery({
        queryKey: ['reviews', bookId],
        queryFn: () => getReviews(bookId)
    });

    const reviews = reviewsQuery.data ?? [];
    const average = reviews.length
        ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
        : 0;
    const hasReviewed = reviews.some((review) => review.author?._id === user?.id);

    return (
        <Box component="section" sx={{ mt: 4 }}>
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 2, flexWrap: 'wrap' }}>
                <Typography variant="h5" component="h2">
                    Reviews ({reviews.length})
                </Typography>
                {reviews.length > 0 && (
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                        <Rating value={average} precision={0.1} readOnly />
                        <Typography color="text.secondary">{average.toFixed(1)} / 5</Typography>
                    </Stack>
                )}
            </Stack>

            {/* New review form: only for logged-in users who haven't reviewed this book yet */}
            {isAuthenticated && reviewsQuery.isSuccess && !hasReviewed && (
                <Paper sx={{ p: 2, mb: 3 }}>
                    <ReviewForm bookId={bookId} />
                </Paper>
            )}
            {!isAuthenticated && (
                <Typography sx={{ mb: 2 }}>
                    <Link component={RouterLink} to="/login">Log in</Link> to write a review.
                </Typography>
            )}

            <QueryState query={reviewsQuery} />

            {reviewsQuery.isSuccess && reviews.length === 0 && (
                <Typography color="text.secondary">No reviews yet.</Typography>
            )}

            <Stack spacing={2}>
                {reviews.map((review) => (
                    <ReviewItem key={review._id} bookId={bookId} review={review} />
                ))}
            </Stack>
        </Box>
    );
}

export default ReviewsSection;