import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { ReadingListContext } from './ReadingListContext.js';
import { useAuth } from '../hooks/useAuth.js';
import {
    getReadingList,
    addToReadingList,
    updateReadingStatus,
    removeFromReadingList
} from '../api/booksApi.js';

export function ReadingListProvider({ children }) {
    const { user } = useAuth();
    const queryClient = useQueryClient();
    const [errorMessage, setErrorMessage] = useState('');

    // Load the list once per logged-in user. enabled: false = don't fetch when logged out.
    const listQuery = useQuery({
        queryKey: ['readingList', user?.id],
        queryFn: getReadingList,
        enabled: Boolean(user)
    });
    const list = user ? (listQuery.data ?? []) : [];

    // After any change: reload the list from the API, or show what went wrong
    const mutationOptions = {
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['readingList'] }),
        onError: (error) => setErrorMessage(error.message)
    };

    const addMutation = useMutation({
        mutationFn: ({ bookId, status }) => addToReadingList(bookId, status),
        ...mutationOptions
    });
    const updateMutation = useMutation({
        mutationFn: ({ bookId, status }) => updateReadingStatus(bookId, status),
        ...mutationOptions
    });
    const removeMutation = useMutation({
        mutationFn: (bookId) => removeFromReadingList(bookId),
        ...mutationOptions
    });

    // The list entry for a book, or undefined if the book isn't in the list
    const getEntry = (bookId) => list.find((entry) => entry.book._id === bookId);

    const value = {
        list,
        listQuery, // for loading / error display on the reading list page
        getEntry,
        isInList: (bookId) => Boolean(getEntry(bookId)),
        add: (bookId, status) => addMutation.mutate({ bookId, status }),
        updateStatus: (bookId, status) => updateMutation.mutate({ bookId, status }),
        remove: (bookId) => removeMutation.mutate(bookId),
        isSaving: addMutation.isPending || updateMutation.isPending || removeMutation.isPending
    };

    return (
        <ReadingListContext.Provider value={value}>
            {children}

            {/* One place to show reading list errors, wherever the change came from */}
            <Snackbar
                open={Boolean(errorMessage)}
                autoHideDuration={4000}
                onClose={() => setErrorMessage('')}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert severity="error" onClose={() => setErrorMessage('')} variant="filled">
                    {errorMessage}
                </Alert>
            </Snackbar>
        </ReadingListContext.Provider>
    );
}