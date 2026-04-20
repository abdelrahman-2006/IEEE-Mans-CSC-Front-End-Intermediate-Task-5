let counterDiv = document.createElement('div')
counterDiv.textContent = '10'
document.body.append(counterDiv)
let counting = setInterval(countDown, 1000)

function countDown() {
    if(counterDiv.textContent == 0) {
        clearInterval(counting);
        return;
    }
    counterDiv.textContent -= 1;
}