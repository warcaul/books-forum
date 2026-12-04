import { useState } from 'react';
import { Link as RouterLink } from 'react-router';
import Typography from '@mui/material/Typography';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { useReadingList } from '../hooks/useReadingList.js';
import { READING_STATUSES } from '../constants/readingStatuses.js';
import QueryState from '../components/QueryState.jsx';
import ReadingStatusSelect from '../components/ReadingStatusSelect.jsx';

function ReadingListPage() {
    const { list, listQuery, remove, isSaving } = useReadingList();
    const [tab, setTab] = useState('all');

    const countFor = (status) => list.filter((entry) => entry.status === status).length;
    const shown = tab === 'all' ? list : list.filter((entry) => entry.status === tab);

    return (
        <>
            <Typography variant="h4" component="h1" gutterBottom>
                My reading list
            </Typography>

            <Tabs
                value={tab}
                onChange={(event, newTab) => setTab(newTab)}
                variant="scrollable"
                allowScrollButtonsMobile
                sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
            >
                <Tab value="all" label={`All (${list.length})`} />
                {READING_STATUSES.map((status) => (
                    <Tab
                        key={status.value}
                        value={status.value}
                        label={`${status.label} (${countFor(status.value)})`}
                    />
                ))}
            </Tabs>

            <QueryState query={listQuery} />

            {listQuery.isSuccess && shown.length === 0 && (
                <Typography color="text.secondary">
                    {list.length === 0
                        ? 'Your reading list is empty. Use the bookmark icon on any book to add it.'
                        : 'No books with this status.'}
                </Typography>
            )}

            <Stack spacing={2}>
                {shown.map(({ book }) => (
                    <Paper key={book._id} sx={{ p: 2 }}>
                        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                            {/* Small cover */}
                            <Box
                                sx={{
                                    width: 56,
                                    height: 80,
                                    flexShrink: 0,
                                    borderRadius: 1,
                                    overflow: 'hidden',
                                    bgcolor: 'primary.main',
                                    color: 'primary.contrastText',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                {book.coverUrl ? (
                                    <Box
                                        component="img"
                                        src={book.coverUrl}
                                        alt=""
                                        sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <MenuBookIcon sx={{ opacity: 0.6 }} />
                                )}
                            </Box>

                            {/* Title + author */}
                            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                                <Link
                                    component={RouterLink}
                                    to={`/books/${book._id}`}
                                    variant="h6"
                                    underline="hover"
                                    sx={{ display: 'block' }}
                                    noWrap
                                >
                                    {book.title}
                                </Link>
                                <Typography color="text.secondary" noWrap>
                                    {book.author}
                                </Typography>
                            </Box>

                            {/* Status + remove (stacked on phones) */}
                            <Stack
                                direction={{ xs: 'column', sm: 'row' }}
                                spacing={1}
                                sx={{ alignItems: 'center', flexShrink: 0 }}
                            >
                                <ReadingStatusSelect
                                    bookId={book._id}
                                    allowRemove={false}
                                    sx={{ minWidth: { xs: 130, sm: 160 } }}
                                />
                                <Tooltip title="Remove from reading list" describeChild>
                                    <span>
                                        <IconButton
                                            aria-label="Remove from reading list"
                                            onClick={() => remove(book._id)}
                                            disabled={isSaving}
                                        >
                                            <DeleteOutlinedIcon />
                                        </IconButton>
                                    </span>
                                </Tooltip>
                            </Stack>
                        </Stack>
                    </Paper>
                ))}
            </Stack>
        </>
    );
}

export default ReadingListPage;