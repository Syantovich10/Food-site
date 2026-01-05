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

export default calc;