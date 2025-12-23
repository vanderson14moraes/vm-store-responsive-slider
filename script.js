
//Mapeamento de elementos
const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const items = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.dot');
const numbers = document.querySelector('.numbers');
const list = document.querySelector('.list');

//Variáveis de controle
let active = 0;
const total = items.length;
let timer;

//Funções
function update(direction) {
    document.querySelector('.item.active').classList.remove('active')
    document.querySelector('.dot.active').classList.remove('active')

    if (direction > 0) {
        active = active + 1

        if (active === total) {
            active = 0;
        }
    } else if (direction < 0) {
        active = active - 1

        if (active < 0) {
            active = total - 1;
        }
    }

    items[active].classList.add('active');
    dots[active].classList.add('active');


    numbers.textContent = String(active + 1).padStart(2, '0');
}

clearInterval(timer);
timer = setInterval(() => {
    update(1);
}, 8000);

//Eventos
prevButton.addEventListener('click', () => {
    update(-1);
});

nextButton.addEventListener('click', () => {
    update(1);
});