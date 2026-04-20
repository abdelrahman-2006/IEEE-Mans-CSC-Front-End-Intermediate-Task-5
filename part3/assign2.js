let background = document.createElement('div');
let popup = document.createElement('div');
let closeButton = document.createElement('div');
let header = document.createElement('h1');
let paragraph = document.createElement('p');

paragraph.textContent = 'Welcome To Elzero Web School';
header.textContent = 'Welcome';
closeButton.textContent = 'x';
closeButton.classList.add('close-button');
background.classList.add('background');
popup.classList.add('popup');


document.body.style.cssText = `
    margin: 0;
    background-color: #333333;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    font-family: Arial, Helvetica, sans-serif;
`;

background.style.cssText = `
    background-color: #dedede;
    width: 800px;
    height: 400px;
    display: flex;
    justify-content: center;
    align-items: center;
`;

popup.style.cssText = `
    border: 1px solid #b5b5b5;
    width: 600px;
    padding: 60px 20px;
    position: relative; 
    text-align: center;
`;

closeButton.style.cssText = `
    position: absolute;
    top: -15px;
    right: -15px;
    width: 30px;
    height: 30px;
    background-color: #e50000;
    color: white;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: bold;
    font-size: 16px;
    cursor: pointer;
`;

header.style.cssText = `
    margin: 0 0 15px 0;
    color: #000000;
    font-size: 28px;
`;

paragraph.style.cssText = `
    margin: 0;
    color: #1a1a1a;
    font-size: 18px;
`;

popup.append(closeButton, header, paragraph);
background.append(popup);
document.body.append(background);

    closeButton.addEventListener('click', () => {
    background.remove()
});