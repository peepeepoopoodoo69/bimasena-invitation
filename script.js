const scrollButton = document.getElementById("scrollButton");
const backgroundMusic = document.getElementById("backgroundMusic");

scrollButton.addEventListener("click", function() {

    // Unlock scrolling
    document.body.style.overflowY = "auto";

    // Play background music
    backgroundMusic.play();

    // Scroll to invitation card
    const invitationCard = document.querySelector(".invitation-card");

    invitationCard.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});

const musicToggle = document.getElementById("musicToggle");

musicToggle.addEventListener("click", function() {

    if (backgroundMusic.paused) {
        backgroundMusic.play();
        musicToggle.textContent = "🔊 Music On";
    } else {
        backgroundMusic.pause();
        musicToggle.textContent = "🔇 Music Off";
    }

});



const gallery = document.querySelector(".gallery");
const galleryCards = document.querySelectorAll(".gallery-card");

const galleryObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            galleryCards.forEach((card, index) => {

                card.style.animationDelay = `${index * 0.15}s`;
                card.style.animationPlayState = "running";

            });

            // Play only once
            galleryObserver.unobserve(gallery);

        }

    });

}, {
    threshold: 0.15
});

galleryObserver.observe(gallery);

const params = new URLSearchParams(window.location.search);

const guestName = params.get("to");

const greeting = document.getElementById("guestName");

if (guestName) {
    greeting.textContent = guestName;
} else {
    greeting.textContent = "Teman Spesial!";
}