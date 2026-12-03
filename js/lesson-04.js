// --/!Завдання 1:--/


// 1 - отримай body елемент і виведи його в консоль;

// const bodyEl = document.querySelector("body");
// console.log(bodyEl);

// 2 - отримай елемент id="title" і виведи його в консоль;

// const titleEl = document.querySelector("#title");
// console.log(titleEl);

// 3 - отримай елемент class="list" і виведи його в консоль;

// const listEl = document.querySelector(".list");
// console.log(listEl);

// 4 - отримай всі елементи з атрибутом data-topic і виведи їх в консоль;

// const dataItemEl = document.querySelectorAll("[data-topic]");
// console.log(dataItemEl);


// 5 - отримай перший елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;

// console.log(listEl.firstElementChild);
// console.log(dataItemEl[0]);
// const firstTopicEl = document.querySelector("[data-topic]");
// console.log(firstTopicEl);


// 6 - отримай останній елемент з списку всіх елементів з атрибутом data-topic і виведи його в консоль;

// console.log(listEl.lastElementChild);
// const lastElementIndex = dataItemEl.length - 1;
// console.log(dataItemEl[lastElementIndex]);


// 7 - який елемент є сусідом для h1? Знайти і виведи його в консоль;

// console.log(titleEl.nextElementSibling);


// 8 - по тегу h3 знайти всі заголовки та виведи їх у консоль;
// 9 - для кожного елмента h3 додай class="active", який змінить колір заголовка на червоний колір
// const titleElh3 = document.querySelectorAll("h3");
// console.log(titleElh3);

// titleElh3.forEach(el => {
//     el.classList.add("active");
//     console.log(el.textContent);
// })
// console.log(titleElh3);

// 10 - знайти елемент li який має атрибут data-topic з значенням "navigation" і виведи його в консоль;

// const navListEl = document.querySelector("li[data-topic='navigation']");
// console.log(navListEl.dataset.topic);

// 11 - додай для знайденого елемента data-topic="navigation" атрибут style і зроби його backgroundColor жовтим

// navListEl.style.backgroundColor = "yellow";
// console.log(navListEl);


// 12 - у елемента data-topic="navigation" знайди елемент р і зміни його текст на "Я змінив тут текст!".

// const itemEl = navListEl.lastElementChild;
// itemEl.textContent = "Я змінив тут текст!";
// console.log(itemEl);

// navListEl.querySelector("p").textContent = 'Я змінив тут текст!';

// document.querySelector("[data-topic = 'navigation'] p").textContent = 'Я змінив тут текст!'
    

// 13 - створи const currentTopic = "manipulation"; після цього знайди елемент у якогоо атрибут data-topic має значення, яке зберігається у змінній currentTopic і виведи його в консоль;

// const currentTopic = "manipulation";

// const topicManipulation = document.querySelector(`[data-topic = ${currentTopic}]`);
// console.log(topicManipulation);


// dataItemEl.forEach(ele => {
//     if (ele.dataset.topic !== currentTopic) {
//         return ele;
//     }
//     console.log(ele);
// })


// 14 - додай до знайденого елемента атрибут style і зроби його backgroundColor блакитним;

// topicManipulation.style.backgroundColor = "lightblue";

// 15 - знайти в документі заголовок, який має class="completed" і виведи його в консоль;

// const titleCompleted = document.querySelector(".completed");
// console.log(titleCompleted);


// const title = document.querySelectorAll('h3');

// title.forEach(element => {
//     if (!element.classList.contains("completed")) {
//         return element;
//    }
//     console.log(element);
// })
 


// 16 - видали елемент li в якому знаходиться заголовок, який має class="completed"

// titleCompleted.parentNode.remove();
// titleCompleted.closest("li").remove();


// 17 - після заголовка h1 (перед списком) додай новий елемент p і задай йому наступний текст: "Об'єктна модель документа (Document Object Model)"

// const markup ="<p class='item-text'>Об'єктна модель документа (Document Object Model)</p>";
// titleEl.insertAdjacentHTML("afterend", markup);


// const newTextItem = document.createElement("p");
// newTextItem.textContent = "Об'єктна модель документа (Document Object Model)";
// titleEl.after(newTextItem);


// 18 - додай новий елемент списку у кінець списка, його заголовок це - "Властивість innerHTML" а опис (р) - "Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу". тобто, потрібно створити елемент LI потім наповнити H3 та P і готову LI закинути у кінець списку

// const liElement = document.createElement("li");
// const h3Element = document.createElement("h3");
// const paragrafElement = document.createElement("p");
// h3Element.textContent = "Властивість innerHTML";
// paragrafElement.textContent = "Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу";
// liElement.append(h3Element, paragrafElement);
// listEl.append(liElement);


// 19 - зроби це саме, але використовуй шаблонні рядки та метод insertAdjacentHTML()
//


// const markupEl = `<li><h3>Властивість innerHTML</h3> <p>Ще один спосіб створити DOM-елементи і помістити їх в дерево - це використовувати рядки з тегами і дозволити браузеру зробити всю важку роботу</p></li>`

// listEl.insertAdjacentHTML("beforeend", markupEl);
// console.log(markupEl);


// 20 - очисти список

// listEl.innerHTML = "";


// --/ Завдання 2:--/


// Створіть контейнер div (з класом number-container) в HTML-документі
// та динамічно створіть 100 блоків (з класом number) наповнивши їх рандомними
// числами від 1 до 100 і додайте їх до контейнера div(numberContainer).
// Парні числа повинні мати зелений фон (додати клас even),
// Непарні числа - жовтий фон (додати клас odd).

// const randomNumber = () => Math.floor(Math.random() * 100) + 1;

// const container = document.querySelector(".number-container");
// const blockNumbers = [];
// for (let i = 0; i < 100; i++) {
//     const block = document.createElement("div");
//     block.classList.add("number");
//     block.textContent = randomNumber();
//     if (block.textContent % 2 === 0) {
//         block.classList.add("even")
//     } else {
//         block.classList.add("odd")
//     }
//     blockNumbers.push(block);
// }
// container.append(...blockNumbers);





// --/ Завдання 3:--/



// Form Events, Input, Focus, Blur and Submit.

// Використовуй шаблон форми з файлу html.

// 1 - При події `input`, якщо користувач ввів в поле більше
// 6 символів то додати клас `success`. Якщо ж символів менше аніж 6,
// то клас `error`

// const textInput = document.querySelector(".js-username-input");
// textInput.addEventListener("input", ({ target }) => {
//     if (target.value.length > 6) {
//         target.classList.add("success");
//         target.classList.remove("error")
//     } else {
//         target.classList.add("error");
//         target.classList.remove("success");
//     }
// })



// 2 - При події `focus` зроби перевірку на пустоту поля інпута,
// якщо ж поле пусте, то зроби `outline` => `'3px solid red'`,
// якщо при фокусі поле непусте, то `outline` => `'3px solid green'`

// textInput.addEventListener("focus", ({target}) => {
//     if (target.value.length === 0) {
//         target.style.outline = "3px solid red";
//     } else {
//         target.style.outline = "3px solid green";
//     }
// });


// 3 - При події `blur` зроби перевірку на пустоту поля інпута,
// якщо ж поле пусте, то зроби `outline` => `'3px solid red'`,
// якщо при фокусі поле непусте, то `outline` => `'3px solid lime'`

// textInput.addEventListener("blur", ({ target }) => {
//      if (target.value.trim().length === 0) {
//         target.style.outline = "3px solid red";
//     } else {
//         target.style.outline = "3px solid lime";
//     }
// })

// 4 - При події `submit`. Відміни поведінку браузера по змовчуванню.
// Дістань данні з інпуту і чек боксу, зроби перевірку,
// що інпут не порожній, також, що нажатий чек бокс у положення true,
// якщо користувач все виконав вірно, збери данні (userName)
// у обьект і виведи у консоль. У разі, якщо користувач не виконав
// одну із умов, виведи повідомлення. Також при події інпут реалізуй додавання
// ім`я користувача у span, замість слова "Anonymous".
// Якщо користувач ввів ім`я, а потім видалив, зроби так,
// щоб на місце повернулось дефолтне знаяення "Anonymous".
// При відправці форми, очисти інпут, верни чек бокс у положення
// false, верни дефолтне значення "Anonymous" у span.

// const form = document.querySelector(".js-contact-form");
// const span = document.querySelector(".js-username-output");
// form.addEventListener("submit", (event) => {
//     event.preventDefault();
//     const { userName, accept } = event.target.elements;
//     const username = userName.value.trim();
//     const checkbox = accept.checked;
   
//     if (username === "" || !checkbox) {
//         alert("Please fill in all the fields!");
//         return;
//     }
//     console.log({ userName: username });
//     span.textContent = "Anonymous";
//     form.reset();  
// })


// form.addEventListener("input", (event) => {
//     if (textInput.value.trim() === "") {
//         span.textContent = "Anonymous";
//     } else {
//         span.textContent = textInput.value.trim();
//     }
// })




// --/ Завдання 4:--/


// Використовуй шаблон розмітки з файлу html та напиши наступний функціонал:
// При кліку на кнопку "Зменшити" квадрат стає меньшим на 20 пікселів,
// При кліку на кнопку "Збільшити" - квадрат стає більшим на 20 пікселів.

// const box = document.querySelector(".box");
// const btnDecrease = document.querySelector("#decrease");
// const btnIncrease = document.querySelector("#increase");
// btnDecrease.addEventListener("click", handleClick);
// btnIncrease.addEventListener("click", handleClick);
// function handleClick(event) {
//     const width = parseInt(getComputedStyle(box).width);
//     const height = parseInt(getComputedStyle(box).height);

//     if (event.target === btnDecrease) {
//         box.style.width = `${width - 20}px`;
//         box.style.height = `${width - 20}px`;
//     } else {
//         box.style.width = `${width + 20}px`;
//         box.style.height = `${width + 20}px`;
//     }
// }


