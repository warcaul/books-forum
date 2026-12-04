const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// Shared helper for every API call.
// - adds JSON + Authorization headers
// - throws an Error with the API's "msg" when the response is not OK
async function request(path, { method = 'GET', body, auth = false } = {}) {
    const headers = {};
    if (body) headers['Content-Type'] = 'application/json';
    if (auth) {
        const token = localStorage.getItem('token');
        if (token) headers.Authorization = token;
    }

    let response;
    try {
        response = await fetch(`${API_URL}${path}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined
        });
    } catch {
        throw new Error('Could not reach the server. Please try again later.');
    }

    if (response.status === 204) return null;

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        const error = new Error(data.msg || `Request failed (${response.status})`);
        error.status = response.status;
        throw error;
    }
    return data;
}

// ---------- Users ----------

export const login = (username, password) =>
    request('/users/login', { method: 'POST', body: { username, password } });

export const signup = (username, password) =>
    request('/users/register', { method: 'POST', body: { username, password } });

export const getCurrentUser = () =>
    request('/users/me', { auth: true });

// ---------- Books ----------

// genre is optional: getBooks() = all books, getBooks('Fantasy') = only fantasy
export const getBooks = (genre) => {
    const query = genre ? `?genre=${encodeURIComponent(genre)}` : '';
    return request(`/books${query}`);
};

export const getMyBooks = () => request('/books/mine', { auth: true });

export const getBook = (id) => request(`/books/${id}`);

export const createBook = (book) =>
    request('/books', { method: 'POST', body: book, auth: true });

export const updateBook = (id, changes) =>
    request(`/books/${id}`, { method: 'PUT', body: changes, auth: true });

export const deleteBook = (id) =>
    request(`/books/${id}`, { method: 'DELETE', auth: true });

// ---------- Reading list (all need a logged-in user) ----------

export const getReadingList = () => request('/books/list', { auth: true });

export const addToReadingList = (bookId, status) =>
    request('/books/list', { method: 'POST', body: { bookId, status }, auth: true });

export const updateReadingStatus = (bookId, status) =>
    request(`/books/list/${bookId}`, { method: 'PUT', body: { status }, auth: true });

export const removeFromReadingList = (bookId) =>
    request(`/books/list/${bookId}`, { method: 'DELETE', auth: true });

// ---------- Reviews ----------

export const getReviews = (bookId) => request(`/books/${bookId}/reviews`);

export const createReview = (bookId, review) =>
    request(`/books/${bookId}/reviews`, { method: 'POST', body: review, auth: true });

export const updateReview = (bookId, reviewId, changes) =>
    request(`/books/${bookId}/reviews/${reviewId}`, { method: 'PUT', body: changes, auth: true });

export const deleteReview = (bookId, reviewId) =>
    request(`/books/${bookId}/reviews/${reviewId}`, { method: 'DELETE', auth: true });