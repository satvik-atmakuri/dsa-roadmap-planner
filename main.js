// main.js

import { roadmapData } from './lib/roadmap.js';
import { loadProgress, updateTaskCompletion, getTaskProgress, getDayNotes, updateDayNotes, calculateDayCompletion, calculateMonthCompletion, calculateStreak, markAllTasksComplete, addPersonalTask, snoozeTask, progressState } from './lib/progress.js';
import { generateCalendarGrid } from './lib/calendar.js';
import { validateRoadmap } from './lib/validation.js';

document.addEventListener('DOMContentLoaded', () => {
    const monthSelect = document.getElementById('month-select');
    const themeToggle = document.getElementById('theme-toggle');
    const detailsDrawer = document.getElementById('details-drawer');
    const closeDrawerButton = document.getElementById('close-drawer');
    const calendarGrid = document.getElementById('calendar-grid');
    const progressRing = document.querySelector('.progress-ring-progress');
    const progressText = document.querySelector('.progress-text');
    const streakCounter = document.getElementById('streak-counter');
    const sidebar = document.querySelector('.sidebar');
    const toggleSidebarButton = document.getElementById('toggle-sidebar');
    const tagFiltersContainer = document.getElementById('tag-filters');
    const searchInput = document.getElementById('search-input');
    let selectedTags = [];
    let searchQuery = '';

    // Sidebar toggle functionality
    const isSidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    if (isSidebarCollapsed) {
        sidebar.classList.add('collapsed');
    }

    if (toggleSidebarButton) {
        toggleSidebarButton.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            const collapsed = sidebar.classList.contains('collapsed');
            localStorage.setItem('sidebarCollapsed', collapsed);
            // Update button text/aria-label for accessibility
            toggleSidebarButton.setAttribute('aria-expanded', !collapsed);
            toggleSidebarButton.setAttribute('aria-label', collapsed ? 'Expand tag filters sidebar' : 'Collapse tag filters sidebar');
            toggleSidebarButton.innerHTML = collapsed ? '&#9776;' : '&#x2715;'; // Hamburger or X icon
        });
    }

    // Initial setup of button text based on stored state
    if (isSidebarCollapsed) {
        toggleSidebarButton.setAttribute('aria-expanded', false);
        toggleSidebarButton.setAttribute('aria-label', 'Expand tag filters sidebar');
        toggleSidebarButton.innerHTML = '&#9776;';
    } else {
        toggleSidebarButton.setAttribute('aria-expanded', true);
        toggleSidebarButton.setAttribute('aria-label', 'Collapse tag filters sidebar');
        toggleSidebarButton.innerHTML = '&#x2715;';
    }

    // Helper function to get all tasks for a day, including snoozed ones
    function getAllTasksForDay(day) {
        let tasks = [...day.tasks];
        const currentDayNumber = day.dayNumber;

        // Add personal tasks
        tasks = tasks.concat(progressState[currentDayNumber]?.personalTasks || []);

        // Check for tasks snoozed to this day
        roadmapData.months.forEach(month => {
            month.weeks.forEach(week => {
                week.days.forEach(d => {
                    d.tasks.forEach(task => {
                        const taskProgress = getTaskProgress(d.dayNumber, task.id);
                        if (taskProgress.snoozedTo === currentDayNumber) {
                            // Create a copy of the task to avoid modifying original roadmap data
                            const snoozedTask = { ...task, id: `${task.id}-snoozed-to-${currentDayNumber}` };
                            tasks.push(snoozedTask);
                        }
                    });
                    // Check personal tasks for snoozing too
                    (progressState[d.dayNumber]?.personalTasks || []).forEach((personalTask) => {
                        const taskProgress = getTaskProgress(d.dayNumber, personalTask.id);
                        if (taskProgress.snoozedTo === currentDayNumber) {
                            const snoozedTask = { ...personalTask, id: `${personalTask.id}-snoozed-to-${currentDayNumber}` };
                            tasks.push(snoozedTask);
                        }
                    });
                });
            });
        });

        return tasks;
    }

    // Helper function to render a day card
    function renderDayCard(day) {
        const dayCard = document.createElement('div');
        dayCard.classList.add('day-card');
        dayCard.dataset.dayNumber = day.dayNumber.toString();

        const allTasks = getAllTasksForDay(day);
        const visibleTasks = allTasks.slice(0, 4); // Show up to 4 tasks
        const overflowTasks = allTasks.length > 4 ? allTasks.length - 4 : 0;

        const tasksHtml = visibleTasks.map(task => {
            // Checkboxes are removed from the main day card view.
            // Completion will be managed via the details drawer.
            const snoozedIndicator = getTaskProgress(day.dayNumber, task.id).snoozedTo ? '(Snoozed)' : '';
            return `
                <li class="day-card-task-item">
                    ${task.text} ${snoozedIndicator}
                </li>
            `;
        }).join('');

        const tagsHtml = day.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

        const { completed, total } = calculateDayCompletion(day);
        const completionPercentage = total > 0 ? (completed / total) * 100 : 0;

        dayCard.innerHTML = `
            <div class="day-card-header">
                <span>Day ${day.dayNumber}</span>
                <span class="completion-pill">${completed}/${total}</span>
            </div>
            <div class="day-card-tags">
                ${tagsHtml}
            </div>
            <ul class="day-card-tasks">
                ${tasksHtml}
                ${overflowTasks > 0 ? `<li>+${overflowTasks} more</li>` : ''}
            </ul>
            <div class="completion-bar-container"><div class="completion-bar" style="width: ${completionPercentage}%;"></div></div>
        `;

        // Removed event listener for checkboxes within the day card as per user request.
        // Completion is now managed solely through the details drawer.

        return dayCard;
    }

    // Function to render a month's calendar
    function renderMonth(month) {
        calendarGrid.innerHTML = '';
        calendarGrid.style.gridTemplateColumns = 'repeat(7, 1fr)'; // Ensure 7 columns

        const daysInMonthGrid = generateCalendarGrid(month);

        daysInMonthGrid.forEach(day => {
            if (day) {
                const dayCard = renderDayCard(day);
                calendarGrid.appendChild(dayCard);
            } else {
                const emptyDayCard = document.createElement('div');
                emptyDayCard.classList.add('day-card', 'empty');
                calendarGrid.appendChild(emptyDayCard);
            }
        });
        updateOverallProgress();
    }

    // Theme toggle
    themeToggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        const isDark = document.documentElement.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    // Apply saved theme
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.classList.add('dark');
    }

    // Open/Close Day Details Drawer
    calendarGrid.addEventListener('click', (event) => {
        const dayCard = event.target.closest('.day-card');
        if (dayCard) {
            const dayNumber = parseInt(dayCard.dataset.dayNumber || '0');
            const currentMonth = roadmapData.months.find(month => month.id === monthSelect.value);
            const selectedDay = currentMonth?.weeks.flatMap(week => week.days).find(day => day.dayNumber === dayNumber);
            if (selectedDay) {
                renderDayDetails(selectedDay);
                detailsDrawer.classList.add('open');
            }
        }
    });

    closeDrawerButton.addEventListener('click', () => {
        detailsDrawer.classList.remove('open');
    });

    // Function to render day details in the drawer
    function renderDayDetails(day) {
        const drawerDayNumber = document.getElementById('drawer-day-number');
        const drawerTasks = document.getElementById('drawer-tasks');
        const drawerNotes = document.getElementById('drawer-notes');
        const markAllCompleteButton = document.getElementById('mark-all-complete');
        const addPersonalTaskButton = document.getElementById('add-personal-task');
        const snoozeTaskButton = document.getElementById('snooze-task'); // Need to add this to HTML

        if (drawerDayNumber) drawerDayNumber.textContent = `Day ${day.dayNumber}`;
        if (drawerNotes) drawerNotes.value = getDayNotes(day.dayNumber);

        // Get all tasks for the drawer, including snoozed ones
        const allTasksForDrawer = getAllTasksForDay(day);

        if (drawerTasks) {
            drawerTasks.innerHTML = allTasksForDrawer.map(task => {
                const taskProgress = getTaskProgress(day.dayNumber, task.id);
                const checked = taskProgress.done ? 'checked' : '';
                const snoozedIndicator = taskProgress.snoozedTo ? '(Snoozed)' : '';
                return `
                    <div class="drawer-task-item">
                        <input type="checkbox" id="drawer-task-${task.id}" data-task-id="${task.id}" data-day-number="${day.dayNumber}" ${checked}>
                        <label for="drawer-task-${task.id}">${task.text} ${snoozedIndicator}
                            ${task.link ? `<a href="${task.link}" target="_blank">(Link)</a>` : ''}
                        </label>
                        <button class="snooze-button" data-task-id="${task.id}" data-day-number="${day.dayNumber}">Snooze</button>
                    </div>
                `;
            }).join('');

            drawerTasks.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
                checkbox.addEventListener('change', (e) => {
                    const target = e.target;
                    const dayNum = parseInt(target.dataset.dayNumber || '0');
                    const taskId = target.dataset.taskId || '';
                    updateTaskCompletion(dayNum, taskId, target.checked);
                    // Re-render the specific day card to update its completion status
                    const dayCardToUpdate = calendarGrid.querySelector(`[data-day-number="${dayNum}"]`);
                    if (dayCardToUpdate) {
                        // A simpler re-render: just update completion pill and bar
                        const { completed, total } = calculateDayCompletion(day);
                        const completionPercentage = total > 0 ? (completed / total) * 100 : 0;
                        const completionPill = dayCardToUpdate.querySelector('.completion-pill');
                        const completionBar = dayCardToUpdate.querySelector('.completion-bar');
                        if (completionPill) completionPill.textContent = `${completed}/${total}`;
                        if (completionBar) completionBar.style.width = `${completionPercentage}%`;
                    }
                });
            });

            // Event listener for snooze buttons
            drawerTasks.querySelectorAll('.snooze-button').forEach(button => {
                button.addEventListener('click', (e) => {
                    const target = e.target;
                    const fromDayNum = parseInt(target.dataset.dayNumber || '0');
                    const taskId = target.dataset.taskId || '';
                    const toDayNum = fromDayNum + 1; // Snooze to next day
                    snoozeTask(fromDayNum, taskId, toDayNum);
                    renderDayDetails(day); // Re-render current day's drawer
                    renderMonth(roadmapData.months.find(m => m.id === monthSelect.value)); // Re-render month to reflect changes
                });
            });
        }

        // Debounce notes saving
        let notesSaveTimeout;
        drawerNotes.addEventListener('keyup', (e) => {
            clearTimeout(notesSaveTimeout);
            notesSaveTimeout = setTimeout(() => {
                updateDayNotes(day.dayNumber, e.target.value);
            }, 500);
        });

        if (markAllCompleteButton) {
            markAllCompleteButton.onclick = () => {
                markAllTasksComplete(day.dayNumber, day.tasks);
                // Re-render the drawer to update checkboxes
                renderDayDetails(day);
                // Re-render the specific day card to update its completion status
                const dayCardToUpdate = calendarGrid.querySelector(`[data-day-number="${day.dayNumber}"]`);
                if (dayCardToUpdate) {
                    const { completed, total } = calculateDayCompletion(day);
                    const completionPercentage = total > 0 ? (completed / total) * 100 : 0;
                    const completionPill = dayCardToUpdate.querySelector('.completion-pill');
                    const completionBar = dayCardToUpdate.querySelector('.completion-bar');
                    if (completionPill) completionPill.textContent = `${completed}/${total}`;
                    if (completionBar) completionBar.style.width = `${completionPercentage}%`;
                }
                updateOverallProgress(); // Update overall progress and streak
            };
        }

        // Add Personal Task
        if (addPersonalTaskButton) {
            addPersonalTaskButton.onclick = () => {
                const taskText = prompt("Enter personal task:");
                if (taskText) {
                    addPersonalTask(day.dayNumber, taskText);
                    renderDayDetails(day); // Re-render drawer to show new task
                    renderMonth(roadmapData.months.find(m => m.id === monthSelect.value)); // Re-render month to update day card
                }
            };
        }
    }

    // Function to update the overall progress ring and streak counter
    function updateOverallProgress() {
        const currentMonthId = monthSelect.value;
        const currentMonth = roadmapData.months.find(month => month.id === currentMonthId);
        if (currentMonth) {
            const { percentage } = calculateMonthCompletion(currentMonth);
            const overallStreak = calculateStreak(roadmapData);

            // Update progress ring
            const circumference = 2 * Math.PI * 18;
            if (progressRing) progressRing.style.strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
            if (progressText) progressText.textContent = `${Math.round(percentage)}%`;

            // Update streak counter
            if (streakCounter) {
                streakCounter.textContent = overallStreak.toString();
            }
        }
    }

    // Tag filtering function definitions
    function extractUniqueTags() {
        const tags = new Set();
        roadmapData.months.forEach(month => {
            month.weeks.forEach(week => {
                week.days.forEach(day => {
                    day.tags.forEach(tag => tags.add(tag));
                });
            });
        });
        return Array.from(tags).sort();
    }

    function renderTagFilters() {
        const uniqueTags = extractUniqueTags();
        if (tagFiltersContainer) {
            tagFiltersContainer.innerHTML = uniqueTags.map(tag => `
                <div class="tag-filter-item">
                    <input type="checkbox" id="tag-${tag}" value="${tag}">
                    <label for="tag-${tag}">${tag}</label>
                </div>
            `).join('');

            tagFiltersContainer.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
                checkbox.addEventListener('change', (e) => {
                    const target = e.target;
                    if (target.checked) {
                        selectedTags.push(target.value);
                    } else {
                        selectedTags = selectedTags.filter(tag => tag !== target.value);
                    }
                    filterAndRenderCalendar();
                });
            });
        }
    }

    function filterAndRenderCalendar() {
        const currentMonthId = monthSelect.value;
        const currentMonth = roadmapData.months.find(month => month.id === currentMonthId);
        if (!currentMonth) return;

        const filteredDaysInMonthGrid = generateCalendarGrid(currentMonth).map(day => {
            if (!day) return null; // Keep empty days

            let matchesTags = selectedTags.length === 0 || day.tags.some(tag => selectedTags.includes(tag));
            let matchesSearch = true;

            if (searchQuery.trim() !== '') {
                const lowerCaseSearchQuery = searchQuery.toLowerCase();
                const dayTasks = getAllTasksForDay(day);
                const taskMatches = dayTasks.some(task => task.text.toLowerCase().includes(lowerCaseSearchQuery));
                const notesMatches = day.notes?.toLowerCase().includes(lowerCaseSearchQuery) || false;
                const tagMatches = day.tags.some(tag => tag.toLowerCase().includes(lowerCaseSearchQuery));

                matchesSearch = taskMatches || notesMatches || tagMatches;
            }

            return (matchesTags && matchesSearch) ? day : null;
        });

        calendarGrid.innerHTML = ''; // Clear existing days
        filteredDaysInMonthGrid.forEach(day => {
            if (day) {
                const dayCard = renderDayCard(day);
                calendarGrid.appendChild(dayCard);
            } else {
                const emptyDayCard = document.createElement('div');
                emptyDayCard.classList.add('day-card', 'empty');
                calendarGrid.appendChild(emptyDayCard);
            }
        });
    }

    // Load progress on initial load
    loadProgress();

    // Initial render setup
    renderTagFilters();
    filterAndRenderCalendar();
    updateOverallProgress(); // Ensure overall progress is updated after rendering

    // Event Listeners
    monthSelect.addEventListener('change', () => {
        filterAndRenderCalendar();
        updateOverallProgress(); // Update overall progress when month changes
    });

    searchInput.addEventListener('keyup', (e) => {
        searchQuery = e.target.value;
        filterAndRenderCalendar();
    });

    // Listen for progress updates to re-render relevant parts of the UI
    window.addEventListener('progressUpdate', (e) => {
        const detail = e.detail;
        const dayNum = detail.dayNumber;
        const dayCardToUpdate = calendarGrid.querySelector(`[data-day-number="${dayNum}"]`);
        if (dayCardToUpdate) {
            // Find the actual day object from roadmapData to recalculate completion
            const currentMonth = roadmapData.months.find(month => month.id === monthSelect.value);
            const updatedDay = currentMonth?.weeks.flatMap(week => week.days).find(day => day.dayNumber === dayNum);

            if (updatedDay) {
                const { completed, total } = calculateDayCompletion(updatedDay);
                const completionPercentage = total > 0 ? (completed / total) * 100 : 0;
                const completionPill = dayCardToUpdate.querySelector('.completion-pill');
                const completionBar = dayCardToUpdate.querySelector('.completion-bar');
                if (completionPill) completionPill.textContent = `${completed}/${total}`;
                if (completionBar) completionBar.style.width = `${completionPercentage}%`;
            }
        }
        updateOverallProgress(); // Update overall progress and streak on any task change
    });

    window.addEventListener('notesUpdate', (e) => {
        // No direct visual update on calendar grid for notes, but good to have the event.
        console.log("Notes updated for day:", e.detail.dayNumber);
    });

    // Toast Notification
    function showToast(message, isError = false) {
        let toastContainer = document.getElementById('toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toast-container';
            document.body.appendChild(toastContainer);
        }

        const toast = document.createElement('div');
        toast.className = `toast ${isError ? 'toast-error' : 'toast-success'}`;
        toast.textContent = message;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    // Implement Import/Export/Reset functions

    // Export Data
    function exportData() {
        const dataToExport = {
            roadmap: roadmapData,
            progress: progressState,
        };
        const jsonString = JSON.stringify(dataToExport, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'dsa-roadmap-data.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Roadmap and progress exported successfully!");
    }

    // Import Data
    function importData(file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const importedContent = JSON.parse(event.target?.result);
                if (validateRoadmap(importedContent.roadmap)) {
                    // Assuming `roadmapData` is a mutable object, or we re-assign it globally.
                    // For this simple app, we'll directly modify the existing roadmapData object
                    // or handle it through re-initialization if needed.
                    // For now, let's just update the progressState and rely on roadmapData being constant.
                    // If roadmap is also meant to be importable, we'd need a more robust system.
                    // Let's focus on progress import first.

                    // For full roadmap import, we would reassign roadmapData:b
                    // Object.assign(roadmapData, importedContent.roadmap); // This is risky due to reactivity.
                    // For now, only import progress.
                    progressState = importedContent.progress || {}; // Update global progressState
                    saveProgress();
                    filterAndRenderCalendar();
                    updateOverallProgress();
                    showToast("Progress imported successfully!");
                } else {
                    showToast("Invalid roadmap data structure. Import failed.", true);
                }
            } catch (e) {
                console.error("Error importing data:", e);
                showToast("Failed to import data. Invalid JSON format.", true);
            }
        };
        reader.readAsText(file);
    }

    // Reset Progress
    function resetProgress() {
        progressState = {}; // Clear global progressState
        saveProgress();
        filterAndRenderCalendar();
        updateOverallProgress();
        showToast("All progress has been reset.");
    }

    // Event Listeners for Import/Export/Reset buttons
    const importExportButton = document.getElementById('import-export-button');
    const resetButton = document.getElementById('reset-button');
    const printButton = document.getElementById('print-button');

    if (importExportButton) {
        importExportButton.addEventListener('click', () => {
            // Prompt user for action: Export or Import
            const action = prompt("Do you want to (E)xport or (I)mport data? (Type E or I)");
            if (action?.toLowerCase() === 'e') {
                exportData();
            } else if (action?.toLowerCase() === 'i') {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = 'application/json';
                input.onchange = (e) => {
                    const files = e.target.files;
                    if (files && files.length > 0) {
                        importData(files[0]);
                    }
                };
                input.click();
            } else if (action) {
                showToast("Invalid action. Please type E for Export or I for Import.", true);
            }
        });
    }

    if (resetButton) {
        resetButton.addEventListener('click', () => {
            if (confirm("Are you sure you want to reset all progress? This action cannot be undone.")) {
                resetProgress();
            }
        });
    }

    if (printButton) {
        printButton.addEventListener('click', () => {
            window.print();
        });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === '1') {
            monthSelect.value = 'month-1';
            renderMonth(roadmapData.months[0]);
        } else if (e.key === '2') {
            monthSelect.value = 'month-2';
            renderMonth(roadmapData.months[1]);
        } else if (e.key === '3') {
            monthSelect.value = 'month-3';
            renderMonth(roadmapData.months[2]);
        } else if (e.key === '/') {
            e.preventDefault(); // Prevent typing / into search
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.focus();
            }
        }
    });

    monthSelect.addEventListener('change', () => {
        filterAndRenderCalendar();
        updateOverallProgress(); // Update overall progress when month changes
    });
});
