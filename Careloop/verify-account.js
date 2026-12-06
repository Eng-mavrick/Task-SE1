/*==========================================
        OTP INPUTS
==========================================*/

const inputs = document.querySelectorAll(".otp");

inputs.forEach((input, index) => {

    input.addEventListener("input", (e) => {

        input.value = input.value.replace(/[^0-9]/g, "");

        if (input.value && index < inputs.length - 1) {

            inputs[index + 1].focus();

        }

    });

    input.addEventListener("keydown", (e) => {

        if (e.key === "Backspace" && input.value === "" && index > 0) {

            inputs[index - 1].focus();

        }

    });

});

/*==========================================
        PASTE OTP
==========================================*/

document.addEventListener("paste", function (e) {

    const paste = (e.clipboardData || window.clipboardData)
        .getData("text")
        .replace(/\D/g, "");

    if (paste.length === 6) {

        inputs.forEach((input, index) => {

            input.value = paste[index];

        });

        inputs[5].focus();

    }

});

/*==========================================
        VERIFY BUTTON
==========================================*/

const verifyBtn = document.getElementById("verifyBtn");

verifyBtn.addEventListener("click", function () {

    let code = "";

    inputs.forEach(input => {

        code += input.value;

    });

    if (code.length < 6) {

        alert("Please enter the complete verification code.");

        return;

    }

    alert("Verification Successful ✔");

    // بعد PHP هنستبدل السطر ده
    window.location.href = "dashboard.html";

});

/*==========================================
        RESEND TIMER
==========================================*/

const resendBtn = document.getElementById("resendBtn");

const countdown = document.getElementById("countdown");

let time = 60;

resendBtn.disabled = true;

const timer = setInterval(() => {

    time--;

    countdown.textContent = time;

    if (time <= 0) {

        clearInterval(timer);

        resendBtn.disabled = false;

        resendBtn.innerHTML = "Resend Code";

    }

}, 1000);

/*==========================================
        RESEND BUTTON
==========================================*/

resendBtn.addEventListener("click", function () {

    alert("A new verification code has been sent.");

    resendBtn.disabled = true;

});

