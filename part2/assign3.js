const p = document.getElementsByTagName('p')[0];
const ourElement = document.getElementsByClassName('our-element')[0];
const beforeDiv = document.createElement('div');
const afterDiv = document.createElement('div');

beforeDiv.classList.add('start');
beforeDiv.setAttribute("title", "Start Element");
beforeDiv.setAttribute("data-value", "Start");

afterDiv.classList.add('end');
afterDiv.setAttribute("title", "End Element");
afterDiv.setAttribute("data-value", "End");

p.remove();
ourElement.before(beforeDiv);
ourElement.after(afterDiv);