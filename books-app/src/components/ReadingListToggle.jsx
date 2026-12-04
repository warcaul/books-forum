import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import { useAuth } from '../hooks/useAuth.js';
import { useReadingList } from '../hooks/useReadingList.js';

// Bookmark icon: click to add the book to / remove it from the reading list
function ReadingListToggle({ bookId }) {
    const { isAuthenticated } = useAuth();
    const { isInList, add, remove, isSaving } = useReadingList();

    if (!isAuthenticated) return null;

    const inList = isInList(bookId);
    const label = inList ? 'Remove from reading list' : 'Add to reading list';

    return (
        <Tooltip title={label} describeChild>
            {/* span: Tooltip needs an element that still gets mouse events when the button is disabled */}
            <span>
                <IconButton
                    aria-label={label}
                    color={inList ? 'secondary' : 'default'}
                    onClick={() => (inList ? remove(bookId) : add(bookId))}
                    disabled={isSaving}
                >
                    {inList ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                </IconButton>
            </span>
        </Tooltip>
    );
}

export default ReadingListToggle;