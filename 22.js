let task = document.createElement('span');
task.classList.add('task');
task.textContent = this.value;
task.addEventListener('dblclick', function() {
    const currentText = this.textContent;
    const input = document.createElement('input');
    input.classList.add('edit-input');
    input.value = currentText;
    this.replaceWith(input);
    input.focus();
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const newText = this.value.trim();
            const newSpan = document.createElement('span');
            newSpan.classList.add('task');
            newSpan.textContent = newText;
            newSpan.addEventListener('dblclick', arguments.callee);
            this.replaceWith(newSpan);
        }
    });
    input.addEventListener('blur', function() {
        const newText = this.value.trim() || currentText;
        const newSpan = document.createElement('span');
        newSpan.classList.add('task');
        newSpan.textContent = newText;
        newSpan.addEventListener('dblclick', arguments.callee);
        this.replaceWith(newSpan);
    });
});
li.appendChild(task);
