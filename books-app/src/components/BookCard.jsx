import { Link as RouterLink } from 'react-router';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { useAuth } from '../hooks/useAuth.js';
import BookOwnerActions from './BookOwnerActions.jsx';
import ReadingListToggle from './ReadingListToggle.jsx';

function BookCard({ book }) {
    const { isAuthenticated } = useAuth();
    const postedOn = new Date(book.createdAt).toLocaleDateString();

    return (
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* The whole top part of the card links to the book's page */}
            <CardActionArea
                component={RouterLink}
                to={`/books/${book._id}`}
                sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
            >
                {book.coverUrl ? (
                    <CardMedia
                        component="img"
                        image={book.coverUrl}
                        alt={`Cover of ${book.title}`}
                        sx={{ height: 220, objectFit: 'contain', bgcolor: 'grey.100' }}
                    />
                ) : (
                    // Placeholder when a book has no cover
                    <Box
                        sx={{
                            height: 220,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            bgcolor: 'primary.main',
                            color: 'primary.contrastText'
                        }}
                    >
                        <MenuBookIcon sx={{ fontSize: 64, opacity: 0.6 }} />
                    </Box>
                )}

                <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" component="h2">
                        {book.title}
                    </Typography>
                    <Typography color="text.secondary" gutterBottom>
                        {book.author}
                        {book.publishedYear && ` · ${book.publishedYear}`}
                    </Typography>

                    <Chip label={book.genre} size="small" color="secondary" sx={{ mb: 1 }} />

                    {book.description && (
                        <Typography
                            variant="body2"
                            sx={{
                                // Show at most 3 lines, then "..."
                                display: '-webkit-box',
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden'
                            }}
                        >
                            {book.description}
                        </Typography>
                    )}
                </CardContent>

                <Stack direction="row" sx={{ px: 2, pb: 2, justifyContent: 'space-between' }}>
                    <Typography variant="caption" color="text.secondary">
                        Posted by {book.postedBy?.username ?? 'unknown'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {postedOn}
                    </Typography>
                </Stack>
            </CardActionArea>

            {/* Outside the link: buttons inside a link would be invalid HTML */}
            {isAuthenticated && (
                <Stack
                    direction="row"
                    sx={{ px: 1, py: 0.5, borderTop: 1, borderColor: 'divider', alignItems: 'center', justifyContent: 'space-between' }}
                >
                    <ReadingListToggle bookId={book._id} />
                    <BookOwnerActions book={book} />
                </Stack>
            )}
        </Card>
    );
}

export default BookCard;