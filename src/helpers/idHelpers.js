export const generateNextId = (items, idField = 'id') => {
    if (!items || items.length === 0) {
        return 1;
    }
    
    const maxId = Math.max(...items.map(item => item[idField] || 0));
    return maxId + 1;
};

export const generateUniqueId = (existingIds = []) => {
    if (!existingIds || existingIds.length === 0) {
        return 1;
    }
    
    const maxId = Math.max(...existingIds);
    return maxId + 1;
};

