import { generateNextId, generateUniqueId } from '../idHelpers';

describe('idHelpers', () => {
    describe('generateNextId', () => {
        it('should return 1 for empty array', () => {
            const result = generateNextId([]);
            expect(result).toBe(1);
        });

        it('should return 1 for null', () => {
            const result = generateNextId(null);
            expect(result).toBe(1);
        });

        it('should return 1 for undefined', () => {
            const result = generateNextId(undefined);
            expect(result).toBe(1);
        });

        it('should generate next id from items with id field', () => {
            const items = [
                { id: 1, name: 'Item 1' },
                { id: 5, name: 'Item 2' },
                { id: 3, name: 'Item 3' }
            ];
            
            const result = generateNextId(items);
            expect(result).toBe(6);
        });

        it('should use custom id field', () => {
            const items = [
                { postId: 1, name: 'Item 1' },
                { postId: 5, name: 'Item 2' },
                { postId: 3, name: 'Item 3' }
            ];
            
            const result = generateNextId(items, 'postId');
            expect(result).toBe(6);
        });

        it('should handle items without id field', () => {
            const items = [
                { id: 1, name: 'Item 1' },
                { name: 'Item 2' },
                { id: 3, name: 'Item 3' }
            ];
            
            const result = generateNextId(items);
            expect(result).toBe(4);
        });

        it('should handle all items without id field', () => {
            const items = [
                { name: 'Item 1' },
                { name: 'Item 2' }
            ];
            
            const result = generateNextId(items);
            expect(result).toBe(1);
        });

        it('should handle single item', () => {
            const items = [{ id: 10, name: 'Item 1' }];
            const result = generateNextId(items);
            expect(result).toBe(11);
        });
    });

    describe('generateUniqueId', () => {
        it('should return 1 for empty array', () => {
            const result = generateUniqueId([]);
            expect(result).toBe(1);
        });

        it('should return 1 for null', () => {
            const result = generateUniqueId(null);
            expect(result).toBe(1);
        });

        it('should return 1 for undefined', () => {
            const result = generateUniqueId(undefined);
            expect(result).toBe(1);
        });

        it('should generate next id from array of ids', () => {
            const existingIds = [1, 5, 3, 10];
            const result = generateUniqueId(existingIds);
            expect(result).toBe(11);
        });

        it('should handle unsorted ids', () => {
            const existingIds = [10, 1, 5, 3];
            const result = generateUniqueId(existingIds);
            expect(result).toBe(11);
        });

        it('should handle single id', () => {
            const existingIds = [5];
            const result = generateUniqueId(existingIds);
            expect(result).toBe(6);
        });

        it('should handle consecutive ids', () => {
            const existingIds = [1, 2, 3, 4, 5];
            const result = generateUniqueId(existingIds);
            expect(result).toBe(6);
        });

        it('should handle ids with gaps', () => {
            const existingIds = [1, 3, 7, 15];
            const result = generateUniqueId(existingIds);
            expect(result).toBe(16);
        });
    });
});

