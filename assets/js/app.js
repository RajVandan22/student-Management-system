let cl = console.log;
const studentForm = document.getElementById('studentForm');
const fnameControl = document.getElementById('fname');
const mnameControl = document.getElementById('mname');
const lnameControl = document.getElementById('lname');
const emailControl = document.getElementById('email');
const contactControl = document.getElementById('contact');
let maleRadioBtn = document.getElementById('male');
let femaleRadioBtn = document.getElementById('female');
let otherRadioBtn = document.getElementById('other');
let science = document.getElementById('science');
let mathematics = document.getElementById('mathematics');
let computer = document.getElementById('cs');
let history1 = document.getElementById('history');
const submitBtn = document.getElementById('submitBtn');
const updateBtn = document.getElementById('updateBtn');
const studentInfo = document.getElementById('studentInfo');
// cl(studentForm.elements);
let studentArr = [{
    id:Date.now(),
    fname:'vandana',
    mname:'Raj',
    lname:'Patil',
    email:'vanducomp!@gmail.com',
    contact:9712468136,
    gender:'female',
    subjects:['science','mathematice'],
},
{
    id:Date.now() + 1000,
    fname:'Himanshu',
    mname:'Raj',
    lname:'Patil',
    email:'Himanshu!@gmail.com',
    contact:9712468138,
    gender:'male',
    subjects:['science','computer'],
}
]
if(!localStorage.getItem('studentArrs')){
    localStorage.setItem('studentArrs',JSON.stringify(studentArr));

}
// localStorage.setItem('studentArrs',JSON.stringify(studentArr));
let studentArrs = JSON.parse(localStorage.getItem('studentArrs'));
cl(studentArrs);
function createStudentData(arr){
    let result = '';
    arr.forEach((ele,i) =>{
        result += ` <tr id="${ele.id}">
                            <td>${i + 1 }</td>
                            <td>${ele.fname}</td>
                            <td>${ele.mname}</td>
                            <td>${ele.lname}</td>
                            <td>${ele.email}</td>
                            <td>${ele.contact}</td>
                            <td>${ele.gender}</td>
                            <td>${ele.subjects}</td>
                            <td><button type='button' onclick="onstdEdit(this)" class="btn btn-primary" role='button'>Edit</button></td>
                            <td><button type='button' onclick="onstdDelete(this)" class="btn btn-danger" role='button'>Delete</button></td>
                        </tr>`
    })
    studentInfo.innerHTML = result;
}
createStudentData(studentArrs);

function onStddataAdd(eve){
    eve.preventDefault();
    // cl('click');
    // if(localStorage.getItem('editId')){
    //     onstdUpdate();
    // }
    let gender = document.querySelector('input[name ="gender"]:checked').value;
    // cl(gender);
    let subjects = [...document.querySelectorAll('input[name="subject"]:checked')].map(ele => ele.value);
    // cl(subjects);
    let studentObj = {
        id:Date.now(),
        fname:fnameControl.value,
        mname:mnameControl.value,
        lname:lnameControl.value,
        email:emailControl.value,
        contact:contactControl.value,
        gender:gender,
        subjects:subjects,
    }
    // cl(studentObj);
    studentArrs.push(studentObj);
    // cl(studentArrs);
    localStorage.setItem('studentArrs',JSON.stringify(studentArrs));
    let tr = document.createElement('tr')
    tr.id = studentObj.id;
    tr.innerHTML = `<td>${studentArrs.length }</td>
                            <td>${studentObj.fname}</td>
                            <td>${studentObj.mname}</td>
                            <td>${studentObj.lname}</td>
                            <td>${studentObj.email}</td>
                            <td>${studentObj.contact}</td>
                            <td>${studentObj.gender}</td>
                            <td>${studentObj.subjects}</td>
                            <td><button type='button' onclick="onstdEdit(this)"  class="btn btn-primary" role='button'>Edit</button></td>
                            <td><button type='button' onclick="onstdDelete(this)" class="btn btn-danger" role='button'>Delete</button></td>`
    studentInfo.append(tr);
    studentForm.reset();
    
    Swal.fire({
    title: "Student Added Successfully!!!",
    icon: "success",
    draggable: true
    });

}
function onstdEdit(ele){
    let editedId = +ele.closest('tr').id;
    // cl(editedId);
    localStorage.setItem('editId',JSON.stringify(editedId));
    let editedObj = studentArrs.find(ele => ele.id === editedId);
    // cl(editedObj);
    // cl(editedObj.fname);
    fnameControl.value = editedObj.fname;
    mnameControl.value = editedObj.mname;
    lnameControl.value = editedObj.lname;
    emailControl.value = editedObj.email;
    contactControl.value = editedObj.contact;
    femaleRadioBtn.checked  = false;
    maleRadioBtn.checked  = false;
    otherRadioBtn.checked  = false;
    if (editedObj.gender === 'female') {
        femaleRadioBtn.checked  = true;
    } else if (editedObj.gender === 'male') {
        maleRadioBtn.checked  = true;
    } else if (editedObj.gender === 'other') {
        otherRadioBtn.checked  = true;
    }
    // First uncheck all
    science.checked = false;
    mathematics.checked = false;
    computer.checked = false;
    history1.checked = false;
    editedObj.subjects.forEach(sub => {
        if(sub === 'science'){
            science.checked = true;
        }else if(sub === 'mathematics'){
            mathematics.checked = true;
        }else if(sub === 'computer'){
            computer.checked = true;
        }else if(sub ===  'history'){
            history1.checked = true;
        }
    })
    submitBtn.classList.add('d-none');
    updateBtn.classList.remove('d-none');
}
function onstdUpdate(){
    let updateId = JSON.parse(localStorage.getItem('editId'));
    // cl(updateId);
    localStorage.removeItem(updateId);
    let gender = document.querySelector('input[name ="gender"]:checked').value;
    // cl(gender);
    let subjects = [...document.querySelectorAll('input[name="subject"]:checked')].map(ele => ele.value);
    // cl(subjects);
    let updateObj = {
        id:updateId,
        fname:fnameControl.value,
        mname:mnameControl.value,
        lname:lnameControl.value,
        email:emailControl.value,
        contact:contactControl.value,
        gender:gender,
        subjects:subjects,
    }
    // cl(updateObj);
    let findIndex = studentArrs.findIndex(ele => ele.id === updateObj.id)
    // cl(findIndex);
    studentArrs[findIndex] = updateObj;
    // cl(studentArrs);
    localStorage.setItem('studentArrs',JSON.stringify(studentArrs));
    let tr = document.getElementById(updateId);
    // cl(tr);
    tr.innerHTML = `<td>${findIndex + 1}</td>
                            <td>${updateObj.fname}</td>
                            <td>${updateObj.mname}</td>
                            <td>${updateObj.lname}</td>
                            <td>${updateObj.email}</td>
                            <td>${updateObj.contact}</td>
                            <td>${updateObj.gender}</td>
                            <td>${updateObj.subjects}</td>
                            <td><button type='button' onclick="onstdEdit(this)"  class="btn btn-primary" role='button'>Edit</button></td>
                            <td><button type='button' onclick="onstdDelete(this)" class="btn btn-danger" role='button'>Delete</button></td>
                    `
    studentForm.reset();
    submitBtn.classList.remove('d-none');
    updateBtn.classList.add('d-none');
    
    Swal.fire({
    title: "Student Record Updated Successfully!!!",
    icon: "success",
    draggable: true
    });

}
function onstdDelete(ele){
    let deletedId = +ele.closest('tr').id;
    // cl(deletedId);
    let message = confirm(`Are you sure want to delete ${deletedId} ?`)
    if(message){
         let findIndex = studentArrs.findIndex(ele => ele.id === deletedId);
    // cl(findIndex);
    studentArrs.splice(findIndex,1);
    localStorage.setItem('studentArrs',JSON.stringify(studentArrs));
    ele.closest('tr').remove();
    
    let tr = document.querySelectorAll('tbody tr');
    // cl(tr);
    tr.forEach((ele,i) => {
        cl(ele.firstElementChild);
        ele.querySelector("td").innerText = i + 1
        
        // ele.firstElementChild.innerText = i + 1;
    })
  
    Swal.fire({
    title: "Student Record Deleted Successfully!!!",
    icon: "success",
    draggable: true
    });
    }
   

   

}
studentForm.addEventListener('submit',onStddataAdd);
updateBtn.addEventListener('click',onstdUpdate);