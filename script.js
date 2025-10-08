document.addEventListener('DOMContentLoaded', function() {
    const openButton = document.getElementById('open-invitation');
    const mainContent = document.getElementById('main-content');
   // --- Logic untuk menampilkan navbar saat scroll ---
    const navbar = document.getElementById('navbar'); // Menggunakan ID yang benar
    const heroSection = document.getElementById('home'); // Mengamati section home

// Callback function yang akan dijalankan observer
const observerCallback = (entries) => {
    entries.forEach(entry => {
        // Jika section home TIDAK terlihat di layar (sudah di-scroll)
        if (!entry.isIntersecting) {
            navbar.classList.add('navbar-visible');
            navbar.classList.add('scrolled'); // Tambahkan juga class .scrolled
        } else { // Jika section home TERLIHAT
            navbar.classList.remove('navbar-visible');
            navbar.classList.remove('scrolled'); // Hapus juga class .scrolled
        }
    });
};

// Opsi untuk observer
const observerOptions = {
    root: null,
    threshold: 0.1
};

// Buat dan jalankan observer
const observer = new IntersectionObserver(observerCallback, observerOptions);
observer.observe(heroSection);


    // Optional: Smooth scrolling for navbar links
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                // Dapatkan posisi elemen dari atas halaman secara akurat
            const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
               
            // Tentukan posisi scroll akhir (dikurangi tinggi navbar sekitar 70px)
            const offsetPosition = elementPosition - 70; 
            
            window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    


     // --- RSVP Logic ---
    const weddingDate = new Date('2026-12-12T00:00:00'); // Sesuaikan dengan tanggal di countdown
    const today = new Date();
    
    // Get all RSVP elements
    const rsvpInitial = document.getElementById('rsvp-initial');
    const rsvpAccepted = document.getElementById('rsvp-accepted');
    const rsvpDeclined = document.getElementById('rsvp-declined');
    const rsvpDayOf = document.getElementById('rsvp-day-of');
    const acceptBtn = document.getElementById('accept-btn');
    const declineBtn = document.getElementById('decline-btn');

    // Function to hide all RSVP views
    const hideAllViews = () => {
        rsvpInitial.style.display = 'none';
        rsvpAccepted.style.display = 'none';
        rsvpDeclined.style.display = 'none';
        rsvpDayOf.style.display = 'none';
    };

    // Check localStorage for a previous response
    const savedStatus = localStorage.getItem('rsvpStatus');

    if (savedStatus === 'accepted') {
        hideAllViews();
        rsvpAccepted.style.display = 'block';
    } else if (savedStatus === 'declined') {
        hideAllViews();
        rsvpDeclined.style.display = 'block';
    } else {
        // No response yet, check the date
        // Compare year, month, and day only
        if (today.getFullYear() >= weddingDate.getFullYear() &&
            today.getMonth() >= weddingDate.getMonth() &&
            today.getDate() >= weddingDate.getDate()) {
            
            hideAllViews();
            rsvpDayOf.style.display = 'block';
        }
    }
    
    // Event listener for "Joyfully Accepts" button
    acceptBtn.addEventListener('click', () => {
        hideAllViews();
        rsvpAccepted.style.display = 'block';
        localStorage.setItem('rsvpStatus', 'accepted');
    });

    // Event listener for "Regretfully Declines" button
    declineBtn.addEventListener('click', () => {
        hideAllViews();
        rsvpDeclined.style.display = 'block';
        localStorage.setItem('rsvpStatus', 'declined');
    });


});

