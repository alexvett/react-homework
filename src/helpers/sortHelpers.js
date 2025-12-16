export const sortByDate = (array, order = 'newest', dateField = 'date') => {
    const sorted = [...array];
    if (order === 'newest') {
        return sorted.sort((a, b) => (b[dateField] || 0) - (a[dateField] || 0));
    } else if (order === 'oldest') {
        return sorted.sort((a, b) => (a[dateField] || 0) - (b[dateField] || 0));
    }
    return sorted;
};

export const sortByLikes = (array, likesField = 'currentLikes') => {
    const sorted = [...array];
    return sorted.sort((a, b) => (b[likesField] || 0) - (a[likesField] || 0));
};

export const sortArray = (array, criteria, options = {}) => {
    const { dateField = 'date', likesField = 'currentLikes' } = options;
    
    if (criteria === 'newest' || criteria === 'oldest') {
        return sortByDate(array, criteria, dateField);
    } else if (criteria === 'likes') {
        return sortByLikes(array, likesField);
    }
    return [...array];
};

