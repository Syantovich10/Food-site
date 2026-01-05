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

export default cards;
