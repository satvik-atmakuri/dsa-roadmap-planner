// lib/calendar.js

/**
 * Generates a calendar grid for a given month, including empty days for alignment.
 * Assumes the first day of Month 1 (Day 1) is a Monday for initial alignment.
 * @param {object} month The month object to generate the calendar for.
 * @returns {Array<object | null>} An array of Day objects or null for empty slots, representing the calendar grid.
 */
export function generateCalendarGrid(month) {
    const allDaysInMonth = month.weeks.flatMap(week => week.days);
    const finalGrid = [];

    // Determine the starting weekday for the first day of the *roadmap* (Day 1 overall).
    // We'll hardcode Month 1, Day 1 to be a Monday (index 0).
    // This will allow us to calculate the offset for subsequent days/months.
    const firstRoadmapDayWeekday = 0; // 0 for Monday, 1 for Tuesday, ..., 6 for Sunday

    // Calculate the offset for the current month's startDayNumber
    // If month.startDayNumber is 1 (Month 1), its offset is (1-1 + 0) % 7 = 0, so it starts on Monday.
    // If month.startDayNumber is 29 (Month 2), its offset is (29-1 + 0) % 7 = 0, so it also starts on Monday.
    // This ensures consistent alignment based on the roadmap's natural flow.
    const startDayOffset = (month.startDayNumber - 1 + firstRoadmapDayWeekday) % 7;

    // Add leading empty days for alignment
    for (let i = 0; i < startDayOffset; i++) {
        finalGrid.push(null);
    }

    // Add actual days
    allDaysInMonth.forEach(day => finalGrid.push(day));

    // Pad with trailing empty days to fill the last week if necessary
    while (finalGrid.length % 7 !== 0) {
        finalGrid.push(null);
    }

    return finalGrid;
}