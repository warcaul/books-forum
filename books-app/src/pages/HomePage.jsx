import { useSearchParams } from 'react-router';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { getBooks } from '../api/booksApi.js';
import BookList from '../components/BookList.jsx';
import QueryState from '../components/QueryState.jsx';
import PostBookButton from '../components/PostBookButton.jsx';
import GenreFilter from '../components/GenreFilter.jsx';

function HomePage() {
    // The selected genre lives in the URL (/?genre=Fantasy),
    // so it survives a refresh, works with Back, and can be shared as a link
    const [searchParams, setSearchParams] = useSearchParams();
    const genre = searchParams.get('genre') ?? '';

    const booksQuery = useQuery({
        queryKey: ['books', 'list', genre],
        queryFn: () => getBooks(genre),
        // Keep showing the old list while the new genre loads (no spinner flash)
        placeholderData: keepPreviousData
    });

    const handleGenreChange = (newGenre) => {
        setSearchParams(newGenre ? { genre: newGenre } : {});
    };

    return (
        <>
            <Stack
                direction="row"
                sx={{ mb: 2, justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}
            >
                <Typography variant="h4" component="h1">
                    Books
                </Typography>
                <PostBookButton />
            </Stack>

            <GenreFilter value={genre} onChange={handleGenreChange} />

            <QueryState query={booksQuery} />
            {booksQuery.isSuccess && (
                <BookList
                    books={booksQuery.data}
                    emptyMessage={
                        genre
                            ? `No ${genre} books yet.`
                            : 'No books have been posted yet. Be the first!'
                    }
                />
            )}
        </>
    );
}

export default HomePage;