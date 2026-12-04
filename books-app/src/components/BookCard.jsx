import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import MenuBookIcon from '@mui/icons-material/MenuBook';

function BookCard({ book }) {
    const postedOn = new Date(book.createdAt).toLocaleDateString();

    return (
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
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
        </Card>
    );
}

export default BookCard;