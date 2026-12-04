import { Link as RouterLink } from 'react-router';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

function NotFoundPage() {
    return (
        <>
            <Typography variant="h4" component="h1" gutterBottom>
                Page not found
            </Typography>
            <Typography sx={{ mb: 2 }}>
                The page you are looking for does not exist.
            </Typography>
            <Button variant="contained" component={RouterLink} to="/">
                Back to books
            </Button>
        </>
    );
}

export default NotFoundPage;