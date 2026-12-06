"use strict";

/*=========================================================
                    STORAGE KEYS
=========================================================*/

const STORAGE_KEYS = Object.freeze({
    PROFILE: "profileData",
    PROFILE_IMAGE: "profileImage",
    MEDICINES: "medicines",
    REMINDERS: "reminders",
    CALENDAR: "calendarEvents",
    SETTINGS: "settings"
});

/*=========================================================
                  STORAGE HELPERS
=========================================================*/

function readStorage(key, fallback) {
    const value = localStorage.getItem(key);

    if (value === null) {
        return fallback;
    }

    try {
        return JSON.parse(value);
    } catch (error) {
        console.error(`Invalid data in localStorage key: ${key}`, error);
        return fallback;
    }
}

function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

/*=========================================================
                    PROFILE
=========================================================*/

function getProfile() {
    return readStorage(STORAGE_KEYS.PROFILE, {});
}

function saveProfile(profile) {
    writeStorage(STORAGE_KEYS.PROFILE, profile || {});
}

/*=========================================================
                PROFILE IMAGE
=========================================================*/

function getProfileImage() {
    return localStorage.getItem(STORAGE_KEYS.PROFILE_IMAGE);
}

function saveProfileImage(image) {
    if (image) {
        localStorage.setItem(STORAGE_KEYS.PROFILE_IMAGE, image);
    } else {
        localStorage.removeItem(STORAGE_KEYS.PROFILE_IMAGE);
    }
}

/*=========================================================
                    MEDICINES
=========================================================*/

function getMedicines() {
    const medicines = readStorage(STORAGE_KEYS.MEDICINES, []);
    return Array.isArray(medicines) ? medicines : [];
}

function saveMedicines(medicines) {
    writeStorage(STORAGE_KEYS.MEDICINES, Array.isArray(medicines) ? medicines : []);
}

/*=========================================================
                    REMINDERS
=========================================================*/

function getReminders() {
    const reminders = readStorage(STORAGE_KEYS.REMINDERS, []);
    return Array.isArray(reminders) ? reminders : [];
}

function saveReminders(reminders) {
    writeStorage(STORAGE_KEYS.REMINDERS, Array.isArray(reminders) ? reminders : []);
}

/*=========================================================
                    CALENDAR
=========================================================*/

function getCalendarEvents() {
    const events = readStorage(STORAGE_KEYS.CALENDAR, []);
    return Array.isArray(events) ? events : [];
}

function saveCalendarEvents(events) {
    writeStorage(STORAGE_KEYS.CALENDAR, Array.isArray(events) ? events : []);
}

/*=========================================================
                    SETTINGS
=========================================================*/

function getSettings() {
    return readStorage(STORAGE_KEYS.SETTINGS, {});
}

function saveSettings(settings) {
    writeStorage(STORAGE_KEYS.SETTINGS, settings || {});
}

/*=========================================================
          MEDICINE / REMINDER SYNCHRONIZATION
=========================================================*/

function createReminderFromMedicine(medicine) {
    if (!medicine || medicine.id === undefined || medicine.id === null) {
        return;
    }

    const reminders = getReminders();
    const index = reminders.findIndex(
        reminder => Number(reminder.medicineId) === Number(medicine.id)
    );

    const oldReminder = index >= 0 ? reminders[index] : null;

    let status = "Active";

    if (medicine.status === "Taken") {
        status = "Completed";
    } else if (medicine.status === "Paused") {
        status = "Paused";
    } else if (medicine.status === "Missed") {
        status = "Missed";
    }

    const reminder = {
        id: oldReminder ? oldReminder.id : Date.now(),
        medicineId: medicine.id,
        title: medicine.name || "Medicine Reminder",
        medicineName: medicine.name || "Medicine",
        category: medicine.category || "",
        dosage: medicine.dosage || "",
        time: medicine.time || "--:--",
        frequency: medicine.frequency || "Daily",
        meal: medicine.meal || "Any time",
        startDate: medicine.startDate || "",
        endDate: medicine.endDate || "",
        status,
        completed: medicine.status === "Taken",
        createdAt: oldReminder?.createdAt || new Date().toISOString()
    };

    if (index >= 0) {
        reminders[index] = reminder;
    } else {
        reminders.push(reminder);
    }

    saveReminders(reminders);
}

function updateReminderFromMedicine(medicine) {
    createReminderFromMedicine(medicine);
}

function deleteReminderFromMedicine(medicineId) {
    const reminders = getReminders().filter(
        reminder => Number(reminder.medicineId) !== Number(medicineId)
    );

    saveReminders(reminders);
}

/*=========================================================
          MEDICINE / CALENDAR SYNCHRONIZATION
=========================================================*/

function createCalendarEventFromMedicine(medicine) {
    if (!medicine || medicine.id === undefined || medicine.id === null) {
        return;
    }

    const events = getCalendarEvents();
    const index = events.findIndex(
        event => Number(event.medicineId) === Number(medicine.id)
    );

    const oldEvent = index >= 0 ? events[index] : null;

    const event = {
        id: oldEvent ? oldEvent.id : Date.now(),
        medicineId: medicine.id,
        title: `Take ${medicine.name || "Medicine"}`,
        medicineName: medicine.name || "Medicine",
        date: medicine.startDate || "",
        startDate: medicine.startDate || "",
        endDate: medicine.endDate || "",
        time: medicine.time || "--:--",
        frequency: medicine.frequency || "Daily",
        status: medicine.status || "Pending",
        createdAt: oldEvent?.createdAt || new Date().toISOString()
    };

    if (index >= 0) {
        events[index] = event;
    } else {
        events.push(event);
    }

    saveCalendarEvents(events);
}

function deleteCalendarEventFromMedicine(medicineId) {
    const events = getCalendarEvents().filter(
        event => Number(event.medicineId) !== Number(medicineId)
    );

    saveCalendarEvents(events);
}

/*=========================================================
                CLEAR / EXPORT / IMPORT
=========================================================*/

function clearCareLoopStorage() {
    Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
    });
}

function exportCareLoopData() {
    return {
        profile: getProfile(),
        medicines: getMedicines(),
        reminders: getReminders(),
        calendar: getCalendarEvents(),
        settings: getSettings(),
        profileImage: getProfileImage()
    };
}

function importCareLoopData(data) {
    if (!data || typeof data !== "object") {
        throw new TypeError("Imported CareLoop data must be an object.");
    }

    if (data.profile) saveProfile(data.profile);
    if (Array.isArray(data.medicines)) saveMedicines(data.medicines);
    if (Array.isArray(data.reminders)) saveReminders(data.reminders);
    if (Array.isArray(data.calendar)) saveCalendarEvents(data.calendar);
    if (data.settings) saveSettings(data.settings);
    if (data.profileImage) saveProfileImage(data.profileImage);
}

/*=========================================================
            CHECK MISSED MEDICINES
=========================================================*/

function checkMissedMedicines(){

    const medicines = getMedicines();
    const reminders = getReminders();

    const now = new Date();

    let medicineChanged = false;
    let reminderChanged = false;

    medicines.forEach((medicine)=>{

        if(medicine.status !== "Pending") return;

        if(!medicine.time) return;

        const [hours, minutes] = medicine.time.split(":");

        const medicineTime = new Date();

        medicineTime.setHours(Number(hours));
        medicineTime.setMinutes(Number(minutes));
        medicineTime.setSeconds(0);

        if(now > medicineTime){

            medicine.status = "Missed";

            medicineChanged = true;

            const reminder = reminders.find(

                reminder => reminder.medicineId === medicine.id

            );

            if(reminder){

                reminder.status = "Missed";

                reminderChanged = true;

            }

        }

    });

    if(medicineChanged){

        saveMedicines(medicines);

    }

    if(reminderChanged){

        saveReminders(reminders);

    }

}