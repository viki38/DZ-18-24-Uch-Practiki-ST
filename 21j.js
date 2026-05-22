const taskList = document.getElementById('list');
taskList.querySelectorAll('li').forEach(li => {
  let mark = document.createElement('span');
  mark.classList.add('mark');
  mark.textContent = 'сделано';
  
  mark.addEventListener('click', function() {
    const listItem = this.closest('li');
    listItem.classList.add('done');
  });
  
  li.appendChild(mark);
});
