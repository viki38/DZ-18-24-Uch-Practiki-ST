let remove = document.createElement('span');
remove.classList.add('remove');
remove.textContent = 'удалить';
remove.addEventListener('click', function() {
    const liToRemove = this.closest('li');
    if (liToRemove) {
        liToRemove.remove();
    }
});
li.appendChild(remove);
