import { useQuery } from '@tanstack/react-query';
import Typography from '@mui/material/Typography';
import { getMyBooks } from '../api/booksApi.js';
import { useAuth } from '../hooks/useAuth.js';
import BookList from '../components/BookList.jsx';
import QueryState from '../components/QueryState.jsx';
import Stack from '@mui/material/Stack';
import PostBookButton from '../components/PostBookButton.jsx';

function MyBooksPage() {
    const { user } = useAuth();

    const myBooksQuery = useQuery({
        // user.id is part of the key, so a different user never sees cached data from the last one
        queryKey: ['books', 'mine', user.id],
        queryFn: getMyBooks
    });

    return (
        <>
            <Stack
                direction="row"
                sx={{ mb: 3, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}
            >
                <Typography variant="h4" component="h1">
                    My books
                </Typography>
                <PostBookButton />
            </Stack>

            <QueryState query={myBooksQuery} />
            {myBooksQuery.isSuccess && (
                <BookList
                    books={myBooksQuery.data}
                    emptyMessage="You haven't posted any books yet."
                />
            )}
        </>
    );
}

export default MyBooksPage;