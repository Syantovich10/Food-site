// js/modules/slider.js
function slider({ slideItem, slider, curSlide, nextSlide, prevSilde }) {
    const offerSlide = document.querySelectorAll(slideItem),
        offerSlider = document.querySelector(slider),
        current = document.querySelector(curSlide),
        slideNext = document.querySelector(nextSlide),
        slidePrev = document.querySelector(prevSilde),
        indicatorsWrapper = document.createElement('ol');

    let currentSlide = 0;

    function dotSwitch(slides) {
        if (!offerSlider || !slides.length) return;
        offerSlider.append(indicatorsWrapper);
        offerSlider.style.position = 'relative';
        indicatorsWrapper.classList.add("carousel-indicators");
        for (let i = 0; i < slides.length; i++) {
            const li = document.createElement("li");
            li.classList.add("dot");
            indicatorsWrapper.append(li);
        }
        const dots = indicatorsWrapper.querySelectorAll(".dot");
        dots.forEach((dot, i) => {
            dot.addEventListener("click", () => {
                slides[currentSlide].style.display = 'none';
                currentSlide = i;
                slides[currentSlide].style.display = 'block';
                if (current) current.textContent = `0${currentSlide + 1}`;
                updateDot();
            });
        });
    }

    function updateDot() {
        const dots = indicatorsWrapper.querySelectorAll(".dot");
        dots.forEach((item, i) => item.style.opacity = i === currentSlide ? 1 : 0.5);
    }

    function slide(btnNext, btnPrev, slides) {
        if (!slides.length) return;
        slides.forEach(item => item.style.display = 'none');
        slides[0].style.display = "block";
        if (current) current.textContent = `0${currentSlide + 1}`;
        updateDot();

        btnNext?.addEventListener("click", () => {
            slides[currentSlide].style.display = 'none';
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].style.display = 'block';
            if (current) current.textContent = `0${currentSlide + 1}`;
            updateDot();
        });

        btnPrev?.addEventListener('click', () => {
            slides[currentSlide].style.display = 'none';
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            slides[currentSlide].style.display = 'block';
            if (current) current.textContent = `0${currentSlide + 1}`;
            updateDot();
        });
    }

    dotSwitch(offerSlide);
    slide(slideNext, slidePrev, offerSlide);
}
export default slider;
