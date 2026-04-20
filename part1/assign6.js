let result = document.getElementsByClassName('results')[0];
let submit = document.getElementsByName('create')[0];
let elements;
let textContent;
let number;
let text;
let type;


submit.addEventListener('click', (e) => {
    e.preventDefault()
    result.innerHTML = ''
    elements = document.getElementsByName('elements')[0];
    textContent = document.getElementsByName('texts')[0];
    number = elements.value;
    text = textContent.value;
    type = document.getElementsByTagName('select')[0].value;


    for(let i = 1; i <= number; i++) {
        let newContainer = document.createElement(type.toLowerCase());
        newContainer.setAttribute('class', 'box');
        newContainer.setAttribute('title', 'elelment');
        newContainer.setAttribute('id', `id-${i}`);
        newContainer.textContent = text;
        result.append(newContainer);
    }
});