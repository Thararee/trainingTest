/**
 * THEE CARS - Task Scheduler Core Application Controller
 * Tailored precisely to the booking confirmation style guidelines.
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // State Initialization
    // ==========================================================================
    let tasks = JSON.parse(localStorage.getItem('thee_tasks_list')) || [];
    let disposedTasks = JSON.parse(localStorage.getItem('thee_tasks_disposal')) || [];
    
    let currentFilter = 'all'; // 'all' | 'active' | 'completed'
    let currentPriorityFilter = 'all'; // 'all' | 'elite' | 'vip' | 'standard'

    // ==========================================================================
    // DOM Elements
    // ==========================================================================
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');
    const taskPriority = document.getElementById('task-priority');
    const taskCategory = document.getElementById('task-category');
    const taskList = document.getElementById('task-list');
    const emptyState = document.getElementById('empty-state');
    
    // Stats elements (Double bound targets in HTML)
    const statTotalElements = document.querySelectorAll('#stat-total');
    const statPendingElements = document.querySelectorAll('#stat-pending');
    const statCompletedElements = document.querySelectorAll('#stat-completed');
    const statEfficiencyElements = document.querySelectorAll('#stat-efficiency');
    
    // Filter & Action elements
    const filterTabs = document.querySelectorAll('.tab-btn[data-filter]');
    const priorityTabs = document.querySelectorAll('.tab-btn[data-priority-filter]');
    const btnClearCompleted = document.getElementById('btn-clear-completed');
    const btnScrollToAdd = document.getElementById('btn-scroll-to-add');
    
    // Disposal Log elements
    const disposalToggle = document.getElementById('disposal-toggle');
    const disposalContent = document.getElementById('disposal-content');
    const disposalChevron = document.getElementById('disposal-chevron');
    const disposalCount = document.getElementById('disposal-count');
    const disposalList = document.getElementById('disposal-list');
    
    // Toast Container
    const toastContainer = document.getElementById('toast-container');

    // ==========================================================================
    // Core Functions
    // ==========================================================================
    
    // Save to LocalStorage
    function saveState() {
        localStorage.setItem('thee_tasks_list', JSON.stringify(tasks));
        localStorage.setItem('thee_tasks_disposal', JSON.stringify(disposedTasks));
    }

    // Show Custom Premium Toast Notification
    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast-notify flex items-center gap-3 p-4 bg-white border border-outline-variant/40 rounded-xl luxury-shadow max-w-[340px] w-full border-l-4 translate-x-[120%] opacity-0`;
        
        let iconName = 'info';
        let colorClass = 'border-l-primary';
        let iconColor = 'text-primary';
        
        if (type === 'success') {
            iconName = 'check_circle';
            colorClass = 'border-l-[#126b3e]';
            iconColor = 'text-[#126b3e]';
        } else if (type === 'error') {
            iconName = 'error';
            colorClass = 'border-l-error';
            iconColor = 'text-error';
        } else if (type === 'warning') {
            iconName = 'warning';
            colorClass = 'border-l-secondary';
            iconColor = 'text-secondary';
        }
        
        toast.classList.add(colorClass);
        
        toast.innerHTML = `
            <span class="material-symbols-outlined ${iconColor} text-xl">${iconName}</span>
            <span class="text-xs font-semibold text-primary flex-grow">${message}</span>
        `;
        
        toastContainer.appendChild(toast);
        
        // Trigger reflow for slide animation
        setTimeout(() => {
            toast.style.transform = 'translateX(0)';
            toast.style.opacity = '1';
        }, 10);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            toast.style.transform = 'translateX(120%)';
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }

    // Calculate & Render Stats
    function updateStats() {
        const total = tasks.length;
        const completed = tasks.filter(t => t.completed).length;
        const pending = total - completed;
        const efficiency = total > 0 ? Math.round((completed / total) * 100) : 0;
        
        statTotalElements.forEach(el => el.textContent = `${total} Task${total !== 1 ? 's' : ''}`);
        statPendingElements.forEach(el => el.textContent = `${pending} Pending`);
        statCompletedElements.forEach(el => el.textContent = `${completed} Completed`);
        statEfficiencyElements.forEach(el => el.textContent = `${efficiency}%`);
    }

    // Render active/completed tasks list
    function renderTasks() {
        // Filter tasks according to selected tabs
        let filtered = tasks;
        
        // 1. Completion filter
        if (currentFilter === 'active') {
            filtered = filtered.filter(t => !t.completed);
        } else if (currentFilter === 'completed') {
            filtered = filtered.filter(t => t.completed);
        }
        
        // 2. Priority tier filter
        if (currentPriorityFilter !== 'all') {
            filtered = filtered.filter(t => t.priority === currentPriorityFilter);
        }
        
        // Update empty state view
        if (filtered.length === 0) {
            emptyState.style.display = 'flex';
            taskList.style.display = 'none';
        } else {
            emptyState.style.display = 'none';
            taskList.style.display = 'flex';
        }
        
        taskList.innerHTML = '';
        
        filtered.forEach(task => {
            const card = document.createElement('div');
            card.className = `bg-surface-container-low p-stack-lg rounded-xl border border-outline-variant/30 luxury-shadow flex items-center justify-between gap-6 transition-all duration-300 hover:border-outline-variant hover:translate-y-[-2px] relative overflow-hidden`;
            card.dataset.id = task.id;
            
            // Priority bar color mapping
            let barColor = 'bg-outline';
            if (task.completed) {
                barColor = 'bg-[#126b3e]';
            } else if (task.priority === 'elite') {
                barColor = 'bg-secondary';
            } else if (task.priority === 'vip') {
                barColor = 'bg-primary';
            }
            
            let badgeStyle = 'bg-surface-container-highest text-outline';
            if (task.priority === 'elite') {
                badgeStyle = 'bg-secondary-container text-on-secondary-container';
            } else if (task.priority === 'vip') {
                badgeStyle = 'bg-primary-fixed-dim text-on-primary-fixed-variant';
            }

            card.innerHTML = `
                <div class="absolute left-0 top-0 h-full w-1.5 ${barColor}"></div>
                <div class="flex items-center gap-4 flex-grow pl-2">
                    <button class="custom-checkbox ${task.completed ? 'checked' : ''}" aria-label="Toggle complete state">
                        <span class="material-symbols-outlined">done</span>
                    </button>
                    <div class="flex flex-col gap-1">
                        <p class="font-headline-md ${task.completed ? 'line-through text-outline opacity-60' : 'text-primary'} text-lg font-semibold transition-all duration-300 task-text">${escapeHTML(task.text)}</p>
                        <div class="flex flex-wrap gap-2 text-xs">
                            <span class="px-2 py-0.5 rounded font-semibold text-[10px] uppercase tracking-wider ${badgeStyle}" data-i18n="priority_${task.priority}">${task.priority}</span>
                            <span class="px-2 py-0.5 rounded font-semibold text-[10px] uppercase tracking-wider bg-surface-container-highest text-outline border border-outline-variant/30" data-i18n="category_${task.category}">${task.category}</span>
                        </div>
                    </div>
                </div>
                <div class="flex gap-2 action-panel">
                    <button class="btn-edit p-2 hover:bg-surface-container-high rounded text-outline hover:text-primary transition-all duration-200" aria-label="Edit task">
                        <span class="material-symbols-outlined text-xl">edit</span>
                    </button>
                    <button class="btn-delete p-2 hover:bg-error-container rounded text-outline hover:text-error transition-all duration-200" aria-label="Delete task">
                        <span class="material-symbols-outlined text-xl">delete</span>
                    </button>
                </div>
            `;
            
            // Toggle completed
            card.querySelector('.custom-checkbox').addEventListener('click', () => toggleTask(task.id));
            
            // Delete task
            card.querySelector('.btn-delete').addEventListener('click', () => deleteTask(task.id));
            
            // Edit task
            card.querySelector('.btn-edit').addEventListener('click', () => editTask(task.id, card));
            
            taskList.appendChild(card);
        });

        if (window.applyTranslations) {
            window.applyTranslations(localStorage.getItem('thee_cars_lang') || 'th');
        }
    }

    // Render Disposal Recovery Log
    function renderDisposal() {
        disposalCount.textContent = disposedTasks.length;
        disposalList.innerHTML = '';
        
        if (disposedTasks.length === 0) {
            disposalList.innerHTML = '<p class="text-xs text-outline text-center py-4">No disposed items logged.</p>';
            return;
        }
        
        disposedTasks.forEach(task => {
            const item = document.createElement('div');
            item.className = 'flex justify-between items-center py-2.5 border-b border-outline-variant/20 last:border-b-0';
            item.innerHTML = `
                <div class="flex flex-col">
                    <span class="line-through text-sm text-outline font-medium">${escapeHTML(task.text)}</span>
                    <span class="text-[10px] text-outline opacity-75">Disposed: ${task.deletedAt} • <span data-i18n="priority_${task.priority}">${task.priority.toUpperCase()}</span></span>
                </div>
                <button class="text-xs font-semibold border-2 border-primary text-primary px-3 py-1.5 rounded hover:bg-primary/5 active:scale-95 transition-all flex items-center gap-1 btn-restore">
                    <span class="material-symbols-outlined text-xs">replay</span>
                    RESTORE
                </button>
            `;
            
            item.querySelector('.btn-restore').addEventListener('click', () => restoreTask(task.id));
            disposalList.appendChild(item);
        });

        if (window.applyTranslations) {
            window.applyTranslations(localStorage.getItem('thee_cars_lang') || 'th');
        }
    }

    // Add Task Handler
    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const text = taskInput.value.trim();
        const priority = taskPriority.value;
        const category = taskCategory.value;
        
        // Validation: Empty
        if (!text) {
            showToast('Unable to schedule empty run protocol.', 'error');
            return;
        }
        
        // Validation: Duplicate
        const isDuplicate = tasks.some(t => t.text.toLowerCase() === text.toLowerCase());
        if (isDuplicate) {
            showToast('Duplicate run log detected. Please refine the schedule.', 'warning');
            return;
        }
        
        const newTask = {
            id: Date.now().toString(),
            text: text,
            priority: priority,
            category: category,
            completed: false
        };
        
        tasks.unshift(newTask);
        saveState();
        updateStats();
        renderTasks();
        
        taskInput.value = '';
        showToast('Task deployed to active scheduler successfully.', 'success');
    });

    // Toggle Task Complete State
    function toggleTask(id) {
        tasks = tasks.map(task => {
            if (task.id === id) {
                const nextState = !task.completed;
                showToast(
                    nextState ? 'Task sequence completed successfully.' : 'Task status reverted to active service.', 
                    nextState ? 'success' : 'info'
                );
                return { ...task, completed: nextState };
            }
            return task;
        });
        
        saveState();
        updateStats();
        renderTasks();
    }

    // Move Task to Disposal (recovery queue)
    function deleteTask(id) {
        const taskToDelete = tasks.find(t => t.id === id);
        if (!taskToDelete) return;
        
        // Add to disposal
        const deletedTask = {
            ...taskToDelete,
            deletedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        disposedTasks.unshift(deletedTask);
        
        // Remove from active
        tasks = tasks.filter(t => t.id !== id);
        
        saveState();
        updateStats();
        renderTasks();
        renderDisposal();
        
        showToast('Task logged to Disposal Queue.', 'warning');
    }

    // Restore Task from Disposal Queue
    function restoreTask(id) {
        const taskToRestore = disposedTasks.find(t => t.id === id);
        if (!taskToRestore) return;
        
        const { deletedAt, ...cleanTask } = taskToRestore;
        
        tasks.push(cleanTask);
        disposedTasks = disposedTasks.filter(t => t.id !== id);
        
        saveState();
        updateStats();
        renderTasks();
        renderDisposal();
        
        showToast('Task recovered & deployed to active schedule.', 'success');
    }

    // Edit Task Inline
    function editTask(id, cardElement) {
        const task = tasks.find(t => t.id === id);
        if (!task) return;
        
        const detailsContainer = cardElement.querySelector('.task-left > div');
        const textElement = cardElement.querySelector('.task-text');
        const badgeMeta = cardElement.querySelector('.task-meta');
        const customCheckbox = cardElement.querySelector('.custom-checkbox');
        const actionPanel = cardElement.querySelector('.action-panel');
        
        // Hide standard view controls
        customCheckbox.style.display = 'none';
        actionPanel.style.display = 'none';
        if (badgeMeta) badgeMeta.style.display = 'none';
        
        const editWrapper = document.createElement('div');
        editWrapper.className = 'flex gap-2 w-full mt-1 edit-wrapper';
        
        const editInput = document.createElement('input');
        editInput.type = 'text';
        editInput.value = task.text;
        editInput.className = 'h-9 px-3 border border-outline-variant/60 rounded flex-grow text-sm outline-none focus:border-primary';
        
        const btnSave = document.createElement('button');
        btnSave.className = 'bg-primary text-white px-3.5 py-1 rounded text-xs hover:brightness-110 active:scale-95 transition-all flex items-center justify-center';
        btnSave.innerHTML = '<span class="material-symbols-outlined text-base">save</span>';
        
        const btnCancel = document.createElement('button');
        btnCancel.className = 'border border-outline text-outline px-3.5 py-1 rounded text-xs hover:bg-surface-container-low active:scale-95 transition-all flex items-center justify-center';
        btnCancel.innerHTML = '<span class="material-symbols-outlined text-base">cancel</span>';
        
        editWrapper.appendChild(editInput);
        editWrapper.appendChild(btnSave);
        editWrapper.appendChild(btnCancel);
        
        textElement.style.display = 'none';
        detailsContainer.appendChild(editWrapper);
        editInput.focus();
        
        // Save handler
        const saveEdit = () => {
            const newText = editInput.value.trim();
            if (!newText) {
                showToast('Task content cannot be empty.', 'error');
                return;
            }
            
            const isDuplicate = tasks.some(t => t.id !== id && t.text.toLowerCase() === newText.toLowerCase());
            if (isDuplicate) {
                showToast('A task with this description already exists.', 'warning');
                return;
            }
            
            task.text = newText;
            saveState();
            renderTasks();
            showToast('Task description updated.', 'success');
        };
        
        btnSave.addEventListener('click', saveEdit);
        editInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') saveEdit();
        });
        
        // Cancel handler
        btnCancel.addEventListener('click', () => {
            renderTasks();
        });
    }

    // Clear All Completed tasks
    btnClearCompleted.addEventListener('click', () => {
        const completed = tasks.filter(t => t.completed);
        if (completed.length === 0) {
            showToast('No completed tasks found in list.', 'info');
            return;
        }
        
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        completed.forEach(task => {
            disposedTasks.unshift({
                ...task,
                deletedAt: timestamp
            });
        });
        
        tasks = tasks.filter(t => !t.completed);
        
        saveState();
        updateStats();
        renderTasks();
        renderDisposal();
        
        showToast('All completed runs moved to recovery queue.', 'warning');
    });

    // ==========================================================================
    // UI Event Listeners
    // ==========================================================================
    
    // Active/Completed filter tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => {
                t.classList.remove('bg-white', 'text-primary', 'shadow-sm');
                t.classList.add('text-outline');
            });
            tab.classList.add('bg-white', 'text-primary', 'shadow-sm');
            tab.classList.remove('text-outline');
            
            currentFilter = tab.dataset.filter;
            renderTasks();
        });
    });
    
    // Priority filter tabs
    priorityTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            priorityTabs.forEach(t => {
                t.classList.remove('bg-white', 'text-primary', 'shadow-sm');
                t.classList.add('text-outline');
            });
            tab.classList.add('bg-white', 'text-primary', 'shadow-sm');
            tab.classList.remove('text-outline');
            
            currentPriorityFilter = tab.dataset.priorityFilter;
            renderTasks();
        });
    });

    // Expand/Collapse Disposal Queue Accordion
    disposalToggle.addEventListener('click', () => {
        const isExpanded = disposalContent.style.maxHeight && disposalContent.style.maxHeight !== '0px';
        
        if (isExpanded) {
            disposalContent.style.maxHeight = '0px';
            disposalChevron.style.transform = 'rotate(0deg)';
        } else {
            disposalContent.style.maxHeight = '400px';
            disposalChevron.style.transform = 'rotate(180deg)';
        }
    });

    // Scroll to input focus handler
    btnScrollToAdd.addEventListener('click', () => {
        taskInput.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => taskInput.focus(), 600);
    });

    // Helper: Escapes HTML strings to prevent XSS
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    // ==========================================================================
    // Micro-interactions for static buttons (mouseDown compression effect)
    // ==========================================================================
    document.querySelectorAll('button, .tab-btn').forEach(btn => {
        btn.addEventListener('mousedown', () => btn.classList.add('scale-95'));
        btn.addEventListener('mouseup', () => btn.classList.remove('scale-95'));
        btn.addEventListener('mouseleave', () => btn.classList.remove('scale-95'));
    });

    // Listen for global language switch events
    document.addEventListener('languageChanged', (e) => {
        updateStats();
        renderTasks();
        renderDisposal();
    });

    // ==========================================================================
    // Application Bootstrapping
    // ==========================================================================
    updateStats();
    renderTasks();
    renderDisposal();
});
