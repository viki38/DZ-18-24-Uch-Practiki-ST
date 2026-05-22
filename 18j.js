let input = document.querySelector('#input');
let list = document.querySelector('#list');

input.addEventListener('keypress', function(event) {
    if (event.key == 'Enter') {
        let taskText = input.value.trim();
        if (taskText !== '') {
            let newLi = document.createElement('li');
            newLi.textContent = taskText;
            list.appendChild(newLi);
            input.value = '';
        }
    }
});
