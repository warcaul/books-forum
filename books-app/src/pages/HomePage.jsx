import { useQuery } from '@tanstack/react-query';
import Typography from '@mui/material/Typography';
import { getBooks } from '../api/booksApi.js';
import BookList from '../components/BookList.jsx';
import QueryState from '../components/QueryState.jsx';
import Stack from '@mui/material/Stack';
import PostBookButton from '../components/PostBookButton.jsx';

function HomePage() {
    const booksQuery = useQuery({
        queryKey: ['books'],
        queryFn: getBooks
    });

    return (
        <>
            <Stack
                direction="row"
                sx={{ mb: 3, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}
            >
                <Typography variant="h4" component="h1">
                    Books
                </Typography>
                <PostBookButton />
            </Stack>

            <QueryState query={booksQuery} />
            {booksQuery.isSuccess && (
                <BookList
                    books={booksQuery.data}
                    emptyMessage="No books have been posted yet. Be the first!"
                />
            )}
        </>
    );
}

export default HomePage;