"use strict";

/*=========================================================
                    PAGE ELEMENTS
=========================================================*/

const greetingText = document.getElementById("greetingText");
const usernameprofile = document.getElementById("usernameprofile");
const userNametop = document.getElementById("userNametop");
const dashboardProfileImage = document.getElementById("dashboardProfileImage");
const currentDate = document.getElementById("currentDate");
const currentTime = document.getElementById("currentTime");
const todayMedicines = document.getElementById("todayMedicines");
const summaryMedicines = document.getElementById("summaryMedicines");
const upcomingReminder = document.getElementById("upcomingReminder");
const adherenceRate = document.getElementById("adherenceRate");
const progressValue = document.getElementById("progressValue");
const progressCircle = document.getElementById("progressCircle");
const summaryReminder = document.getElementById("summaryReminder");
const nextMedicineName = document.getElementById("nextMedicineName");
const nextMedicineTime = document.getElementById("nextMedicineTime");

/*=========================================================
                    SMALL HELPERS
=========================================================*/

function setDashboardText(element, value) {
    if (element) element.textContent = value;
}

function timeToMinutes(time) {
    if (!/^\d{2}:\d{2}$/.test(time || "")) return Number.POSITIVE_INFINITY;

    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
}

function getNextItemByTime(items) {
    if (!items.length) return null;

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const sorted = [...items].sort(
        (a, b) => timeToMinutes(a.time) - timeToMinutes(b.time)
    );

    return sorted.find(item => timeToMinutes(item.time) >= currentMinutes) || sorted[0];
}

function getNextPendingMedicine() {
    const medicines = getMedicines().filter(
        medicine => medicine.status === "Pending"
    );

    return getNextItemByTime(medicines);
}

function getNextActiveReminder() {
    const reminders = getReminders().filter(
        reminder => reminder.status === "Active"
    );

    return getNextItemByTime(reminders);
}

/*=========================================================
                DATE / TIME / GREETING
=========================================================*/

function updateDateTime() {
    const now = new Date();

    setDashboardText(
        currentDate,
        now.toLocaleDateString("en-US", {
            weekday: "long",
            day: "numeric",
            month: "short",
            year: "numeric"
        })
    );

    setDashboardText(
        currentTime,
        now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit"
        })
    );
}

function updateGreeting() {
    const hour = new Date().getHours();
    let greeting = "Good Evening";

    if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 18) {
        greeting = "Good Afternoon";
    }

    setDashboardText(greetingText, greeting);
}

/*=========================================================
                    LOAD PROFILE
=========================================================*/

function loadProfile() {
    const profile = getProfile();
    const image = getProfileImage();
    const fullName = profile.fullName || "User";

    setDashboardText(usernameprofile, fullName);
    setDashboardText(userNametop, fullName);

    if (dashboardProfileImage && image) {
        dashboardProfileImage.src = image;
    }
}

/*=========================================================
                DASHBOARD STATISTICS
=========================================================*/

function loadDashboardMedicines() {
    const medicines = getMedicines();
    const total = medicines.length;
    const taken = medicines.filter(
        medicine => medicine.status === "Taken"
    ).length;

    const percentage = total > 0 ? Math.round((taken / total) * 100) : 0;

    setDashboardText(todayMedicines, total);
    setDashboardText(summaryMedicines, total);
    setDashboardText(adherenceRate, `${percentage}%`);
    setDashboardText(progressValue, `${percentage}%`);
}

/*=========================================================
                    PROGRESS CIRCLE
=========================================================*/

function updateProgressCircle() {
    if (!progressCircle) return;

    const medicines = getMedicines();
    const total = medicines.length;
    const taken = medicines.filter(
        medicine => medicine.status === "Taken"
    ).length;
    const percentage = total > 0 ? (taken / total) * 100 : 0;

    const radius = Number(progressCircle.getAttribute("r")) || 65;
    const circumference = 2 * Math.PI * radius;

    progressCircle.style.strokeDasharray = `${circumference}`;
    progressCircle.style.strokeDashoffset = `${
        circumference - (percentage / 100) * circumference
    }`;
}

/*=========================================================
                    UPCOMING REMINDER
=========================================================*/

function loadUpcomingReminder() {
    const reminder = getNextActiveReminder();
    const fallbackMedicine = getNextPendingMedicine();
    const nextTime = reminder?.time || fallbackMedicine?.time || "None";

    setDashboardText(upcomingReminder, nextTime);
    setDashboardText(
        summaryReminder,
        nextTime === "None" ? "No Reminder" : nextTime
    );
}

/*=========================================================
                    TODAY'S MEDICINES
=========================================================*/

function loadTodayMedicines() {
    const medicines = getMedicines();

    const cards = [1, 2, 3].map(number => ({
        name: document.getElementById(`medicineName${number}`),
        time: document.getElementById(`medicineTime${number}`),
        status: document.getElementById(`medicineStatus${number}`)
    }));

    cards.forEach((card, index) => {
        const medicine = medicines[index];

        setDashboardText(card.name, medicine?.name || "No Medicine");
        setDashboardText(card.time, medicine?.time || "--:--");
        setDashboardText(card.status, medicine?.status || "Not Added");
    });
}

/*=========================================================
                    NEXT MEDICINE
=========================================================*/

function loadNextMedicine() {
    const pending = getNextPendingMedicine();

    if (!pending) {
        setDashboardText(nextMedicineName, "No Medicines");
        setDashboardText(nextMedicineTime, "Everything is completed.");
        return;
    }

    setDashboardText(nextMedicineName, pending.name || "Medicine");
    setDashboardText(nextMedicineTime, pending.time || "--:--");
}

/*=========================================================
                    RECENT ACTIVITY
=========================================================*/

function loadRecentActivity() {
    const activityMedicine = document.getElementById("activityMedicine");
    if (!activityMedicine) return;

    const medicines = getMedicines();

    if (medicines.length === 0) {
        activityMedicine.textContent = "No medicine activity yet.";
        return;
    }

    const latest = [...medicines].sort((a, b) => {
        const aDate = Date.parse(a.updatedAt || a.createdAt || "") || Number(a.id) || 0;
        const bDate = Date.parse(b.updatedAt || b.createdAt || "") || Number(b.id) || 0;
        return bDate - aDate;
    })[0];

    activityMedicine.textContent = `${latest.name || "Medicine"} (${latest.status || "Pending"})`;
}

/*=========================================================
                    REFRESH / START
=========================================================*/

function refreshDashboard() {
    updateDateTime();
    updateGreeting();
    loadProfile();
    loadDashboardMedicines();
    loadUpcomingReminder();
    updateProgressCircle();
    loadTodayMedicines();
    loadNextMedicine();
    loadRecentActivity();
}

refreshDashboard();
setInterval(updateDateTime, 1000);
window.addEventListener("storage", refreshDashboard);


/*=========================================================
                SIDEBAR TOGGLE
=========================================================*/

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");

if (menuToggle && sidebar) {

    menuToggle.addEventListener("click", () => {

        sidebar.classList.toggle("active");

    });

}

/*=========================================================
                PROFILE MENU
=========================================================*/

const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profileMenu");

if (profileBtn && profileMenu) {

    profileBtn.addEventListener("click", (e) => {

        e.stopPropagation();

        profileMenu.classList.toggle("show");

    });

}

/*=========================================================
            CLOSE PROFILE WHEN CLICK OUTSIDE
=========================================================*/

document.addEventListener("click", (e) => {

    if (
        profileMenu &&
        profileBtn &&
        !profileBtn.contains(e.target)
    ) {

        profileMenu.classList.remove("show");

    }

});

/*=========================================================
                NOTIFICATION MENU
=========================================================*/

const notificationButton =
document.getElementById("notificationButton");

const notificationMenu =
document.getElementById("notificationMenu");

if (notificationButton && notificationMenu) {

    notificationButton.addEventListener("click", (e) => {

        e.stopPropagation();

        notificationMenu.classList.toggle("show");

    });

}

document.addEventListener("click", (e) => {

    if (
        notificationMenu &&
        notificationButton &&
        !notificationButton.contains(e.target)
    ) {

        notificationMenu.classList.remove("show");

    }

});

const toggleSidebar = document.getElementById("toggleSidebar");

if (toggleSidebar) {

    toggleSidebar.addEventListener("click", () => {

        document.querySelector(".dashboard").classList.toggle("sidebar-hidden");

    });

}