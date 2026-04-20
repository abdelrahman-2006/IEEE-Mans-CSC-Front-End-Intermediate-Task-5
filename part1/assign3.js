let input = document.getElementsByTagName('input')[0];
input.addEventListener("input", () => {
    let inputValue = input.value;
    let result = document.getElementsByClassName('result')[0];
    result.innerHTML = `{${+inputValue}} USD Dollar = {${(+inputValue * 15.6).toFixed(2)}} Egyptian Pound`
});
