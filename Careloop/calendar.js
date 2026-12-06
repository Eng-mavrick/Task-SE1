"use strict";

/*=========================================================
                    GET ELEMENTS
=========================================================*/

const calendarEl = document.getElementById("calendar");

const todayEventsContainer =
document.getElementById("todayEvents");

const upcomingEventsContainer =
document.getElementById("upcomingEvents");

let calendar;

document.addEventListener("DOMContentLoaded", () => {

    initializeCalendar();

});

/*=========================================================
                INITIALIZE CALENDAR
=========================================================*/

function initializeCalendar(){

    calendar = new FullCalendar.Calendar(calendarEl,{

        initialView:"dayGridMonth",

        height:"auto",

        selectable:true,

        editable:false,

        navLinks:true,

        dayMaxEvents:true,

        nowIndicator:true,

        headerToolbar:{

            left:"prev,next today",

            center:"title",

            right:"dayGridMonth,timeGridWeek,timeGridDay"

        },

        eventDidMount:function(info){

            const color = getStatusColor(
                info.event.extendedProps.status
            );

            info.el.style.backgroundColor = color;

            info.el.style.borderColor = color;

            info.el.style.color = "#fff";

        }

    });

    calendar.render();

    loadMedicineEvents();

    renderTodayEvents();

    renderUpcomingEvents();

    updateCalendarStatistics();

}
/*=========================================================
                LOAD MEDICINES TO CALENDAR
=========================================================*/

function loadMedicineEvents(){

    const medicines = getMedicines();

    medicines.forEach((medicine)=>{

        if(!medicine.startDate || !medicine.endDate) return;

        let currentDate = new Date(medicine.startDate);

        const endDate = new Date(medicine.endDate);

        while(currentDate <= endDate){

            console.log(medicine.name, medicine.status);

            calendar.addEvent({

                id: medicine.id + "-" + currentDate.toISOString(),

                title: "💊 " + medicine.name,

                start: currentDate.toISOString().split("T")[0],

                allDay: true,

               color: getStatusColor(medicine.status),

                extendedProps:{

                    medicineId: medicine.id,

                    dosage: medicine.dosage,

                    frequency: medicine.frequency,

                    meal: medicine.meal,

                    time: medicine.time,

                    status: medicine.status,

                    startDate: medicine.startDate,

                    endDate: medicine.endDate

                }

            });

            currentDate.setDate(currentDate.getDate() + 1);

        }

    });

}

/*=========================================================
                TODAY EVENTS
=========================================================*/

function renderTodayEvents(){

    const medicines = getMedicines();

    const today = new Date().toISOString().split("T")[0];

    todayEventsContainer.innerHTML = "";

    const todayMedicines = medicines.filter(

        medicine =>

        medicine.startDate <= today &&

        medicine.endDate >= today

    );

    if(todayMedicines.length===0){

        todayEventsContainer.innerHTML = `

        <p class="empty-message">

            No Medicines Today

        </p>

        `;

        return;

    }

    todayMedicines.forEach((medicine)=>{

        todayEventsContainer.innerHTML += `

        <div class="today-event">

            <span class="event-time">

                ${medicine.time}

            </span>

            <div>

                <h4>

                    ${medicine.name}

                </h4>

                <p>

                    ${medicine.meal}

                </p>

            </div>

        </div>

        `;

    });

}

/*=========================================================
                UPCOMING EVENTS
=========================================================*/

function renderUpcomingEvents(){

    const medicines = getMedicines();

    const today = new Date().toISOString().split("T")[0];

    upcomingEventsContainer.innerHTML = "";

    const upcoming = medicines.filter(

        medicine =>

        medicine.startDate > today

    );

    if(upcoming.length===0){

        upcomingEventsContainer.innerHTML = `

        <p class="empty-message">

            No Upcoming Medicines

        </p>

        `;

        return;

    }

    upcoming.forEach((medicine)=>{

        upcomingEventsContainer.innerHTML += `

        <div class="upcoming-item">

            <i class="fa-solid fa-pills"></i>

            <div>

                <h4>

                    ${medicine.name}

                </h4>

                <p>

                    ${medicine.startDate}

                </p>

            </div>

        </div>

        `;

    });

}

/*=========================================================
                CALENDAR STATISTICS
=========================================================*/

function updateCalendarStatistics(){

    const medicines = getMedicines();

    const reminders = getReminders();

    const today = new Date().toISOString().split("T")[0];

    const activeMedicines = medicines.filter(

        medicine =>

        medicine.startDate <= today &&

        medicine.endDate >= today

    );

    const todayReminders = reminders.filter(

        reminder =>

        reminder.startDate <= today &&

        reminder.endDate >= today

    );

    const takenToday = medicines.filter(

        medicine =>

        medicine.status === "Taken"

    );

    const pendingToday = medicines.filter(

        medicine =>

        medicine.status === "Pending"

    );

    document.getElementById("monthMedicines").textContent =
    activeMedicines.length;

    document.getElementById("monthReminders").textContent =
    todayReminders.length;

    document.getElementById("appointments").textContent =
    takenToday.length;

    console.log(medicines);
console.log(pendingToday);

    document.getElementById("eventsCount").textContent =
    pendingToday.length;

}

/*=========================================================
                STATUS COLORS
=========================================================*/

function getStatusColor(status){

    switch(status){

        case "Taken":
            return "#22c55e";

        case "Missed":
            return "#ef4444";

        case "Paused":
            return "#6b7280";

        case "Pending":
        default:
            return "#f59e0b";

    }

}