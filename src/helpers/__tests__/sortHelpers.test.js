import { sortByDate, sortByLikes, sortArray } from '../sortHelpers';

describe('sortHelpers', () => {
    describe('sortByDate', () => {
        it('should sort array by date in newest order', () => {
            const items = [
                { id: 1, date: 1000 },
                { id: 2, date: 3000 },
                { id: 3, date: 2000 }
            ];
            
            const result = sortByDate(items, 'newest');
            
            expect(result[0].id).toBe(2);
            expect(result[1].id).toBe(3);
            expect(result[2].id).toBe(1);
        });

        it('should sort array by date in oldest order', () => {
            const items = [
                { id: 1, date: 1000 },
                { id: 2, date: 3000 },
                { id: 3, date: 2000 }
            ];
            
            const result = sortByDate(items, 'oldest');
            
            expect(result[0].id).toBe(1);
            expect(result[1].id).toBe(3);
            expect(result[2].id).toBe(2);
        });

        it('should use custom date field', () => {
            const items = [
                { id: 1, createdAt: 1000 },
                { id: 2, createdAt: 3000 },
                { id: 3, createdAt: 2000 }
            ];
            
            const result = sortByDate(items, 'newest', 'createdAt');
            
            expect(result[0].id).toBe(2);
            expect(result[1].id).toBe(3);
            expect(result[2].id).toBe(1);
        });

        it('should handle empty array', () => {
            const result = sortByDate([], 'newest');
            expect(result).toEqual([]);
        });

        it('should handle items without date field', () => {
            const items = [
                { id: 1, date: 1000 },
                { id: 2 },
                { id: 3, date: 2000 }
            ];
            
            const result = sortByDate(items, 'newest');
            expect(result.length).toBe(3);
        });
    });

    describe('sortByLikes', () => {
        it('should sort array by likes in descending order', () => {
            const items = [
                { id: 1, currentLikes: 10 },
                { id: 2, currentLikes: 30 },
                { id: 3, currentLikes: 20 }
            ];
            
            const result = sortByLikes(items);
            
            expect(result[0].id).toBe(2);
            expect(result[1].id).toBe(3);
            expect(result[2].id).toBe(1);
        });

        it('should use custom likes field', () => {
            const items = [
                { id: 1, likes: 10 },
                { id: 2, likes: 30 },
                { id: 3, likes: 20 }
            ];
            
            const result = sortByLikes(items, 'likes');
            
            expect(result[0].id).toBe(2);
            expect(result[1].id).toBe(3);
            expect(result[2].id).toBe(1);
        });

        it('should handle items without likes field', () => {
            const items = [
                { id: 1, currentLikes: 10 },
                { id: 2 },
                { id: 3, currentLikes: 20 }
            ];
            
            const result = sortByLikes(items);
            expect(result.length).toBe(3);
        });

        it('should handle empty array', () => {
            const result = sortByLikes([]);
            expect(result).toEqual([]);
        });
    });

    describe('sortArray', () => {
        it('should sort by newest date', () => {
            const items = [
                { id: 1, date: 1000 },
                { id: 2, date: 3000 },
                { id: 3, date: 2000 }
            ];
            
            const result = sortArray(items, 'newest');
            
            expect(result[0].id).toBe(2);
            expect(result[1].id).toBe(3);
            expect(result[2].id).toBe(1);
        });

        it('should sort by oldest date', () => {
            const items = [
                { id: 1, date: 1000 },
                { id: 2, date: 3000 },
                { id: 3, date: 2000 }
            ];
            
            const result = sortArray(items, 'oldest');
            
            expect(result[0].id).toBe(1);
            expect(result[1].id).toBe(3);
            expect(result[2].id).toBe(2);
        });

        it('should sort by likes', () => {
            const items = [
                { id: 1, currentLikes: 10 },
                { id: 2, currentLikes: 30 },
                { id: 3, currentLikes: 20 }
            ];
            
            const result = sortArray(items, 'likes');
            
            expect(result[0].id).toBe(2);
            expect(result[1].id).toBe(3);
            expect(result[2].id).toBe(1);
        });

        it('should return copy of array for unknown criteria', () => {
            const items = [
                { id: 1, date: 1000 },
                { id: 2, date: 3000 }
            ];
            
            const result = sortArray(items, 'unknown');
            
            expect(result).toEqual(items);
            expect(result).not.toBe(items);
        });

        it('should use custom field names', () => {
            const items = [
                { id: 1, createdAt: 1000, likes: 10 },
                { id: 2, createdAt: 3000, likes: 30 }
            ];
            
            const result = sortArray(items, 'newest', { dateField: 'createdAt' });
            
            expect(result[0].id).toBe(2);
        });
    });
});

