import { formatDate, getCurrentTimestamp, addDays } from '../dateHelpers';

describe('dateHelpers', () => {
    describe('formatDate', () => {
        it('should format valid timestamp', () => {
            const timestamp = new Date('2024-01-15T10:30:00').getTime();
            const result = formatDate(timestamp);
            
            expect(result).toMatch(/15\.01\.2024/);
            expect(result).toMatch(/10:30/);
        });

        it('should return N/A for null', () => {
            const result = formatDate(null);
            expect(result).toBe('N/A');
        });

        it('should return N/A for undefined', () => {
            const result = formatDate(undefined);
            expect(result).toBe('N/A');
        });

        it('should return N/A for 0', () => {
            const result = formatDate(0);
            expect(result).toBe('N/A');
        });

        it('should handle invalid timestamp', () => {
            const result = formatDate('invalid');
            expect(result).toBe('N/A');
        });

        it('should use custom locale', () => {
            const timestamp = new Date('2024-01-15T10:30:00').getTime();
            const result = formatDate(timestamp, 'en-US');
            
            expect(result).toMatch(/1\/15\/2024/);
        });

        it('should format current date', () => {
            const timestamp = Date.now();
            const result = formatDate(timestamp);
            
            expect(result).not.toBe('N/A');
            expect(typeof result).toBe('string');
        });
    });

    describe('getCurrentTimestamp', () => {
        it('should return current timestamp', () => {
            const before = Date.now();
            const result = getCurrentTimestamp();
            const after = Date.now();
            
            expect(result).toBeGreaterThanOrEqual(before);
            expect(result).toBeLessThanOrEqual(after);
        });

        it('should return number', () => {
            const result = getCurrentTimestamp();
            expect(typeof result).toBe('number');
        });
    });

    describe('addDays', () => {
        it('should add days to timestamp', () => {
            const timestamp = new Date('2024-01-15').getTime();
            const result = addDays(timestamp, 5);
            
            const expectedDate = new Date('2024-01-20');
            expect(result).toBe(expectedDate.getTime());
        });

        it('should subtract days with negative number', () => {
            const timestamp = new Date('2024-01-15').getTime();
            const result = addDays(timestamp, -5);
            
            const expectedDate = new Date('2024-01-10');
            expect(result).toBe(expectedDate.getTime());
        });

        it('should handle zero days', () => {
            const timestamp = new Date('2024-01-15').getTime();
            const result = addDays(timestamp, 0);
            
            expect(result).toBe(timestamp);
        });

        it('should handle large number of days', () => {
            const timestamp = new Date('2024-01-15T00:00:00Z').getTime();
            const result = addDays(timestamp, 365);
            
            const expectedDate = new Date('2025-01-15T00:00:00Z');
            const diff = Math.abs(result - expectedDate.getTime());
            expect(diff).toBeLessThanOrEqual(86400000);
        });
    });
});

