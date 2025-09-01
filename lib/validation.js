// lib/validation.js

/**
 * Basic schema validation for imported roadmap data.
 * This is a simplified version of what Zod would provide.
 * @param {object} data The data object to validate.
 * @returns {boolean} True if the data is valid, false otherwise.
 */
export function validateRoadmap(data) {
    if (!data || typeof data !== 'object' || !Array.isArray(data.months)) {
        return false;
    }

    for (const month of data.months) {
        if (typeof month.id !== 'string' || !month.title || !Array.isArray(month.weeks)) {
            return false;
        }
        for (const week of month.weeks) {
            if (!week.title || !Array.isArray(week.days)) {
                return false;
            }
            for (const day of week.days) {
                if (typeof day.dayNumber !== 'number' || !Array.isArray(day.tags) || !Array.isArray(day.tasks)) {
                    return false;
                }
                for (const task of day.tasks) {
                    if (!task.id || !task.text || !task.type) {
                        return false;
                    }
                }
            }
        }
    }

    return true;
}
