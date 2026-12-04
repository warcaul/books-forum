import { createContext } from 'react';

// The context object on its own: ReadingListProvider.jsx fills it, useReadingList.js reads it
export const ReadingListContext = createContext(null);