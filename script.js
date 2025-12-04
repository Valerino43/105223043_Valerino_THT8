const form = document.getElementById("contactForm");

const namaInput = document.querySelector("#nama");
const emailInput = document.querySelector("#email");
const pesanInput = document.querySelector("#pesan");

const namaError = document.getElementById("namaError");
const emailError = document.getElementById("emailError");
const pesanError = document.getElementById("pesanError");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e) {
    e.preventDefault();  

    let adaError = false;

    namaError.innerHTML = "";
    emailError.innerHTML = "";
    pesanError.innerHTML = "";
    successMessage.style.display = "none";

    namaInput.style.border = "";
    emailInput.style.border = "";
    pesanInput.style.border = "";

    if (namaInput.value.trim() === "") {
        namaError.innerHTML = "Nama tidak boleh kosong.";
        namaError.style.color = "red";
        namaInput.style.border = "2px solid red";
        adaError = true;
    }

    if (emailInput.value.trim() === "") {
        emailError.innerHTML = "Email tidak boleh kosong.";
        emailError.style.color = "red";
        emailInput.style.border = "2px solid red";
        adaError = true;
    }

    if (pesanInput.value.trim() === "") {
        pesanError.innerHTML = "Pesan tidak boleh kosong.";
        pesanError.style.color = "red";
        pesanInput.style.border = "2px solid red";
        adaError = true;
    }

    if (adaError) {
        return;
    }

    successMessage.innerHTML = "Pesan berhasil dikirim!";
    successMessage.style.color = "green";
    successMessage.style.display = "block";

    namaInput.value = "";
    emailInput.value = "";
    pesanInput.value = "";
});
