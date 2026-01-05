/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./js/modules/calc.js"
/*!****************************!*\
  !*** ./js/modules/calc.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function calc() {
    const result = document.querySelector(".calculating__result"),
        female = document.querySelector("#female"),
        male = document.querySelector("#male"),
        gender = document.querySelector('#gender'),
        active = document.querySelector("#active"),
        height = document.querySelector("#height"),
        weight = document.querySelector("#weight"),
        age = document.querySelector("#age"),
        low = document.querySelector("#low"),
        small = document.querySelector("#small"),
        medium = document.querySelector("#medium"),
        high = document.querySelector("#high"),
        spanResult = result.querySelector("span"),
        activValue = {
            low: 1.2,
            small: 1.375,
            medium: 1.55,
            high: 1.725
        };

    spanResult.textContent = '____';
    let valueParametrs = {},
        activity = 1.2;

    function localCalculator() {
        const savedActivity = localStorage.getItem("activity");
        const savedGender = localStorage.getItem("gender");

        if (savedActivity) {

            [low, small, medium, high].forEach(el => el.classList.remove("calculating__choose-item_active"));
            document.querySelector(`#${savedActivity}`).classList.add("calculating__choose-item_active");
        }

        if (savedGender) {
            [female, male].forEach(el => el.classList.remove("calculating__choose-item_active"));
            document.querySelector(`#${savedGender}`).classList.add("calculating__choose-item_active");
        }
        bmr();
    }

    localCalculator();
    function selectToggle(...items) {
        items.forEach(item => {
            item.addEventListener('click', () => {
                items.forEach(el => {
                    el.classList.remove('calculating__choose-item_active');
                });
                item.classList.add("calculating__choose-item_active");
                localStorage.setItem("activity", active.querySelector('.calculating__choose-item_active').id);
                localStorage.setItem("gender", gender.querySelector('.calculating__choose-item_active').id);
                bmr();


            });
        });
    };

    selectToggle(female, male);
    selectToggle(low, small, medium, high);
    constitution(height, weight, age);

    function constitution(...items) {
        items.forEach((item, i) => {
            item.addEventListener('input', () => {
                if (item.value.match(/\D/g)) {
                    item.style.border = '1px solid red'
                } else {
                    item.style.border = 'none'
                }
                valueParametrs[item.id] = +item.value;
                bmr();
            });
        });
    };
    function bmr() {
        activitys();

        let activeGender = gender.querySelector(".calculating__choose-item_active")
        if (valueParametrs.weight && valueParametrs.height && valueParametrs.age && activeGender) {
            if (activeGender.id === 'male') {
                spanResult.textContent = Math.floor((88.36 + (13.4 * valueParametrs.weight) + (4.8 * valueParametrs.height) - (5.7 * valueParametrs.age)) * activity);

            } else if (activeGender.id === 'female') {
                spanResult.textContent = Math.floor((447.6 + (9.2 * valueParametrs.weight) + (3.1 * valueParametrs.height) - (4.3 * valueParametrs.age)) * activity);
            }
        } else {
            spanResult.textContent = '____';
        };

    }

    function activitys() {
        let activActiv = active.querySelector(".calculating__choose-item_active")
        if (activActiv.id === "low") {
            activity = activValue.low
        } else if (activActiv.id === "small") {
            activity = activValue.small
        } else if (activActiv.id === "medium") {
            activity = activValue.medium
        } else if (activActiv.id === "high") {
            activity = activValue.high
        }
    }
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (calc);

/***/ },

/***/ "./js/modules/cards.js"
/*!*****************************!*\
  !*** ./js/modules/cards.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function cards() {

    class MenuItemCreate {
        constructor(img, alt, subtitle, descr, price, parentSelector) {
            this.img = img;
            this.alt = alt;
            this.subtitle = subtitle;
            this.descr = descr;
            this.price = price;
            this.parent = document.querySelector(parentSelector);
        }

        createItem() {
            this.parent.insertAdjacentHTML('beforeend', `
                <div class="menu__item">
                    <img src="${this.img}" alt="${this.alt}" />
                    <h3 class="menu__item-subtitle">Меню "${this.subtitle}"</h3>
                    <div class="menu__item-descr">${this.descr}</div>
                    <div class="menu__item-divider"></div>
                    <div class="menu__item-price">
                        <div class="menu__item-cost">Цена:</div>
                        <div class="menu__item-total"><span>${this.price}</span> грн/день</div>
                    </div>
                </div>
            `);
        }
    }

    const getResourse = async (url) => {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Could not fetch ${url}, status: ${res.status}`);
        }
        return await res.json();
    };

    getResourse('http://localhost:3000/menu')
        .then(data => {
            const container = document.querySelector('.menu .container');
            container.innerHTML = '';
            data.forEach(({ img, altimg, title, descr, price }) => {
                new MenuItemCreate(img, altimg, title, descr, price, '.menu .container').createItem();
            });
        });

}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (cards);


/***/ },

/***/ "./js/modules/forms.js"
/*!*****************************!*\
  !*** ./js/modules/forms.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function forms(modalBlock, formBlock, modalDialog) {
    const modal = document.querySelector(modalBlock);
    const forms = document.querySelectorAll(formBlock);

    const message = {
        loading: 'Загрузка',
        success: 'Спасибо! Скоро мы с вами свяжемся',
        failure: 'Что-то пошло не так...'
    }

    forms.forEach(item => {
        bindPostData(item);
    });


    const postData = async (url, data) => {
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json'
            },
            body: data
        });

        return await res.json();
    };

    function bindPostData(form) {

        form.addEventListener('submit', (e) => {

            e.preventDefault();

            let statusMessage = document.createElement('div');

            statusMessage.textContent = message.loading;

            form.append(statusMessage)


            const formData = new FormData(form);

            const json = JSON.stringify(Object.fromEntries(formData.entries()));


            postData('http://localhost:3000/requests', json)
                .then(data => {
                    console.log(data);
                    showThanksModal(message.success)
                    statusMessage.textContent = message.success;
                    statusMessage.remove();


                })
                .catch(() => {

                    showThanksModal(message.failure);

                })

                .finally(() => {
                    form.reset();


                })
        })
    }

    function showThanksModal(result) {
        const prevModalDialog = document.querySelector(modalDialog);
        prevModalDialog.style.display = 'none';
        modal.style.display = 'block';

        const thanksModal = document.createElement('div');
        thanksModal.classList.add('modal__dialog');
        thanksModal.innerHTML = `
        <div class="modal__content">
            <div class="modal__close">×</div>
            <div class="modal__title">${result}</div>
        </div>
    `;

        document.querySelector(modalBlock).append(thanksModal)


        setTimeout(() => {
            thanksModal.remove();
            prevModalDialog.style.display = 'block';
            modal.style.display = 'none';
        }, 3000);
    }
};

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (forms);

/***/ },

/***/ "./js/modules/modal.js"
/*!*****************************!*\
  !*** ./js/modules/modal.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function modal(modalBlock, modalWindow, openWindowBtn, crossModal, inputModal) {
    const modal = document.querySelector(modalBlock),
        modalContent = modal.querySelector(modalWindow),
        btns = document.querySelectorAll(openWindowBtn),
        close = document.querySelector(crossModal),
        modalInput = document.querySelectorAll(".modal__input");

    let timeOut = setTimeout(() => {
        modal.style.display = 'block';
    }, 5000);

    function openModal(btn) {
        clearTimeout(timeOut)
        for (let i = 0; i < 2; i++) {
            btn[i].addEventListener('click', () => {
                for (let k = 0; k < modalInput.length; k++) {
                    modalInput[k].value = '';
                };
                modal.style.display = 'block';

            })
        }
    }

    function closeModal() {
        close.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        modal.addEventListener('click', (event) => {
            if (!modalContent.contains(event.target)) {
                modal.style.display = 'none';
            }
        });
    }

    function showModalByScroll() {
        if (window.pageYOffset + document.documentElement.clientHeight >= document.documentElement.scrollHeight) {
            modal.style.display = 'block';
            window.removeEventListener('scroll', showModalByScroll);
        }
    }

    window.addEventListener('scroll', showModalByScroll);
    openModal(btns, btns.length);
    closeModal();
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (modal);

/***/ },

/***/ "./js/modules/slider.js"
/*!******************************!*\
  !*** ./js/modules/slider.js ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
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
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (slider);


/***/ },

/***/ "./js/modules/tabs.js"
/*!****************************!*\
  !*** ./js/modules/tabs.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function tabs(tabsItem, content, parentItems) {
    const tabs = document.querySelectorAll(tabsItem),
        tabsContent = document.querySelectorAll(content),
        tabsParent = document.querySelector(parentItems);
    function hideTabContent() {
        tabsContent.forEach(item => {
            item.style.display = 'none'
            item.classList.remove('fade')
        });

        tabs.forEach(item => {
            item.classList.remove('tabheader__item_active');
        });
    }
    function showTabContent(i = 0) {
        tabsContent[i].classList.add('fade')
        tabsContent[i].style.display = 'block';
        tabs[i].classList.add('tabheader__item_active')
    }

    hideTabContent();
    showTabContent();
    tabsParent.addEventListener('click', (event) => {
        const target = event.target;

        if (target && target.classList.contains('tabheader__item')) {
            tabs.forEach((item, i) => {
                if (target == item) {
                    hideTabContent();
                    showTabContent(i);
                }
            });
        }
    });
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (tabs);

/***/ },

/***/ "./js/modules/timer.js"
/*!*****************************!*\
  !*** ./js/modules/timer.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
function timer(time, timer, dayBlock, hourBlock, minuteBlock, secondBlock) {


    function getTimeRemaining(endTime) {
        const t = Date.parse(endTime) - Date.parse(new Date());
        const days = Math.floor(t / (1000 * 60 * 60 * 24));
        const hours = Math.floor((t / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((t / (1000 * 60)) % 60);
        const seconds = Math.floor((t / 1000) % 60);

        return {
            total: t,
            days,
            hours,
            minutes,
            seconds
        };
    }

    function getZero(num) {
        return (num >= 0 && num < 10) ? `0${num}` : num;
    }

    function setClock(selector, endtime) {
        const timer = document.querySelector(selector),
            days = timer.querySelector(dayBlock),
            hours = timer.querySelector(hourBlock),
            minutes = timer.querySelector(minuteBlock),
            seconds = timer.querySelector(secondBlock),
            timeInterval = setInterval(updateClock, 1000);

        updateClock();

        function updateClock() {
            const t = getTimeRemaining(endtime);

            days.innerHTML = getZero(t.days);
            hours.innerHTML = getZero(t.hours);
            minutes.innerHTML = getZero(t.minutes);
            seconds.innerHTML = getZero(t.seconds);

            if (t.total <= 0) {
                clearInterval(timeInterval);
                days.innerHTML = hours.innerHTML = minutes.innerHTML = seconds.innerHTML = '00';
            }
        }
    }

    setClock(timer, time);
}

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (timer);


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./js/script.js ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _modules_tabs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/tabs */ "./js/modules/tabs.js");
/* harmony import */ var _modules_modal__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/modal */ "./js/modules/modal.js");
/* harmony import */ var _modules_timer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/timer */ "./js/modules/timer.js");
/* harmony import */ var _modules_cards__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/cards */ "./js/modules/cards.js");
/* harmony import */ var _modules_calc__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/calc */ "./js/modules/calc.js");
/* harmony import */ var _modules_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/forms */ "./js/modules/forms.js");
/* harmony import */ var _modules_slider__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./modules/slider */ "./js/modules/slider.js");








document.addEventListener('DOMContentLoaded', () => {


    (0,_modules_tabs__WEBPACK_IMPORTED_MODULE_0__["default"])('.tabheader__item', '.tabcontent', '.tabheader__items');
    (0,_modules_modal__WEBPACK_IMPORTED_MODULE_1__["default"])('.modal', '.modal__content', ".btn", ".modal__close", ".modal__input");
    (0,_modules_timer__WEBPACK_IMPORTED_MODULE_2__["default"])('2027-06-11', '.timer', '#days', '#hours', '#minutes', '#seconds');
    (0,_modules_cards__WEBPACK_IMPORTED_MODULE_3__["default"])();
    (0,_modules_calc__WEBPACK_IMPORTED_MODULE_4__["default"])();
    console.log(document.querySelectorAll('form'));
    (0,_modules_forms__WEBPACK_IMPORTED_MODULE_5__["default"])('.modal', 'form', '.modal__dialog');
    (0,_modules_slider__WEBPACK_IMPORTED_MODULE_6__["default"])({
        slideItem: '.offer__slide',
        slider: '.offer__slider',
        curSlide: '#current',
        nextSlide: '.offer__slider-next',
        prevSlide: '.offer__slider-prev'
    });
});










})();

/******/ })()
;
//# sourceMappingURL=bundle.js.map