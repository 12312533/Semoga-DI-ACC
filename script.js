function startWeb() {
    const overlay = document.getElementById('overlay');
    const music = document.getElementById('bgMusic');
    
    // 1. Audio diputar tepat saat klik
    music.play().then(() => {
        console.log("Audio berhasil diputar");
    }).catch(err => {
        console.error("Autoplay diblokir:", err);
    });

    // 2. Hilangkan overlay & hidupkan interaksi
    overlay.style.opacity = '0';
    setTimeout(() => {
        overlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 500);

    // 3. Jalankan efek ketik & animasi lainnya
    startObserver();
}

// Efek Ketik
const message = "Hari ini akan menjadi hari yang panjang, jangan memaksakan dirimu ya sayang, disni mas doain kamu, whatever u do aku akan support kamu penuh. Maaf ya sayang jika bosanmu terus mengahmpiri, mas pasti do saomething for it, enjoy webnya I love UU, Beruang kutub ku";
let index = 0;

function typeWriter() {
    if (index < message.length) {
        document.getElementById("typing-box").innerHTML += message.charAt(index);
        index++;
        setTimeout(typeWriter, 50);
    }
}

function startObserver() {
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) {
            typeWriter();
            observer.disconnect();
        }
    });
    observer.observe(document.getElementById('typing-box'));
}

// Tombol Tidak Lari
function moveButton() {
    const noBtn = document.getElementById('btn-no');
    noBtn.style.position = 'fixed';
    noBtn.style.left = Math.random() * (window.innerWidth - 150) + 'px';
    noBtn.style.top = Math.random() * (window.innerHeight - 100) + 'px';
    document.getElementById('hint-text').innerText = "Yakin gamau Bebeee? 😆";
}

function acceptDate() {
    confetti({ particleCount: 200, spread: 70 });
    setTimeout(() => {
        window.location.href = "https://wa.me/6285947378868";
    }, 1000);
}

function loveSurprise() {
    confetti({ particleCount: 300, spread: 160 });
    alert("Love you Bebeee!");
}