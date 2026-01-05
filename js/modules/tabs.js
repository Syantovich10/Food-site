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

export default tabs;