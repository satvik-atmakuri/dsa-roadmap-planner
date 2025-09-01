const LOCAL_STORAGE_KEY = 'dsaRoadmapProgress';

let progressState = {};

function loadProgress() {
    const savedProgress = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedProgress) {
        try {
            progressState = JSON.parse(savedProgress);
        } catch (e) {
            console.error("Error parsing progress from localStorage", e);
            progressState = {};
        }
    }
    return progressState;
}

function saveProgress() {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progressState));
}

function getTaskProgress(dayNumber, taskId) {
    return progressState[dayNumber]?.[taskId] || { done: false, snoozedTo: null };
}

function addPersonalTask(dayNumber, taskText) {
    if (!progressState[dayNumber]) {
        progressState[dayNumber] = {};
    }
    if (!progressState[dayNumber].personalTasks) {
        progressState[dayNumber].personalTasks = [];
    }
    const newTaskId = `personal-${dayNumber}-${Date.now()}`;
    progressState[dayNumber].personalTasks.push({
        id: newTaskId,
        text: taskText,
        type: "Personal",
        done: false,
    });
    saveProgress();
    window.dispatchEvent(new CustomEvent('progressUpdate', { detail: { dayNumber, taskId: newTaskId } }));
    return newTaskId;
}

function snoozeTask(fromDayNumber, taskId, toDayNumber) {
    if (!progressState[fromDayNumber] || !progressState[fromDayNumber][taskId]) {
        console.warn(`Task ${taskId} not found in day ${fromDayNumber} for snoozing.`);
        return;
    }
    // Mark the original task as snoozed and point to the new day
    progressState[fromDayNumber][taskId].snoozedTo = toDayNumber;
    // If the snoozed task is a personal task, we might need to remove it from the personalTasks array
    // and re-add it to the target day, or just update its properties.
    // For simplicity, let's assume all tasks are stored in a flat structure with dayNumber and taskId.
    // A snoozed task will still appear in its original day, but also effectively in the target day's task list.
    // This will require modifying renderDayCard and renderDayDetails to account for snoozed tasks.
    saveProgress();
    window.dispatchEvent(new CustomEvent('progressUpdate', { detail: { dayNumber: fromDayNumber, taskId } }));
    window.dispatchEvent(new CustomEvent('progressUpdate', { detail: { dayNumber: toDayNumber, taskId } })); // Notify target day too
}

function updateTaskCompletion(dayNumber, taskId, done) {
    if (!progressState[dayNumber]) {
        progressState[dayNumber] = {};
    }
    if (!progressState[dayNumber][taskId]) {
        progressState[dayNumber][taskId] = { done: false, snoozedTo: null };
    }
    progressState[dayNumber][taskId].done = done;
    saveProgress();
    window.dispatchEvent(new CustomEvent('progressUpdate', { detail: { dayNumber, taskId } }));
}

function getDayNotes(dayNumber) {
    return progressState[dayNumber]?.notes || '';
}

function updateDayNotes(dayNumber, notes) {
    if (!progressState[dayNumber]) {
        progressState[dayNumber] = {};
    }
    progressState[dayNumber].notes = notes;
    saveProgress();
    window.dispatchEvent(new CustomEvent('notesUpdate', { detail: { dayNumber, notes } }));
}

function calculateDayCompletion(day) {
    let completedTasks = 0;
    // Include personal tasks for calculation
    const allTasksForDay = [ 
        ...day.tasks,
        ...(progressState[day.dayNumber]?.personalTasks || [])
    ];

    allTasksForDay.forEach(task => {
        if (getTaskProgress(day.dayNumber, task.id).done) {
            completedTasks++;
        }
    });
    return { completed: completedTasks, total: allTasksForDay.length };
}

function markAllTasksComplete(dayNumber, tasks) {
    if (!progressState[dayNumber]) {
        progressState[dayNumber] = {};
    }
    tasks.forEach(task => {
        if (!progressState[dayNumber][task.id]) {
            progressState[dayNumber][task.id] = { done: false, snoozedTo: null };
        }
        progressState[dayNumber][task.id].done = true;
    });

    // Mark personal tasks complete too
    (progressState[dayNumber].personalTasks || []).forEach(task => {
        if (!progressState[dayNumber][task.id]) {
            progressState[dayNumber][task.id] = { done: false, snoozedTo: null };
        }
        progressState[dayNumber][task.id].done = true;
    });

    saveProgress();
    window.dispatchEvent(new CustomEvent('progressUpdate', { detail: { dayNumber } }));
}

function calculateMonthCompletion(month) {
    let totalTasks = 0;
    let completedTasks = 0;

    month.weeks.forEach(week => {
        week.days.forEach(day => {
            const dayCompletion = calculateDayCompletion(day);
            totalTasks += dayCompletion.total;
            completedTasks += dayCompletion.completed;
        });
    });
    return { completed: completedTasks, total: totalTasks, percentage: totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0 };
}

function calculateStreak(roadmap) {
    let streak = 0;
    let lastDayCompleted = false;

    // Get all days from the roadmap in sequential order
    const allDays = roadmap.months.flatMap(month => month.weeks.flatMap(week => week.days)).sort((a, b) => a.dayNumber - b.dayNumber);

    for (const day of allDays) {
        const { completed, total } = calculateDayCompletion(day);
        if (completed > 0) {
            streak++;
            lastDayCompleted = true;
        } else {
            // If a day is not completed, break the streak only if the previous day was completed.
            // This prevents breaking the streak if there are empty days in between or future days are not done.
            if (lastDayCompleted) {
                // The streak is broken if the current day has no completed tasks and the previous one had at least one
                // However, for a true streak, we only care about *consecutive* completed days.
                // If a day has no tasks completed, the streak ends for that day. We only restart if the next one is completed.
            }
            // For streak calculation, any day with no completed tasks breaks the sequence.
            // We only count consecutive days with at least one task completed.
            if (streak > 0) { // Only reset if there was an active streak
                lastDayCompleted = false; // Reset for the current sequence
            }
            // Reset streak only if the current day is not the current day or in the past.
            // For a simple streak, if a day in the past is missed, the streak is broken.
            // For now, let's count the current consecutive streak ending today.
            streak = 0; // Reset streak if any day has 0 completed tasks
            lastDayCompleted = false;
        }
    }

    // Correct streak calculation: find the longest *current* streak up to the most recent day with a task.
    let currentStreak = 0;
    let maxStreak = 0;
    const today = new Date(); // Or get current day number from a global state

    for (const day of allDays) {
        // Only consider days up to or including the current simulated day (e.g., last day in roadmap or actual current day)
        // For now, we calculate streak based on all available days in the roadmap.
        const { completed, total } = calculateDayCompletion(day);
        if (completed > 0) {
            currentStreak++;
        } else {
            currentStreak = 0;
        }
        if (currentStreak > maxStreak) {
            maxStreak = currentStreak;
        }
    }
    return maxStreak;
}

export { loadProgress, saveProgress, getTaskProgress, updateTaskCompletion, getDayNotes, updateDayNotes, calculateDayCompletion, calculateMonthCompletion, calculateStreak, markAllTasksComplete, addPersonalTask, snoozeTask, progressState };
