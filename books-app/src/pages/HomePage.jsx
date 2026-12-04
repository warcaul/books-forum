import { useQuery } from '@tanstack/react-query';
import Typography from '@mui/material/Typography';
import { getBooks } from '../api/booksApi.js';
import BookList from '../components/BookList.jsx';
import QueryState from '../components/QueryState.jsx';

function HomePage() {
    const booksQuery = useQuery({
        queryKey: ['books'],
        queryFn: getBooks
    });

    return (
        <>
            <Typography variant="h4" component="h1" gutterBottom>
                Books
            </Typography>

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