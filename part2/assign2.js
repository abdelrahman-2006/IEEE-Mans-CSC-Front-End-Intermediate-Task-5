let classesToAdd = document.getElementsByClassName('classes-to-add')[0];
let classesToRemove = document.getElementsByClassName('classes-to-remove')[0];
let currentElement = document.getElementsByTagName('div')[1];
let listedClasses = document.getElementsByClassName('classes-list')[0].getElementsByTagName('div')[0];
let classList = orderAlphabet([...currentElement.classList]);

createDivsForExistingClasses(classList)

classesToAdd.addEventListener('blur', () => {
    if(classesToAdd != null) {
        classes = classesToAdd.value.split(' ');

        for(let className of classes) {
            if(!currentElement.classList.contains(className.toLowerCase())) {
                currentElement.classList.add(className.toLowerCase());
            }
        }
        classList = orderAlphabet([...currentElement.classList]);
        
        classesToAdd.value = '';
        createDivsForExistingClasses(classList);
    }
});

classesToRemove.addEventListener('blur', () => {
    if(classesToRemove != null) {
        classes = classesToRemove.value.split(' ');

        for(let className of classes) {
            if(className != null && currentElement.classList.contains(className.toLowerCase())) {
                currentElement.classList.remove(className.toLowerCase());
            }
        }
        classList = orderAlphabet([...currentElement.classList]);
        
        classesToRemove.value = '';
        createDivsForExistingClasses(classList);

    }
});

function orderAlphabet(arr) {
    return arr.sort((a, b) => a.localeCompare(b));
}

function createDivsForExistingClasses(arr) {
    listedClasses.innerHTML = '';
    if(arr.length === 0) {
        listedClasses.innerHTML = 'No Classes To Show';
        return;
    }
    for(let element of arr){
        let createdSpan = document.createElement('span');
        createdSpan.textContent = element;
        listedClasses.append(createdSpan);
    }
    
}