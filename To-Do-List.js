// To-Do List JavaScript Functions
// Complete DOM Manipulation Implementation

class TodoApp {
  constructor() {
    // Array of sticky note color classes
    this.taskColors = ['task-yellow', 'task-pink', 'task-blue', 'task-green', 'task-purple', 'task-orange'];
    this.colorIndex = 0;
    
    // Initialize the app when DOM is loaded
    this.init();
  }

  init() {
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setupEventListeners());
    } else {
      this.setupEventListeners();
    }
  }

  setupEventListeners() {
    // Get DOM elements
    this.taskInput = document.getElementById('taskInput');
    this.addTaskBtn = document.getElementById('addTaskBtn');
    this.taskList = document.getElementById('taskList');

    // Add event listeners using DOM manipulation
    if (this.addTaskBtn) {
      this.addTaskBtn.addEventListener('click', () => this.addTask());
    }

    if (this.taskInput) {
      // Enter key support
      this.taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
          this.addTask();
        }
      });
      
      // Focus on input when page loads
      this.taskInput.focus();
    }

    // Global keyboard shortcuts
    document.addEventListener('keydown', (event) => {
      // Ctrl/Cmd + Enter to add task quickly
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        if (document.activeElement !== this.taskInput) {
          this.taskInput.focus();
        } else {
          this.addTask();
        }
      }
    });
  }

  addTask() {
    const taskText = this.taskInput.value.trim();
    
    // Validate input
    if (taskText === "") {
      this.showNotification("Please enter a task!", "warning");
      return;
    }

    // Remove empty state if it exists
    this.removeEmptyState();

    // Create task item with DOM manipulation
    const taskItem = this.createTaskElement(taskText);
    
    // Add to task list with animation
    this.taskList.appendChild(taskItem);
    this.animateTaskIn(taskItem);

    // Clear input and show success
    this.taskInput.value = "";
    this.taskInput.focus();
    this.showNotification("Task added successfully! 🎉", "success");
  }

  createTaskElement(taskText) {
    // Create main task container
    const taskItem = document.createElement('div');
    taskItem.className = `task-item ${this.taskColors[this.colorIndex]}`;
    this.colorIndex = (this.colorIndex + 1) % this.taskColors.length;

    // Create task content container
    const taskContainer = document.createElement('div');
    taskContainer.className = 'd-flex justify-content-between align-items-center';

    // Create task content
    const taskContent = document.createElement('div');
    taskContent.className = 'task-content flex-grow-1';
    
    const taskTextSpan = document.createElement('span');
    taskTextSpan.className = 'task-text';
    taskTextSpan.textContent = taskText;
    
    taskContent.appendChild(taskTextSpan);

    // Create task actions container
    const taskActions = document.createElement('div');
    taskActions.className = 'task-actions';

    // Create action buttons
    const completeBtn = this.createActionButton('✓', 'btn-success', 'Complete', () => {
      this.toggleComplete(taskItem, completeBtn);
    });

    const editBtn = this.createActionButton('✎', 'btn-warning', 'Edit', () => {
      this.editTask(taskTextSpan);
    });

    const deleteBtn = this.createActionButton('✕', 'btn-danger', 'Delete', () => {
      this.deleteTask(taskItem);
    });

    // Append buttons to actions
    taskActions.appendChild(completeBtn);
    taskActions.appendChild(editBtn);
    taskActions.appendChild(deleteBtn);

    // Assemble task item
    taskContainer.appendChild(taskContent);
    taskContainer.appendChild(taskActions);
    taskItem.appendChild(taskContainer);

    return taskItem;
  }

  createActionButton(text, btnClass, title, clickHandler) {
    const button = document.createElement('button');
    button.className = `btn ${btnClass} btn-task btn-sm`;
    button.innerHTML = text;
    button.title = title;
    button.addEventListener('click', clickHandler);
    return button;
  }

  toggleComplete(taskItem, button) {
    if (taskItem.classList.contains("completed")) {
      // Mark as incomplete
      taskItem.classList.remove("completed");
      button.innerHTML = "✓";
      button.className = "btn btn-success btn-task btn-sm";
      this.showNotification("Task marked as incomplete", "info");
    } else {
      // Mark as complete
      taskItem.classList.add("completed");
      button.innerHTML = "↻";
      button.className = "btn btn-secondary btn-task btn-sm";
      this.showNotification("Great job! Task completed! 🎊", "success");
    }
  }

  editTask(taskTextElement) {
    const currentText = taskTextElement.textContent;
    const newText = prompt("Edit your task:", currentText);
    
    if (newText !== null && newText.trim() !== "") {
      taskTextElement.textContent = newText.trim();
      this.showNotification("Task updated successfully!", "info");
    }
  }

  deleteTask(taskItem) {
    const taskText = taskItem.querySelector('.task-text').textContent;
    
    if (confirm(`Are you sure you want to delete "${taskText}"?`)) {
      // Animate out
      taskItem.style.transition = 'all 0.3s ease';
      taskItem.style.opacity = '0';
      taskItem.style.transform = 'translateX(-100%)';
      
      setTimeout(() => {
        if (taskItem.parentNode) {
          taskItem.parentNode.removeChild(taskItem);
        }
        this.checkEmptyState();
        this.showNotification("Task deleted", "warning");
      }, 300);
    }
  }

  animateTaskIn(taskItem) {
    // Initial state for animation
    taskItem.style.opacity = '0';
    taskItem.style.transform = 'translateY(20px)';
    taskItem.style.transition = 'all 0.3s ease';
    
    // Trigger animation
    requestAnimationFrame(() => {
      taskItem.style.opacity = '1';
      taskItem.style.transform = 'translateY(0)';
    });
  }

  removeEmptyState() {
    const emptyState = this.taskList.querySelector(".empty-state");
    if (emptyState) {
      emptyState.parentNode.removeChild(emptyState);
    }
  }

  checkEmptyState() {
    if (this.taskList.children.length === 0) {
      const emptyState = document.createElement("div");
      emptyState.className = "empty-state";
      
      const emptyText = document.createElement("p");
      emptyText.textContent = "No tasks yet. Add one above to get started! ✨";
      
      emptyState.appendChild(emptyText);
      this.taskList.appendChild(emptyState);
    }
  }

  showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed`;
    notification.style.cssText = `
      top: 20px; 
      right: 20px; 
      z-index: 1050; 
      min-width: 250px;
      opacity: 0;
      transform: translateX(100%);
      transition: all 0.3s ease;
    `;

    // Create notification content
    const notificationContent = document.createElement('div');
    notificationContent.className = 'd-flex align-items-center';

    const messageSpan = document.createElement('span');
    messageSpan.textContent = message;

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn-close ms-auto';
    closeBtn.addEventListener('click', () => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    });

    notificationContent.appendChild(messageSpan);
    notificationContent.appendChild(closeBtn);
    notification.appendChild(notificationContent);
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
          if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
          }
        }, 300);
      }
    }, 3000);
  }

  // Utility methods
  clearAllTasks() {
    if (confirm("Are you sure you want to clear all tasks? This cannot be undone.")) {
      // Remove all children
      while (this.taskList.firstChild) {
        this.taskList.removeChild(this.taskList.firstChild);
      }
      this.checkEmptyState();
      this.showNotification("All tasks cleared", "warning");
    }
  }

  getTaskStats() {
    const allTasks = this.taskList.querySelectorAll(".task-item");
    const completedTasks = this.taskList.querySelectorAll(".task-item.completed");
    
    return {
      total: allTasks.length,
      completed: completedTasks.length,
      remaining: allTasks.length - completedTasks.length
    };
  }

  // Export methods to global scope for console access
  exportGlobalMethods() {
    window.clearAllTasks = () => this.clearAllTasks();
    window.getTaskStats = () => this.getTaskStats();
  }
}

// Initialize the Todo App
const todoApp = new TodoApp();

// Export some methods globally for console access
todoApp.exportGlobalMethods();