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

export default forms;