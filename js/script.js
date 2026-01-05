import tabs from './modules/tabs';
import modal from './modules/modal';
import timer from './modules/timer';
import cards from './modules/cards';
import calc from './modules/calc';
import forms from './modules/forms';
import slider from './modules/slider';

document.addEventListener('DOMContentLoaded', () => {


    tabs('.tabheader__item', '.tabcontent', '.tabheader__items');
    modal('.modal', '.modal__content', ".btn", ".modal__close", ".modal__input");
    timer('2027-06-11', '.timer', '#days', '#hours', '#minutes', '#seconds');
    cards();
    calc();
    console.log(document.querySelectorAll('form'));
    forms('.modal', 'form', '.modal__dialog');
    slider({
        slideItem: '.offer__slide',
        slider: '.offer__slider',
        curSlide: '#current',
        nextSlide: '.offer__slider-next',
        prevSlide: '.offer__slider-prev'
    });
});









