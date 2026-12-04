import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: { main: '#5d4037' },   // leather brown
        secondary: { main: '#c8a24a' }, // old gold
        background: { default: '#faf7f2' }
    },
    shape: { borderRadius: 8 }
});

export default theme;