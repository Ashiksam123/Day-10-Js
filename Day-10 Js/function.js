let dragBox = document.getElementById("dragBox"); 
let dropZone = document.getElementById("dropZone"); 
dragBox.addEventListener("dragstart", function(event) { 
event.dataTransfer.setData("text", event.target.id); 
}); 
 
dropZone.addEventListener("dragover", function(event) { 
event.preventDefault();
}); 
 
dropZone.addEventListener("drop", function(event) { 
event.preventDefault(); 
let draggedElement = 
document.getElementById(event.dataTransfer.getData("text")); 
dropZone.appendChild(draggedElement); 
dragBox.style.position = "static"; 
dropZone.innerHTML = "<b>Item Dropped Successfully!</b>"; 
}); 

// smi-2

 const input = document.getElementById('keyInput');
    const lastKey = document.getElementById('lastKey');
    const keyList = document.getElementById('keyList');

    input.addEventListener('keydown', (e) => {
      const key = e.key;
      lastKey.textContent = key;
      
      const span = document.createElement('span');
      span.textContent = key + ' ';
      keyList.appendChild(span);
    });

    // mp-1

      let count = 0;
    const countDisplay = document.getElementById('countDisplay');
    const clickBtn = document.getElementById('clickBtn');
    const resetBtn = document.getElementById('resetBtn');

    clickBtn.addEventListener('click', () => {
      count++;
      countDisplay.textContent = `Count: ${count}`;
    });

    resetBtn.addEventListener('click', () => {
      count = 0;
      countDisplay.textContent = `Count: ${count}`;
    });

    // mp-2

    let imageInput = document.getElementById('imageInput');
    let preview = document.getElementById('preview');

    imageInput.addEventListener('change', () => {
      let file = imageInput.files[0];
      if (file) {
        let reader = new FileReader();
        reader.onload = function(e) {
          preview.src = e.target.result;
        };
        reader.readAsDataURL(file);
      } else {
        preview.src = '';
      }
    });