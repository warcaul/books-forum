import { Outlet } from 'react-router';
import Container from '@mui/material/Container';
import SiteHeader from './SiteHeader.jsx';

function Layout() {
    return (
        <>
            <SiteHeader />
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Outlet />
            </Container>
        </>
    );
}

export default Layout;