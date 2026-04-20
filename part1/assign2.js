for(i = 0; i < 10; i++) {
    let div = document.createElement('div');
    let img = document.createElement('img');
    img.setAttribute('decoding', 'async');
    img.setAttribute('src', '#');
    img.setAttribute('alt', '');
    div.append(img);
    document.body.append(div);
}
let imgs = document.getElementsByTagName('img')
for(let tag of imgs) {
    tag.alt = 'Elzero logo';
    tag.src = 'https://elzero.org/wp-content/themes/elzero/imgs/logo.png';
}