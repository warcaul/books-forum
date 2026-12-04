import { Routes, Route } from 'react-router';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import MyBooksPage from './pages/MyBooksPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import BookDetailsPage from './pages/BookDetailsPage.jsx';
import ReadingListPage from './pages/ReadingListPage.jsx';

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                {/* Public pages */}
                <Route path="/" element={<HomePage />} />
                <Route path="/books/:id" element={<BookDetailsPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />

                {/* Pages that need a logged-in user */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/my-books" element={<MyBooksPage />} />
                    <Route path="/reading-list" element={<ReadingListPage />} />
                </Route>

                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}

export default App;