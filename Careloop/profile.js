/*=========================================================
                CARELOOP PROFILE SYSTEM
=========================================================*/

/*=========================================================
                GET ELEMENTS
=========================================================*/

const profileImageInput =
document.getElementById("profileImageInput");

const profilePreview =
document.getElementById("profilePreview");

const changePhotoBtn =
document.getElementById("changePhotoBtn");

const editProfileForm =
document.getElementById("editProfileForm");

const profileImage =
document.getElementById("profileImage");

const dashboardProfileImage =
document.getElementById("dashboardProfileImage");

const profileName =
document.getElementById("profileName");

const dashboardUserName =
document.getElementById("userNametop");

const greetingUserName =
document.getElementById("usernameprofile");


/*=========================================================
                LOCAL STORAGE KEYS
=========================================================*/

const PROFILE_KEY = "profileData";

const IMAGE_KEY = "profileImage";


/*=========================================================
                GET PROFILE
=========================================================*/

function getProfile(){

    return JSON.parse(

        localStorage.getItem(PROFILE_KEY)

    ) || {};

}


/*=========================================================
                SAVE PROFILE
=========================================================*/

function saveProfile(profile){

    localStorage.setItem(

        PROFILE_KEY,

        JSON.stringify(profile)

    );

}

/*=========================================================
                PROFILE IMAGE SYSTEM
=========================================================*/

function loadProfileImage(){

    const savedImage = localStorage.getItem(IMAGE_KEY);

    if(!savedImage) return;

    if(profilePreview){

        profilePreview.src = savedImage;

    }

    if(profileImage){

        profileImage.src = savedImage;

    }

    if(dashboardProfileImage){

        dashboardProfileImage.src = savedImage;

    }

}


function saveProfileImage(file){

    const reader = new FileReader();

    reader.onload = function(e){

        const image = e.target.result;

        localStorage.setItem(

            IMAGE_KEY,

            image

        );

        loadProfileImage();

    };

    reader.readAsDataURL(file);

}


if(

    profileImageInput &&

    changePhotoBtn

){

    changePhotoBtn.addEventListener("click",function(){

        profileImageInput.click();

    });

    profileImageInput.addEventListener("change",function(){

        const file = this.files[0];

        if(!file) return;

        saveProfileImage(file);

    });

}

loadProfileImage();


/*=========================================================
                SAVE PROFILE FORM
=========================================================*/

if(editProfileForm){

    editProfileForm.addEventListener("submit",function(e){

        e.preventDefault();

        const user = {

            fullName:
            document.getElementById("fullName").value,

            email:
            document.getElementById("email").value,

            phone:
            document.getElementById("phone").value,

            birthDate:
            document.getElementById("birthDate").value,

            gender:
            document.getElementById("gender").value,

            bloodGroup:
            document.getElementById("bloodGroup").value,

            height:
            document.getElementById("height").value,

            weight:
            document.getElementById("weight").value,

            diseases:
            document.getElementById("diseases").value,

            allergies:
            document.getElementById("allergies").value,

            doctorName:
            document.getElementById("doctorName").value,

            hospital:
            document.getElementById("hospital").value,

            doctorPhone:
            document.getElementById("doctorPhone").value,

            appointment:
            document.getElementById("appointment").value,

            emergencyName:
            document.getElementById("emergencyName").value,

            relationship:
            document.getElementById("relationship").value,

            emergencyPhone:
            document.getElementById("emergencyPhone").value,

            medicalNotes:
            document.getElementById("medicalNotes").value

        };

        saveProfile(user);

        alert("Profile Updated Successfully ✅");

        window.location.href="profile.html";

    });

}


/*=========================================================
            LOAD DATA INTO EDIT PROFILE
=========================================================*/

function loadEditProfile(){

    if(!editProfileForm) return;

    const user = getProfile();

    document.getElementById("fullName").value =
    user.fullName || "";

    document.getElementById("email").value =
    user.email || "";

    document.getElementById("phone").value =
    user.phone || "";

    document.getElementById("birthDate").value =
    user.birthDate || "";

    document.getElementById("gender").value =
    user.gender || "Male";

    document.getElementById("bloodGroup").value =
    user.bloodGroup || "O+";

    document.getElementById("height").value =
    user.height || "";

    document.getElementById("weight").value =
    user.weight || "";

    document.getElementById("diseases").value =
    user.diseases || "";

    document.getElementById("allergies").value =
    user.allergies || "";

    document.getElementById("doctorName").value =
    user.doctorName || "";

    document.getElementById("hospital").value =
    user.hospital || "";

    document.getElementById("doctorPhone").value =
    user.doctorPhone || "";

    document.getElementById("appointment").value =
    user.appointment || "";

    document.getElementById("emergencyName").value =
    user.emergencyName || "";

    document.getElementById("relationship").value =
    user.relationship || "";

    document.getElementById("emergencyPhone").value =
    user.emergencyPhone || "";

    document.getElementById("medicalNotes").value =
    user.medicalNotes || "";

}

loadEditProfile();



/*=========================================================
            UPDATE PROFILE PAGE
=========================================================*/


function updateProfilePage(){

    const user = getProfile();

    if(profileName){

        profileName.textContent =
        user.fullName || "User Name";

    }

    const profileGender =
    document.getElementById("profileGender");

    if(profileGender){

        profileGender.textContent =
        user.gender || "-";

    }

    const profileBirthDate =
    document.getElementById("profileBirthDate");

    const profileAge =
    document.getElementById("profileAge");

    if(profileBirthDate){

        profileBirthDate.textContent =
        user.birthDate || "-";

    }

    if(profileAge && user.birthDate){

    const birth = new Date(user.birthDate);

    const today = new Date();

    let age = today.getFullYear() - birth.getFullYear();

    const month = today.getMonth() - birth.getMonth();

    if(

        month < 0 ||

        (month === 0 && today.getDate() < birth.getDate())

    ){

        age--;

    }

    profileAge.textContent = age + " Years";

}



    const profileEmail =
    document.getElementById("profileEmail");

    if(profileEmail){

        profileEmail.textContent =
        user.email || "-";

    }

    const profilePhone =
    document.getElementById("profilePhone");

    if(profilePhone){

        profilePhone.textContent =
        user.phone || "-";

    }

    const profileBloodGroup =
    document.getElementById("profileBloodGroup");

    if(profileBloodGroup){

        profileBloodGroup.textContent =
        user.bloodGroup || "-";

    }

    const profileHeight =
    document.getElementById("profileHeight");

    if(profileHeight){

        profileHeight.textContent =
        user.height ? user.height + " cm" : "-";

    }

    const profileWeight =
    document.getElementById("profileWeight");

    if(profileWeight){

        profileWeight.textContent =
        user.weight ? user.weight + " kg" : "-";

    }

    const profileDiseases =
    document.getElementById("profileDiseases");

    if(profileDiseases){

        profileDiseases.textContent =
        user.diseases || "-";

    }

    const profileAllergies =
    document.getElementById("profileAllergies");

    if(profileAllergies){

        profileAllergies.textContent =
        user.allergies || "-";

    }

    const profileDoctorName =
    document.getElementById("profileDoctorName");

    if(profileDoctorName){

        profileDoctorName.textContent =
        user.doctorName || "-";

    }

    const profileHospital =
    document.getElementById("profileHospital");

    if(profileHospital){

        profileHospital.textContent =
        user.hospital || "-";

    }

    const profileDoctorPhone =
    document.getElementById("profileDoctorPhone");

    if(profileDoctorPhone){

        profileDoctorPhone.textContent =
        user.doctorPhone || "-";

    }

    const profileAppointment =
    document.getElementById("profileAppointment");

    if(profileAppointment){

        profileAppointment.textContent =
        user.appointment || "-";

    }

    const profileEmergencyName =
    document.getElementById("profileEmergencyName");

    if(profileEmergencyName){

        profileEmergencyName.textContent =
        user.emergencyName || "-";

    }

    const profileRelationship =
    document.getElementById("profileRelationship");

    if(profileRelationship){

        profileRelationship.textContent =
        user.relationship || "-";

    }

    const profileEmergencyPhone =
    document.getElementById("profileEmergencyPhone");

    if(profileEmergencyPhone){

        profileEmergencyPhone.textContent =
        user.emergencyPhone || "-";

    }

    const profileMedicalNotes =
    document.getElementById("profileMedicalNotes");

    if(profileMedicalNotes){

        profileMedicalNotes.value =
        user.medicalNotes || "";

    }

}

updateProfilePage();


/*=========================================================
            UPDATE DASHBOARD
=========================================================*/

function updateDashboard(){

    const user = getProfile();

    if(dashboardUserName){

        dashboardUserName.textContent =
        user.fullName || "User Name";

    }

    if(greetingUserName){

        greetingUserName.textContent =
        user.fullName || "User";

    }

}

updateDashboard();