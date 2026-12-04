import { useContext } from 'react';
import { ReadingListContext } from '../contexts/ReadingListContext.js';

// const { isInList, add, remove, updateStatus } = useReadingList();
export function useReadingList() {
    return useContext(ReadingListContext);
}