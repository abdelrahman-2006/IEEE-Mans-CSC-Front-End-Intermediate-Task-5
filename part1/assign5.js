let imgs = document.getElementsByTagName('img');

for(img of imgs) {
    if(img.hasAttribute('alt')) {
        img.setAttribute('alt', 'old');
    } else {
        img.setAttribute('alt', 'Elzero New');
    }
}