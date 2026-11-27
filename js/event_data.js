
/* ==================================================
   VolunteerHub - Event Records
   ================================================== */
/*
    File        : js/event_data.js
    Module      : Event Management Support
    Contributor : AVAA NATALIA ANAK AMBIU
    Student ID  : 2026128713
    Contribution: Shared event data and navigation integration
*/

const eventRecords = [
    {
        id: "EVT001",
        name: "Beach Cleanup",
        category: "Environment",
        date: "2026-12-12",
        start: "08:00",
        end: "12:00",
        location: "Pantai Morib, Selangor",
        approved: 18,
        capacity: 30,
        pending: 0,
        status: "Closed",
        description:
            "Join the beach cleanup programme to collect litter, protect marine life and maintain a clean coastal environment."
    },
    {
        id: "EVT002",
        name: "Food Bank Drive",
        category: "Community",
        date: "2026-12-14",
        start: "09:00",
        end: "13:00",
        location: "Dewan Seri Setia, Shah Alam",
        approved: 10,
        capacity: 20,
        pending: 0,
        status: "Closed",
        description:
            "Assist with sorting, packing and distributing food donations to individuals and families in need."
    },
    {
        id: "EVT003",
        name: "First Aid Workshop",
        category: "Health",
        date: "2026-12-18",
        start: "14:00",
        end: "17:00",
        location: "Pusat Komuniti Seksyen 7",
        approved: 25,
        capacity: 25,
        pending: 0,
        status: "Closed",
        description:
            "Participate in a first aid workshop covering basic emergency response and essential safety procedures."
    },
    {
        id: "EVT004",
        name: "Reading Buddies",
        category: "Education",
        date: "2026-12-20",
        start: "10:00",
        end: "12:00",
        location: "Perpustakaan Awam Shah Alam",
        approved: 4,
        capacity: 15,
        pending: 0,
        status: "Closed",
        description:
            "Support children's literacy through guided reading activities, storytelling and educational games."
    },
    {
        id: "EVT005",
        name: "Tree Planting Day",
        category: "Environment",
        date: "2026-12-27",
        start: "07:30",
        end: "11:30",
        location: "Taman Botani Shah Alam",
        approved: 12,
        capacity: 40,
        pending: 1,
        status: "Open",
        description:
            "Assist with planting trees and maintaining green spaces to support environmental conservation."
    },
    {
        id: "EVT006",
        name: "Elderly Home Visit",
        category: "Community",
        date: "2027-01-03",
        start: "15:00",
        end: "18:00",
        location: "Rumah Orang Tua Seri Kenangan",
        approved: 8,
        capacity: 10,
        pending: 0,
        status: "Open",
        description:
            "Spend time with elderly residents through recreational activities, conversations and community support."
    }
];

/* Retrieve the selected event */

function getSelectedEvent() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || "EVT001";

    return eventRecords.find(event => event.id === id) || null;
}

/* Format date */

function formatEventDate(date) {
    return new Date(date + "T00:00:00").toLocaleDateString(
        "en-GB",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );
}

/* Format time */

function formatEventTime(time) {
    const parts = time.split(":");
    const hours = Number(parts[0]);
    const minutes = parts[1];
    const period = hours >= 12 ? "PM" : "AM";
    const displayHour = hours % 12 || 12;

    return displayHour + ":" + minutes + " " + period;
}

/* Shared admin navigation */

function loadAdminNavigation() {

    document.getElementById("admin-navigation").outerHTML = `

        <a class="skip-link" href="#main-content">
            Skip to main content
        </a>

        <input type="checkbox" id="nav-toggle"
               class="nav-toggle"
               aria-label="Toggle navigation menu">

        <header class="mobile-bar">

            <label for="nav-toggle" class="nav-burger">
                <i class="fa-solid fa-bars"></i>
            </label>

            <a href="admin_dashboard.html" class="logo">

                <span class="logo-mark" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="20" height="20"
                         fill="none" stroke="currentColor"
                         stroke-width="2" stroke-linecap="round"
                         stroke-linejoin="round">
                        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>
                    </svg>
                </span>

                <span class="logo-text">VolunteerHub</span>

            </a>

        </header>

        <label for="nav-toggle" class="nav-overlay"></label>

        <aside class="sidebar" aria-label="Admin sidebar">

            <div class="sidebar-brand">

                <a href="admin_dashboard.html" class="logo">

                    <span class="logo-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="20" height="20"
                             fill="none" stroke="currentColor"
                             stroke-width="2" stroke-linecap="round"
                             stroke-linejoin="round">
                            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>
                        </svg>
                    </span>

                    <span class="logo-text">VolunteerHub</span>

                </a>

                <label for="nav-toggle" class="sidebar-close">
                    <i class="fa-solid fa-xmark"></i>
                </label>

            </div>

            <nav class="sidebar-nav">

                <p class="nav-label">Main menu</p>

                <ul class="nav-list">

                    <li>
                        <a href="admin_dashboard.html" class="nav-link">
                            <i class="fa-solid fa-table-columns nav-icon"></i>
                            <span>Dashboard</span>
                        </a>
                    </li>

                    <li>
                        <a href="event_list.html"
                           class="nav-link is-active"
                           aria-current="page">
                            <i class="fa-solid fa-calendar-days nav-icon"></i>
                            <span>Events</span>
                        </a>
                    </li>

                    <li>
                        <a href="registration_list.html" class="nav-link">
                            <i class="fa-solid fa-clipboard-list nav-icon"></i>
                            <span>Registrations</span>
                        </a>
                    </li>

                    <li>
                        <a href="volunteer_list.html" class="nav-link">
                            <i class="fa-solid fa-users nav-icon"></i>
                            <span>Volunteers</span>
                        </a>
                    </li>

                    <li>
                        <a href="attendance_list.html" class="nav-link">
                            <i class="fa-solid fa-user-check nav-icon"></i>
                            <span>Attendance</span>
                        </a>
                    </li>

                </ul>

            </nav>

            <div class="sidebar-profile">

                <div class="profile-card"
                     aria-label="Administrator account">

                    <span class="profile-avatar">
                        <i class="fa-solid fa-user"></i>
                    </span>

                    <span class="profile-info">
                        <span class="profile-name">Admin User</span>
                        <span class="profile-role">Admin</span>
                    </span>

                </div>

                <a href="login.html" class="logout-link">
                    <i class="fa-solid fa-right-from-bracket"></i>
                    <span>Logout</span>
                </a>

            </div>

        </aside>
    `;
}

/* Display an error if an invalid event ID is used */

function showEventNotFound() {

    document.getElementById("main-content").innerHTML = `
        <section class="card">
            <h1 class="page-title">Event Not Found</h1>
            <p class="page-subtitle">
                The selected event could not be found.
            </p>
            <div class="btn-row" style="margin-top:20px;">
                <a href="event_list.html" class="btn btn-primary">
                    Back to Events
                </a>
            </div>
        </section>
    `;
}
