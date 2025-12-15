document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Data/Elements
    document.body.classList.add('loaded'); // CSS Fade-in
    
    const activityForm = document.getElementById('activity-form');
    const activityListContainer = document.getElementById('activity-list');
    const openCountSpan = document.getElementById('open-count');
    const noActivitiesMessage = document.getElementById('no-activities');
    const statusFilter = document.getElementById('status-filter');

    let activities = []; // Array to store all activity objects

    // --- Core Functions ---

    // 2. Load Activities (Simulate fetching from local storage/backend)
    function loadActivities() {
        // In a real app, this would be an API GET call. For the demo, we use a default list.
        activities = [
            {
                id: 1,
                type: 'Call',
                client: 'Vijay K. @ TechSolutions',
                date: '2025-12-14T10:30',
                subject: 'Follow-up on Q4 pricing proposal',
                details: 'Discussed discounts; client requesting 10% reduction. Needs Manager approval before accepting.',
                isClosed: false
            },
            {
                id: 2,
                type: 'Meeting',
                client: 'Priya S. @ DataMetrics',
                date: '2025-12-13T14:00',
                subject: 'Initial discovery meeting',
                details: 'Pitched CRM features, focused on activity tracking utility. Client seemed keen on Python integration capability.',
                isClosed: true
            },
            {
                id: 3,
                type: 'Email',
                client: 'Manager',
                date: '2025-12-15T09:00',
                subject: 'Q4 Performance Review scheduled',
                details: 'Confirmation email for performance review next Friday.',
                isClosed: false
            }
        ];
        renderActivities();
    }
    
    // 3. Render Activities to the DOM
    function renderActivities() {
        const filterValue = statusFilter.value;
        
        let filteredActivities = activities;
        if (filterValue === 'open') {
            filteredActivities = activities.filter(a => !a.isClosed);
        } else if (filterValue === 'closed') {
            filteredActivities = activities.filter(a => a.isClosed);
        }
        
        activityListContainer.innerHTML = ''; // Clear previous list

        if (filteredActivities.length === 0) {
            noActivitiesMessage.textContent = filterValue === 'open' 
                ? 'No open activities found. Everything is up to date!'
                : 'No activities matching the filter.';
            noActivitiesMessage.style.display = 'block';
        } else {
            noActivitiesMessage.style.display = 'none';

            // Sort by Date (newest first)
            filteredActivities.sort((a, b) => new Date(b.date) - new Date(a.date));

            filteredActivities.forEach(activity => {
                const item = createActivityElement(activity);
                activityListContainer.appendChild(item);
            });
        }
        
        // Update open count
        const openCount = activities.filter(a => !a.isClosed).length;
        openCountSpan.textContent = openCount;
    }

    // 4. Create single Activity HTML element
    function createActivityElement(activity) {
        const item = document.createElement('div');
        item.classList.add('activity-item', `activity-${activity.isClosed ? 'closed' : 'open'}`);
        
        // Format date nicely
        const formattedDate = new Date(activity.date).toLocaleString('en-US', {
            year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });

        const statusText = activity.isClosed ? 'CLOSED' : 'OPEN';

        item.innerHTML = `
            <div class="activity-content">
                <div class="activity-header">
                    <h4>
                        <span class="activity-type-tag type-${activity.type}">${activity.type.toUpperCase()}</span> 
                        ${activity.subject}
                    </h4>
                    <span class="status-tag status-${statusText.toLowerCase()}">${statusText}</span>
                </div>
                <div class="activity-meta">
                    <i class="fas fa-user-circle"></i> ${activity.client} | 
                    <i class="fas fa-calendar-alt"></i> ${formattedDate}
                </div>
                <p class="activity-details">${activity.details || 'No detailed notes provided.'}</p>
            </div>
            <div class="activity-actions">
                ${!activity.isClosed ? 
                    `<button class="btn btn-secondary toggle-status-btn" data-id="${activity.id}">
                        <i class="fas fa-check"></i> Mark Closed
                    </button>` : 
                    `<button class="btn btn-secondary toggle-status-btn" data-id="${activity.id}" disabled>
                        Closed
                    </button>`
                }
            </div>
        `;
        
        // Add event listener to the status button
        if (!activity.isClosed) {
            item.querySelector('.toggle-status-btn').addEventListener('click', toggleActivityStatus);
        }

        return item;
    }
    
    // 5. Handle Form Submission
    function handleFormSubmit(e) {
        e.preventDefault();
        
        // Collect form data
        const newActivity = {
            id: Date.now(), // Use timestamp as unique ID (for demo)
            type: document.getElementById('type').value,
            client: document.getElementById('client').value,
            date: document.getElementById('date').value,
            subject: document.getElementById('subject').value,
            details: document.getElementById('details').value,
            isClosed: false
        };

        if (!newActivity.date || !newActivity.subject || !newActivity.client) {
            alert("Please fill in all required fields (Client, Date, Subject).");
            return;
        }

        // Add to the main array (simulating a backend POST request)
        activities.push(newActivity);

        // Clear and re-render the list
        activityForm.reset();
        renderActivities();
        
        // Show success message (optional)
        alert(`New ${newActivity.type} logged successfully!`);
    }

    // 6. Handle Status Toggle
    function toggleActivityStatus(e) {
        const id = parseInt(e.target.dataset.id);
        const activity = activities.find(a => a.id === id);

        if (activity) {
            // In a real app, this is a PATCH request to update the status in the backend
            activity.isClosed = !activity.isClosed; 
            alert(`Activity ${id} marked as Closed.`);
            renderActivities(); // Re-render the list to reflect the change
        }
    }


    // --- Initialization & Event Listeners ---
    
    loadActivities();
    
    activityForm.addEventListener('submit', handleFormSubmit);
    statusFilter.addEventListener('change', renderActivities);
});