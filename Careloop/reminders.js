"use strict";

/*=========================================================
                    GET ELEMENTS
=========================================================*/

const remindersContainer =
document.getElementById("remindersContainer");

const searchReminder =
document.getElementById("searchReminder");

const statusFilter =
document.getElementById("statusFilter");

const sortReminders =
document.getElementById("sortReminders");

const totalReminders =
document.getElementById("totalReminders");

const todayReminders =
document.getElementById("todayReminders");

const completedReminders =
document.getElementById("completedReminders");

const missedReminders =
document.getElementById("missedReminders");

/*=========================================================
            CREATE REMINDER FROM MEDICINE
=========================================================*/

function createReminderFromMedicine(medicine){

    let reminders = getReminders();

    const reminder = {

        id: medicine.id,

        medicineId: medicine.id,

        medicineName: medicine.name,

        time: medicine.time,

        frequency: medicine.frequency,

        meal: medicine.meal,

        status: "Pending",

        completed: false,

        paused: false

    };

    reminders.push(reminder);

    saveReminders(reminders);

}

/*=========================================================
                RENDER REMINDERS
=========================================================*/

function renderReminders(){

    if(!remindersContainer) return;

    const reminders = getReminders();

    remindersContainer.innerHTML = "";

    if(reminders.length === 0){

        remindersContainer.innerHTML = `

        <div class="empty-reminders">

            <i class="fa-regular fa-bell-slash"></i>

            <h2>No Reminders Yet</h2>

            <p>

                Add a medicine to create reminders automatically.

            </p>

        </div>

        `;

        return;

    }

    reminders.forEach((reminder)=>{

        remindersContainer.innerHTML += `

        <div class="reminder-card ${reminder.status.toLowerCase()}">

            <div class="status-line"></div>

            <div class="reminder-header">

                <div class="reminder-title">

                    <div class="reminder-icon">

                        <i class="fa-solid fa-bell"></i>

                    </div>

                    <div>

                        <h3>${reminder.medicineName}</h3>

                        <span>${reminder.status}</span>

                    </div>

                </div>

            </div>

            <div class="reminder-details">

                <div class="detail">

                    <i class="fa-regular fa-clock"></i>

                    <span>${reminder.time}</span>

                </div>

                <div class="detail">

                    <i class="fa-solid fa-repeat"></i>

                    <span>${reminder.frequency}</span>

                </div>

                <div class="detail">

                    <i class="fa-solid fa-utensils"></i>

                            <span>${reminder.meal}</span>

                        </div>

                    </div>

                    <div class="reminder-actions">

                    ${
        reminder.status === "Taken"

        ?

        `

        <span class="reminder-state taken">

            <i class="fa-solid fa-circle-check"></i>

            Taken

        </span>

        `

        :

        `

        <button
        class="take-btn"
        onclick="takeReminder(${reminder.id})">

            <i class="fa-solid fa-circle-check"></i>

            Take

        </button>

        `
        }
                </button>

                <button
                class="pause-btn"
                onclick="pauseReminder(${reminder.id})">

                    <i class="fa-solid fa-pause"></i>

                    ${reminder.paused ? "Resume" : "Pause"}

                </button>

                <button
                class="delete-btn"
                onclick="deleteReminder(${reminder.id})">

                    <i class="fa-solid fa-trash"></i>

                    Delete

                </button>

            </div>

        </div>

        `;

    });

}

/*=========================================================
                    START
=========================================================*/

renderReminders();

updateReminderStatistics();


/*=========================================================
                UPDATE STATISTICS
=========================================================*/

function updateReminderStatistics(){

    const reminders = getReminders();

    if(totalReminders){

        totalReminders.textContent = reminders.length;

    }

    if(todayReminders){

        todayReminders.textContent = reminders.filter(

            reminder => reminder.status === "Pending"

        ).length;

    }

    if(completedReminders){

        completedReminders.textContent = reminders.filter(

            reminder => reminder.status === "Taken"

        ).length;

    }

    if(missedReminders){

        missedReminders.textContent = reminders.filter(

            reminder => reminder.status === "Missed"

        ).length;

    }

}

/*=========================================================
                TAKE REMINDER
=========================================================*/

function takeReminder(id){

    const reminders = getReminders();

    const reminder = reminders.find(

        reminder => Number(reminder.id) === Number(id)

    );

    if(!reminder) return;

    reminder.status = "Taken";

    reminder.completed = true;

    reminder.paused = false;

    reminder.takenDate = new Date().toDateString();

    saveReminders(reminders);

    /*--------------------------------------*/

    const medicines = getMedicines();

    const medicine = medicines.find(

        medicine => Number(medicine.id) === Number(reminder.medicineId)

    );

    if(medicine){

        medicine.status = "Taken";

        medicine.takenToday = true;

        medicine.takenDate = new Date().toDateString();

        saveMedicines(medicines);

    }

    /*--------------------------------------*/

    checkMissedMedicines();

    renderReminders();

    updateReminderStatistics();

}

/*=========================================================
            UPDATE MEDICINE STATUS
=========================================================*/

function updateMedicineStatus(medicineId){

    const medicines = getMedicines();

    const medicine = medicines.find(

        medicine => medicine.id === medicineId

    );

    if(!medicine) return;

    medicine.status = "Taken";

    medicine.takenToday = true;

    medicine.takenDate = new Date().toLocaleDateString();

    saveMedicines(medicines);

}

/*=========================================================
                PAUSE REMINDER
=========================================================*/

function pauseReminder(id){

    const reminders = getReminders();

    const reminder = reminders.find(

        reminder => reminder.id === id

    );

    if(!reminder) return;

    if(reminder.paused){

        reminder.paused = false;

        reminder.status = "Pending";

    }

    else{

        reminder.paused = true;

        reminder.status = "Paused";

    }

    saveReminders(reminders);

    renderReminders();

    updateReminderStatistics();

}

/*=========================================================
                DELETE REMINDER
=========================================================*/

function deleteReminder(id){

    if(!confirm("Delete this reminder?")) return;

    let reminders = getReminders();

    reminders = reminders.filter(

        reminder => reminder.id !== id

    );

    saveReminders(reminders);

    renderReminders();

    updateReminderStatistics();

}

