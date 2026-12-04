import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import BookCard from './BookCard.jsx';

function BookList({ books, emptyMessage = 'No books yet.' }) {
    if (books.length === 0) {
        return <Typography color="text.secondary">{emptyMessage}</Typography>;
    }

    return (
        <Box
            sx={{
                display: 'grid',
                // As many 260px+ columns as fit; 1 column on phones
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: 3
            }}
        >
            {books.map((book) => (
                <BookCard key={book._id} book={book} />
            ))}
        </Box>
    );
}

export default BookList;