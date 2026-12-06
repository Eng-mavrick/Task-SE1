"use strict";

/*=========================================================
                    GET ELEMENTS
=========================================================*/

const medicineForm =
document.getElementById("medicineForm");

const medicinesContainer =
document.getElementById("medicinesContainer");

const searchMedicine =
document.getElementById("searchMedicine");

const sortMedicines =
document.getElementById("sortMedicines");

const totalMedicines =
document.getElementById("totalMedicines");

const takenMedicines =
document.getElementById("takenMedicines");

const pendingMedicines =
document.getElementById("pendingMedicines");

const missedMedicines =
document.getElementById("missedMedicines");

/*=========================================================
                RESET DAILY MEDICINES
=========================================================*/

function resetDailyMedicines(){

    const medicines = getMedicines();

    const today = new Date().toDateString();

    let changed = false;

    medicines.forEach((medicine)=>{

        if(

            medicine.status === "Taken"

            &&

            medicine.takenDate !== today

        ){

            medicine.status = "Pending";

            medicine.takenToday = false;

            medicine.takenDate = "";

            changed = true;

        }

    });

    if(changed){

        saveMedicines(medicines);
        

    }

}


/*=========================================================
                    ADD MEDICINE
=========================================================*/

if(medicineForm){

    medicineForm.addEventListener("submit",function(e){

        e.preventDefault();

        const medicines = getMedicines();

        const medicine = {

            id:Date.now(),

            name:
            document.getElementById("medicineName").value,

            category:
            document.getElementById("medicineCategory").value,

            type:
            document.getElementById("medicineType").value,

            dosage:
            document.getElementById("medicineDosage").value,

            frequency:
            document.getElementById("medicineFrequency").value,

            time:
            document.getElementById("medicineTime").value,

            meal:
            document.getElementById("medicineMeal").value,

            startDate:
            document.getElementById("medicineStartDate").value,

            endDate:
            document.getElementById("medicineEndDate").value,

            notes:
            document.getElementById("medicineNotes").value,

            status:"Pending",

            takenToday:false,

            takenDate:"",

            paused:false

        };

        medicines.push(medicine);

        saveMedicines(medicines);

        createReminderFromMedicine(medicine);

        alert("Medicine Added Successfully ✅");

        window.location.href="medicines.html";

    });

}

/*=========================================================
                RENDER MEDICINES
=========================================================*/

function renderMedicines(){

    if(!medicinesContainer) return;

    resetDailyMedicines();

    const medicines = getMedicines();

    medicinesContainer.innerHTML="";

    if(medicines.length===0){

        medicinesContainer.innerHTML=`

        <div class="empty-medicines">

            <i class="fa-solid fa-pills"></i>

            <h2>No Medicines Yet</h2>

            <p>Add your first medicine to start tracking.</p>

        </div>

        `;

        return;

    }

    medicines.forEach((medicine)=>{

        medicinesContainer.innerHTML+=`

        <div class="medicine-card ${medicine.status.toLowerCase()}">

            <div class="status-line"></div>

            <div class="medicine-header">

                <div class="medicine-title">

                    <div class="medicine-icon">

                        <i class="fa-solid fa-pills"></i>

                    </div>

                    <div>

                        <h3>${medicine.name}</h3>

                        <span>${medicine.category}</span>

                    </div>

                </div>

                <span class="medicine-status">

                    ${medicine.status}

                </span>

            </div>

            <div class="medicine-details">

                <div class="detail">

                    <i class="fa-solid fa-capsules"></i>

                    <span>${medicine.dosage}</span>

                </div>

                <div class="detail">

                    <i class="fa-regular fa-clock"></i>

                    <span>${medicine.time}</span>

                </div>

                <div class="detail">

                    <i class="fa-solid fa-repeat"></i>

                    <span>${medicine.frequency}</span>

                </div>

                <div class="detail">

                    <i class="fa-solid fa-utensils"></i>

                    <span>${medicine.meal}</span>

                </div>

            </div>

           <div class="medicine-actions">

    <span class="medicine-state ${medicine.status.toLowerCase()}">

        <i class="${
            medicine.status==="Taken"
            ? "fa-solid fa-circle-check"
            : medicine.status==="Missed"
            ? "fa-solid fa-circle-xmark"
            : medicine.status==="Paused"
            ? "fa-solid fa-circle-pause"
            : "fa-solid fa-clock"
        }"></i>

        ${medicine.status}

    </span>

    <button
    class="edit-btn"
    onclick="editMedicine(${medicine.id})">

        <i class="fa-solid fa-pen"></i>

        Edit

    </button>

    <button
    class="pause-btn"
    onclick="pauseMedicine(${medicine.id})">

        <i class="fa-solid fa-pause"></i>

        ${medicine.status==="Paused" ? "Resume" : "Pause"}

    </button>

    <button
    class="delete-btn"
    onclick="deleteMedicine(${medicine.id})">

        <i class="fa-solid fa-trash"></i>

        Delete

    </button>

</div>

        `;

    });

    updateStatistics();

}

/*=========================================================
                UPDATE STATISTICS
=========================================================*/

function updateStatistics(){

    const medicines = getMedicines();

    const total = medicines.length;

    const taken = medicines.filter(

        medicine => medicine.status === "Taken"

    ).length;

    const pending = medicines.filter(

        medicine => medicine.status === "Pending"

    ).length;

    const missed = medicines.filter(

        medicine => medicine.status === "Missed"

    ).length;

    if(totalMedicines)
        totalMedicines.textContent = total;

    if(takenMedicines)
        takenMedicines.textContent = taken;

    if(pendingMedicines)
        pendingMedicines.textContent = pending;

    if(missedMedicines)
        missedMedicines.textContent = missed;

}

/*=========================================================
                TAKE MEDICINE
=========================================================*/

function takeMedicine(id){

    const medicines = getMedicines();

    const medicine = medicines.find(

        medicine => medicine.id === id

    );

    if(!medicine) return;

    medicine.status = "Taken";

    console.log(medicine);

    medicine.takenToday = true;

    medicine.takenDate = new Date().toDateString();

    saveMedicines(medicines);

    console.log(getMedicines());

    renderMedicines();

}

/*=========================================================
                PAUSE MEDICINE
=========================================================*/

function pauseMedicine(id){

    const medicines = getMedicines();

    const medicine = medicines.find(

        medicine => medicine.id === id

    );

    if(!medicine) return;

    if(medicine.status === "Paused"){

        medicine.status = "Pending";

        medicine.paused = false;

    }

    else{

        medicine.status = "Paused";

        medicine.paused = true;

    }

    saveMedicines(medicines);

    renderMedicines();

}

/*=========================================================
                DELETE MEDICINE
=========================================================*/

function deleteMedicine(id){

    const confirmDelete = confirm(

        "Are you sure you want to delete this medicine?"

    );

    if(!confirmDelete) return;

    let medicines = getMedicines();

    medicines = medicines.filter(

        medicine => medicine.id !== id

    );

    saveMedicines(medicines);

    deleteReminderFromMedicine(id);

    renderMedicines();

}

/*=========================================================
                    EDIT MEDICINE
=========================================================*/

function editMedicine(id){

    localStorage.setItem(

        "editMedicineId",

        id

    );

    window.location.href = "edit-medicine.html";

}

/*=========================================================
                SEARCH & FILTER
=========================================================*/

function applyMedicineFilters(){

    if(!medicinesContainer) return;

    const searchValue = searchMedicine
        ? searchMedicine.value.toLowerCase()
        : "";

    const statusValue = statusFilter
        ? statusFilter.value
        : "All Status";

    const cards = document.querySelectorAll(".medicine-card");

    cards.forEach(card=>{

        const name = card.querySelector("h3")
            .textContent
            .toLowerCase();

        const category = card.querySelector(".medicine-title span")
            .textContent
            .toLowerCase();

        const status = card.querySelector(".medicine-status")
            .textContent
            .trim();

        let show = true;

        if(
            searchValue &&
            !name.includes(searchValue) &&
            !category.includes(searchValue)
        ){

            show = false;

        }

        if(

            statusValue !== "All Status"

            &&

            status !== statusValue

        ){

            show = false;

        }

        card.style.display = show ? "block" : "none";

    });

}

searchMedicine?.addEventListener(

    "input",

    applyMedicineFilters

);

statusFilter?.addEventListener(

    "change",

    applyMedicineFilters

);

/*=========================================================
                    SORT
=========================================================*/

sortMedicines?.addEventListener("change",function(){

    const medicines = getMedicines();

    switch(this.value){

        case "Name":

            medicines.sort((a,b)=>

                a.name.localeCompare(b.name)

            );

            break;

        case "Time":

            medicines.sort((a,b)=>

                a.time.localeCompare(b.time)

            );

            break;

        case "Status":

            medicines.sort((a,b)=>

                a.status.localeCompare(b.status)

            );

            break;

        default:

            return;

    }

    saveMedicines(medicines);

    renderMedicines();

});

/*=========================================================
            CREATE REMINDER FROM MEDICINE
=========================================================*/

function createReminderFromMedicine(medicine){

    let reminders = getReminders();

    const exists = reminders.some(

        reminder => reminder.medicineId === medicine.id

    );

    if(exists) return;

    reminders.push({

        id: Date.now(),

        medicineId: medicine.id,

        title: medicine.name,

        medicineName: medicine.name,

        category: medicine.category,

        dosage: medicine.dosage,

        frequency: medicine.frequency,

        meal: medicine.meal,

        time: medicine.time,

        startDate: medicine.startDate,

        endDate: medicine.endDate,

        status: "Active",

        completed: false,

        paused: false

    });

    saveReminders(reminders);

}

/*=========================================================
        DELETE REMINDER FROM MEDICINE
=========================================================*/

function deleteReminderFromMedicine(id){

    let reminders = getReminders();

    reminders = reminders.filter(

        reminder => reminder.medicineId !== id

    );

    saveReminders(reminders);

}

/*=========================================================
                    START APP
=========================================================*/

resetDailyMedicines();

checkMissedMedicines();

renderMedicines();

updateStatistics();
