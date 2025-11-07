// // --- Завдання 1: Галерея зображень, що гортаться клавішами ---
// const gallery = document.querySelector(".gallery");

// document.addEventListener("keydown", (event) => {
//   const scrollAmount = 320; // ширина картинки + відступ
//   if (event.key === "ArrowRight") {
//     gallery.scrollBy({ left: scrollAmount, behavior: "smooth" });
//   } else if (event.key === "ArrowLeft") {
//     gallery.scrollBy({ left: -scrollAmount, behavior: "smooth" });
//   }
// });

// // --- Завдання 2: Створення та очищення колекції ---
// const controls = document.querySelector("#controls");
// const input = controls.querySelector("input");
// const createBtn = controls.querySelector('[data-action="render"]');
// const destroyBtn = controls.querySelector('[data-action="destroy"]');
// const boxes = document.querySelector("#boxes");

// createBtn.addEventListener("click", () => {
//   const amount = Number(input.value);
//   createBoxes(amount);
// });

// destroyBtn.addEventListener("click", destroyBoxes);

// function createBoxes(amount) {
//   destroyBoxes(); // очищає перед створенням нових
//   const fragment = document.createDocumentFragment();
//   let size = 30;

//   for (let i = 0; i < amount; i++) {
//     const div = document.createElement("div");
//     div.style.width = `${size}px`;
//     div.style.height = `${size}px`;
//     div.style.backgroundColor = getRandomColor();
//     div.style.borderRadius = "6px";
//     fragment.appendChild(div);
//     size += 10;
//   }

//   boxes.appendChild(fragment);
// }

// function destroyBoxes() {
//   boxes.innerHTML = "";
// }

// function getRandomColor() {
//   const r = Math.floor(Math.random() * 256);
//   const g = Math.floor(Math.random() * 256);
//   const b = Math.floor(Math.random() * 256);
//   return `rgb(${r}, ${g}, ${b})`;
// }




// --- Завдання 1: Галерея зображень, що гортаться клавішами ---
const gallery = document.querySelector('.gallery');

document.addEventListener('keydown', event => {
  const scrollAmount = 320; // ширина картинки + відступ
  if (event.key === 'ArrowRight') {
    gallery.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  } else if (event.key === 'ArrowLeft') {
    gallery.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  }
});

// --- Завдання 2: Створення та очищення колекції (надійніша версія) ---
const controls = document.querySelector('#controls');
if (!controls) {
  console.error('Не знайдено #controls — перевір index.html, чи є елемент з id="controls"');
} else {
  const input = controls.querySelector('input[type="number"]');
  const createBtn = controls.querySelector('[data-action="render"]');
  const destroyBtn = controls.querySelector('[data-action="destroy"]');
  const boxes = document.querySelector('#boxes');

  if (!input || !createBtn || !destroyBtn || !boxes) {
    console.error('Відсутній один з елементів (input, кнопки або #boxes). Перевір HTML.');
  } else {
    createBtn.addEventListener('click', () => {
      const raw = input.value.trim();
      const amount = raw === '' ? NaN : Number(raw);
      if (!Number.isInteger(amount) || amount < 0) {
        alert('Введи корректне ціле число >= 0');
        return;
      }
      if (amount > 1000) { // безпечно для браузера
        if (!confirm(`Ви хочете створити ${amount} елементів? Це може зайняти час.`)) return;
      }
      createBoxes(amount);
    });

    destroyBtn.addEventListener('click', destroyBoxes);

    function createBoxes(amount) {
      destroyBoxes(); // завжди очищаємо перед новим створенням
      if (amount === 0) return;

      const fragment = document.createDocumentFragment();
      let size = 30;
      // обмежимо щоб уникнути дуже великого DOM
      const safeAmount = Math.min(amount, 2000);

      for (let i = 0; i < safeAmount; i++) {
        const div = document.createElement('div');
        div.style.width = `${size}px`;
        div.style.height = `${size}px`;
        div.style.backgroundColor = getRandomColor();
        div.style.borderRadius = '6px';
        div.style.display = 'inline-block';
        div.style.margin = '5px';
        // додатковий клас для стилізації, якщо потрібно
        div.classList.add('box-item');
        fragment.appendChild(div);
        size += 10;
      }

      boxes.appendChild(fragment);
      console.log(`Створено ${safeAmount} елемент(ів).`);
    }

    function destroyBoxes() {
      boxes.innerHTML = '';
      console.log('Колекція очищена.');
    }

    function getRandomColor() {
      const r = Math.floor(Math.random() * 256);
      const g = Math.floor(Math.random() * 256);
      const b = Math.floor(Math.random() * 256);
      return `rgb(${r}, ${g}, ${b})`;
    }
  }
}
