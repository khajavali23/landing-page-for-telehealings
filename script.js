document.addEventListener("DOMContentLoaded", function() {

    // ====== Voices of Healing Swiper ======
    var voicesSwiper = new Swiper(".voicesSwiper", {
        slidesPerView: 3,          // 3 slides visible on desktop
        spaceBetween: 30,
        loop: true,
        speed: 2000,                // smooth scroll speed
        autoplay: {
            delay: 0,               // 0 = continuous scroll
            disableOnInteraction: false,
        },
        freeMode: true,             // continuous scrolling
        freeModeMomentum: true,
        breakpoints: {
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });

    // ==== Steps Fade Animation ====
    const stepItems = document.querySelectorAll(".step-animate");
    function showStepsOnScroll() {
        stepItems.forEach(item => {
            const pos = item.getBoundingClientRect().top;
            if (pos < window.innerHeight - 100) {
                item.classList.add("visible");
            }
        });
    }
    window.addEventListener("scroll", showStepsOnScroll);
    showStepsOnScroll();

    // ==== Services Panels Slide Animation ====
    const servicePanels = document.querySelectorAll(".slide-left, .slide-right");
    function showServicePanels() {
        servicePanels.forEach(panel => {
            const top = panel.getBoundingClientRect().top;
            if (top < window.innerHeight - 100) {
                panel.classList.add("visible");
            }
        });
    }
    window.addEventListener("scroll", showServicePanels);
    showServicePanels();

    // ==== Expert Cards Fade Animation ====
    const expertCards = document.querySelectorAll(".fade-up");
    function showExperts() {
        expertCards.forEach(card => {
            const top = card.getBoundingClientRect().top;
            if (top < window.innerHeight - 80) {
                card.classList.add("visible");
            }
        });
    }
    window.addEventListener("scroll", showExperts);
    showExperts();

    // =============== FAQ ACCORDION ===============
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        question.addEventListener("click", () => {
            item.classList.toggle("open");
        });
    });

});

  const stepItems = document.querySelectorAll(".step-animate");
function showStepsOnScroll(){
    stepItems.forEach(item=>{
        const pos=item.getBoundingClientRect().top;
        if(pos<window.innerHeight-100){
            item.classList.add("visible");
        }
    });
}
window.addEventListener("scroll", showStepsOnScroll);
showStepsOnScroll();

