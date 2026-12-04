import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';

// Shows a spinner while loading, or an error message if the request failed.
// Renders nothing once the data is ready.
function QueryState({ query }) {
    if (query.isPending) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                <CircularProgress />
            </Box>
        );
    }
    if (query.isError) {
        return <Alert severity="error">{query.error.message}</Alert>;
    }
    return null;
}

export default QueryState;