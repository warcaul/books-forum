import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import { GENRES } from '../constants/genres.js';

// A row of clickable chips: "All" plus one per genre.
// value = the selected genre ('' means all), onChange(newGenre) is called on click.
function GenreFilter({ value, onChange }) {
    return (
        <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, mb: 3 }}>
            <Chip
                label="All"
                onClick={() => onChange('')}
                color={value === '' ? 'primary' : 'default'}
            />
            {GENRES.map((genre) => (
                <Chip
                    key={genre}
                    label={genre}
                    onClick={() => onChange(genre)}
                    color={value === genre ? 'primary' : 'default'}
                />
            ))}
        </Stack>
    );
}

export default GenreFilter;