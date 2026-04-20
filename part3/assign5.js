let counterDiv = document.createElement('div')
counterDiv.textContent = '10'
document.body.append(counterDiv)
let counting = setInterval(countDown, 1000)

function countDown() {
    if(counterDiv.textContent == 0) {
        clearInterval(counting);
    window.open('https://Elzero.org', '_blank', 'width=400,height=400,top=0,left=400');
        return;
    }
    counterDiv.textContent -= 1;
}