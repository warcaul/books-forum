import { useParams, useNavigate, Link as RouterLink } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { getBook } from '../api/booksApi.js';
import QueryState from '../components/QueryState.jsx';
import BookOwnerActions from '../components/BookOwnerActions.jsx';
import ReadingStatusSelect from '../components/ReadingStatusSelect.jsx';
import ReviewsSection from '../components/ReviewsSection.jsx';

function BookDetailsPage() {
    const { id } = useParams(); // the :id part of /books/:id
    const navigate = useNavigate();

    const bookQuery = useQuery({
        queryKey: ['books', 'detail', id],
        queryFn: () => getBook(id)
    });

    const book = bookQuery.data;

    return (
        <>
            <Button startIcon={<ArrowBackIcon />} component={RouterLink} to="/" sx={{ mb: 2 }}>
                All books
            </Button>

            <QueryState query={bookQuery} />

            {bookQuery.isSuccess && (
                <Paper sx={{ p: { xs: 2, sm: 4 } }}>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={4}>
                        {/* Cover */}
                        <Box sx={{ width: { xs: '100%', sm: 220 }, flexShrink: 0 }}>
                            {book.coverUrl ? (
                                <Box
                                    component="img"
                                    src={book.coverUrl}
                                    alt={`Cover of ${book.title}`}
                                    sx={{ width: '100%', maxHeight: 340, objectFit: 'contain', borderRadius: 1 }}
                                />
                            ) : (
                                <Box
                                    sx={{
                                        height: 300,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        bgcolor: 'primary.main',
                                        color: 'primary.contrastText',
                                        borderRadius: 1
                                    }}
                                >
                                    <MenuBookIcon sx={{ fontSize: 80, opacity: 0.6 }} />
                                </Box>
                            )}
                        </Box>

                        {/* Details */}
                        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                            <Typography variant="h4" component="h1">
                                {book.title}
                            </Typography>
                            <Typography variant="h6" color="text.secondary" gutterBottom>
                                {book.author}
                                {book.publishedYear && ` · ${book.publishedYear}`}
                            </Typography>

                            <Chip label={book.genre} color="secondary" sx={{ mb: 2 }} />

                            {book.description ? (
                                // pre-line keeps the line breaks the poster typed
                                <Typography sx={{ whiteSpace: 'pre-line', mb: 2 }}>
                                    {book.description}
                                </Typography>
                            ) : (
                                <Typography color="text.secondary" sx={{ mb: 2 }}>
                                    No description yet.
                                </Typography>
                            )}

                            <Typography variant="body2" color="text.secondary">
                                Posted by {book.postedBy?.username ?? 'unknown'} on{' '}
                                {new Date(book.createdAt).toLocaleDateString()}
                                {book.updatedAt !== book.createdAt &&
                                    ` · edited ${new Date(book.updatedAt).toLocaleDateString()}`}
                            </Typography>

                            <Stack
                                direction="row"
                                sx={{ mt: 3, alignItems: 'center', flexWrap: 'wrap', gap: 2 }}
                            >
                                <ReadingStatusSelect bookId={book._id} />
                                <BookOwnerActions
                                    book={book}
                                    onDeleted={() => navigate('/', { replace: true })}
                                />
                            </Stack>
                        </Box>
                    </Stack>
                </Paper>
            )}
            
            {bookQuery.isSuccess && <ReviewsSection bookId={id} />}
        </>
    );
}

export default BookDetailsPage;