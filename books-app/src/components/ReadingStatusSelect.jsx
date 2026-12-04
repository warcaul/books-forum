import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { useAuth } from '../hooks/useAuth.js';
import { useReadingList } from '../hooks/useReadingList.js';
import { READING_STATUSES } from '../constants/readingStatuses.js';

// Dropdown: "Not in my list" / Want to read / Reading / Finished
function ReadingStatusSelect({ bookId, allowRemove = true, sx }) {
    const { isAuthenticated } = useAuth();
    const { getEntry, add, updateStatus, remove, isSaving } = useReadingList();

    if (!isAuthenticated) return null;

    const entry = getEntry(bookId);
    const value = entry?.status ?? '';

    const handleChange = (event) => {
        const newStatus = event.target.value;
        if (newStatus === '') remove(bookId);
        else if (entry) updateStatus(bookId, newStatus);
        else add(bookId, newStatus);
    };

    return (
        <TextField
            select
            size="small"
            label="Reading list"
            value={value}
            onChange={handleChange}
            disabled={isSaving}
            sx={{ minWidth: 180, ...sx }}
        >
            {allowRemove && <MenuItem value="">Not in my list</MenuItem>}
            {READING_STATUSES.map((status) => (
                <MenuItem key={status.value} value={status.value}>
                    {status.label}
                </MenuItem>
            ))}
        </TextField>
    );
}

export default ReadingStatusSelect;