import Typography from '@mui/material/Typography';
import { useAuth } from '../hooks/useAuth.js';

function MyBooksPage() {
    const { user } = useAuth();
    return (
        <>
            <Typography variant="h4" component="h1" gutterBottom>
                My books
            </Typography>
            <Typography>Books posted by {user.username} will appear here.</Typography>
        </>
    );
}

export default MyBooksPage;