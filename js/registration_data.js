
/* ==================================================
   VolunteerHub - Registration Records
   ================================================== */
/*
    File        : js/registration_data.js
    Module      : Registration and Volunteer Management Support
    Contributor : AVAA NATALIA ANAK AMBIU
    Student ID  : 2026128713
    Contribution: Shared registration and volunteer data integration
*/

const registrationRecords = [
    {
        id: "REG001",
        volunteerId: "VOL001",
        eventId: "EVT001",
        date: "2026-12-01",
        status: "Approved"
    },
    {
        id: "REG002",
        volunteerId: "VOL002",
        eventId: "EVT001",
        date: "2026-12-02",
        status: "Approved"
    },
    {
        id: "REG003",
        volunteerId: "VOL003",
        eventId: "EVT001",
        date: "2026-12-03",
        status: "Approved"
    },
    {
        id: "REG004",
        volunteerId: "VOL001",
        eventId: "EVT002",
        date: "2026-12-05",
        status: "Approved"
    },
    {
        id: "REG005",
        volunteerId: "VOL001",
        eventId: "EVT004",
        date: "2026-12-10",
        status: "Approved"
    },
    {
        id: "REG006",
        volunteerId: "VOL002",
        eventId: "EVT005",
        date: "2026-12-20",
        status: "Pending"
    },
    {
        id: "REG007",
        volunteerId: "VOL003",
        eventId: "EVT006",
        date: "2026-12-19",
        status: "Rejected"
    }
];

/* Volunteer Information */

const volunteerRecords = [
    {
        id: "VOL001",
        name: "Aina binti Ahmad",
        email: "aina.ahmad@example.com",
        phone: "012-345 6789",
        shirtSize: "M",
        emergencyName: "Ahmad bin Ismail",
        emergencyPhone: "013-456 7890",
        completedEvents: 2,
        memberSince: "2026-11-20",
        profileStatus: "Incomplete"
    },
    {
        id: "VOL002",
        name: "Daniel Lim",
        email: "daniel.lim@example.com",
        phone: "012-000 0002",
        shirtSize: "L",
        emergencyName: "Lim Wei Ming",
        emergencyPhone: "012-000 0012",
        completedEvents: 1,
        memberSince: "2026-11-21",
        profileStatus: "Complete"
    },
    {
        id: "VOL003",
        name: "Farah Nadia",
        email: "farah.nadia@example.com",
        phone: "012-000 0003",
        shirtSize: "M",
        emergencyName: "Nadia Hassan",
        emergencyPhone: "012-000 0013",
        completedEvents: 0,
        memberSince: "2026-11-22",
        profileStatus: "Complete"
    }
];

/* Retrieve selected registration */

function getSelectedRegistration() {

    const params = new URLSearchParams(window.location.search);

    const id = params.get("id") || "REG006";

    return registrationRecords.find(
        registration => registration.id === id
    ) || null;

}

/* Retrieve selected volunteer */

function getVolunteerById(id) {

    return volunteerRecords.find(
        volunteer => volunteer.id === id
    ) || null;

}

/* Retrieve event information */

function getEventById(id) {

    return eventRecords.find(
        event => event.id === id
    ) || null;

}

/* Retrieve selected volunteer from URL */

function getSelectedVolunteer() {

    const params = new URLSearchParams(window.location.search);

    const id = params.get("id") || "VOL001";

    return getVolunteerById(id);

}
