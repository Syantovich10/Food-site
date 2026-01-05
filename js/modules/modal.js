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

export default modal;