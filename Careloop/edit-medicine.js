"use strict";

/*=========================================================
                    GET ELEMENTS
=========================================================*/

const medicineForm =
document.getElementById("medicineForm");

const medicineName =
document.getElementById("medicineName");

const medicineCategory =
document.getElementById("medicineCategory");

const medicineType =
document.getElementById("medicineType");

const medicineDosage =
document.getElementById("medicineDosage");

const medicineFrequency =
document.getElementById("medicineFrequency");

const medicineTime =
document.getElementById("medicineTime");

const medicineMeal =
document.getElementById("medicineMeal");

const medicineStartDate =
document.getElementById("medicineStartDate");

const medicineEndDate =
document.getElementById("medicineEndDate");

const medicineNotes =
document.getElementById("medicineNotes");


/*=========================================================
                GET EDIT MEDICINE ID
=========================================================*/

const editMedicineId = Number(

    localStorage.getItem("editMedicineId")

);


/*=========================================================
                LOAD MEDICINE
=========================================================*/

const medicines = getMedicines();

const medicine = medicines.find(

    medicine => medicine.id === editMedicineId

);

if(!medicine){

    alert("Medicine Not Found.");

    window.location.href = "medicines.html";

}


/*=========================================================
                FILL FORM
=========================================================*/

medicineName.value =
medicine.name;

medicineCategory.value =
medicine.category;

medicineType.value =
medicine.type;

medicineDosage.value =
medicine.dosage;

medicineFrequency.value =
medicine.frequency;

medicineTime.value =
medicine.time;

medicineMeal.value =
medicine.meal;

medicineStartDate.value =
medicine.startDate;

medicineEndDate.value =
medicine.endDate;

medicineNotes.value =
medicine.notes;

/*=========================================================
                UPDATE MEDICINE
=========================================================*/

medicineForm.addEventListener("submit", function (e) {

    e.preventDefault();

    medicine.name = medicineName.value;

    medicine.category = medicineCategory.value;

    medicine.type = medicineType.value;

    medicine.dosage = medicineDosage.value;

    medicine.frequency = medicineFrequency.value;

    medicine.time = medicineTime.value;

    medicine.meal = medicineMeal.value;

    medicine.startDate = medicineStartDate.value;

    medicine.endDate = medicineEndDate.value;

    medicine.notes = medicineNotes.value;

    saveMedicines(medicines);

    updateReminder(medicine);

    updateCalendar(medicine);

    localStorage.removeItem("editMedicineId");

    alert("Medicine Updated Successfully ✅");

    window.location.href = "medicines.html";

});


/*=========================================================
                UPDATE REMINDER
=========================================================*/

function updateReminder(medicine){

    const reminders = getReminders();

    const reminder = reminders.find(

        reminder => reminder.medicineId === medicine.id

    );

    if(!reminder) return;

    reminder.title = medicine.name;

    reminder.medicineName = medicine.name;

    reminder.category = medicine.category;

    reminder.dosage = medicine.dosage;

    reminder.time = medicine.time;

    reminder.frequency = medicine.frequency;

    reminder.meal = medicine.meal;

    reminder.startDate = medicine.startDate;

    reminder.endDate = medicine.endDate;

    saveReminders(reminders);

}


/*=========================================================
                UPDATE CALENDAR
=========================================================*/

function updateCalendar(medicine){

    const events = getCalendarEvents();

    const event = events.find(

        event => event.medicineId === medicine.id

    );

    if(!event) return;

    event.title = medicine.name;

    event.category = medicine.category;

    event.time = medicine.time;

    event.frequency = medicine.frequency;

    event.meal = medicine.meal;

    event.startDate = medicine.startDate;

    event.endDate = medicine.endDate;

    saveCalendarEvents(events);

}


/*=========================================================
                CANCEL BUTTON
=========================================================*/

const cancelBtn = document.querySelector(".cancel-btn");

if(cancelBtn){

    cancelBtn.addEventListener("click", function(){

        localStorage.removeItem("editMedicineId");

        window.location.href = "medicines.html";

    });

}

