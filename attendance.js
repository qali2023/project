
let students = [];

// DOM Elements//
const form = document.getElementById('attendanceForm');
const nameInput = document.getElementById('studentName');
const idInput = document.getElementById('studentId');
const list = document.getElementById('attendanceList');
const emptyMsg = document.getElementById('emptyMessage');


form.addEventListener('submit', addStudent);
document.getElementById('clearButton').addEventListener('click', clearForm);



function addStudent(e) {
    e.preventDefault(); 
    

    if (!validate()) return;
    
    
    const student = {
        id: idInput.value.trim(),
        name: nameInput.value.trim()
    };
    
    students.push(student);
    
    
    updateList();
    

    clearForm();
}


function validate() {
    let isValid = true;
    
    // Validate name//
    if (nameInput.value.trim().length < 2) {
        document.getElementById('nameError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('nameError').style.display = 'none';
    }
    
    // Validate ID
    if (idInput.value.trim().length < 2) {
        document.getElementById('idError').style.display = 'block';
        isValid = false;
    } else {
        document.getElementById('idError').style.display = 'none';
    }
    
    return isValid;
}


function updateList() {
    list.innerHTML = '';
    
    if (students.length === 0) {
        emptyMsg.style.display = 'block';
        return;
    }
    
    emptyMsg.style.display = 'none';
    
    students.forEach((student, index) => {
        const item = document.createElement('div');
        item.className = 'list-item';
        item.innerHTML = `
            <div>${student.id}</div>
            <div>${student.name}</div>
            <div>
                <button class="delete-btn" onclick="deleteStudent(${index})">
                    <i class="fas fa-trash-alt"></i> Ka saar
                </button>
            </div>
        `;
        list.appendChild(item);
    });
}


function deleteStudent(index) {
    students.splice(index, 1);
    updateList();
}


function clearForm() {
    nameInput.value = '';
    idInput.value = '';
    nameInput.focus();
}