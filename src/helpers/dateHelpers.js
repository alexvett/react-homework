export const formatDate = (timestamp, locale = 'ru-RU') => {
    if (!timestamp) return 'N/A';
    
    try {
        const date = new Date(timestamp);
        if (isNaN(date.getTime())) {
            return 'N/A';
        }
        return date.toLocaleDateString(locale, {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    } catch (error) {
        return 'N/A';
    }
};

export const getCurrentTimestamp = () => {
    return Date.now();
};

export const addDays = (timestamp, days) => {
    return timestamp + (days * 24 * 60 * 60 * 1000);
};

