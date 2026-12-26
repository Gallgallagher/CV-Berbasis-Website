const formlogin = document.getElementById("form-login");
const halamanlogin = document.getElementById("halaman-login");
const halamanutama = document.getElementById("halaman-utama");
const pesanError = document.getElementById("pesan-error");

formlogin.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "Galuh" && password === "Guytama") {
        halamanlogin.style.display = "none";
        halamanutama.style.display = "block";
        pesanError.textContent = "";
    } else {
        pesanError.textContent = "Username atau Password salah!";
    }
});

function logout() {
    halamanutama.style.display = "none";
    halamanlogin.style.display = "flex";
    formlogin.reset();
}

// Waktu & Tanggal Real-Time
const waktuTanggal = document.getElementById("waktu-tanggal");

function updateWaktu() {
    const sekarang = new Date();
    const tanggal = sekarang.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });
    const jam = sekarang.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    waktuTanggal.textContent = tanggal + " | " + jam;
}

updateWaktu();
setInterval(updateWaktu, 1000);

// Tombol Dark Mode
const btnDarkMode = document.getElementById("btn-dark-mode");
    btnDarkMode.addEventListener("click", function(){
    document.body.classList.toggle("dark-mode");

if (document.body.classList.contains("dark-mode")) {
    btnDarkMode.textContent = "Light Mode☀️";
}
else {
    btnDarkMode.textContent = "Dark Mode🌙";
}
});