document.body.addEventListener('click', (e) => {
    if(e.target !== document.body) {
    console.log(`this is a ${e.target.tagName.toLowerCase()}`)
    }
});