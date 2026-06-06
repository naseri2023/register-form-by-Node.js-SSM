const firstname = document.querySelector('.firstname')
const lastname = document.querySelector('.lastname')
const password = document.querySelector('.password')
const form = document.querySelector('form')
let wrapUsersElem = document.querySelector("#wrap-users")
let modalContainer = document.querySelector("#delete-modal")
let editUserBtn =document.querySelector("#edit-modal")
const editFirstname = document.querySelector(".firstname_modal");
const editLastname = document.querySelector(".lastname_modal");
const editPassword = document.querySelector(".password_modal");

window.addEventListener("load",getAllUsers)

function getAllUsers() {
    fetch(`http://localhost:3000/api/users`)
        .then(res => res.json())
        .then(data => {
            wrapUsersElem.innerHTML = ""
            data.forEach(user => {
                wrapUsersElem.insertAdjacentHTML("beforeend",`
                <div class = "user">
                <div class = "user-profile-wrap">
                    <img class = "user-profile" src="img/noimg.png" alt="default-image">
                    <div class = "user-profile-description">
                        <h1 class="user-profile-name">${user.firstname} - ${user.lastname}</h1>
                        <h3 class="user-explanations">pass : ${user.password}</h3>
                    </div>
                </div>
                <div class="btn-groups-column">
                    <button class="delete-user-btn" onclick="deleteUser('${user.id}')"> delete </button>
                    <button class="edit-user-btn" onclick="editUser('${user.id}')"> edit </button>
                </div>
            </div>
`)
            })
        })
}

form.addEventListener('submit', (e) => {
    e.preventDefault()

    let apiUrl = `http://localhost:3000/api/new-user`

    let userInfo = {
        firstname: firstname.value,
        password: password.value,
        lastname: lastname.value,
    }
    fetch(apiUrl, {
        method: 'POST',
        body: JSON.stringify(userInfo),
        headers:{
            'content-type': 'application/json',
        }
    })
        .then(res => res.json())
        .then(data => {
            console.log(data)
            alert('New user has been added!')
            form.reset();
            getAllUsers()
        })
    .catch(err => console.log(err))
})

function deleteUser(id){

    userID = id
    modalContainer.classList.add("visible")
}

function rejectDeleteFunc(){
    modalContainer.classList.remove("visible")
}

function acceptDeleteFunc(){

    fetch(`http://localhost:3000/api/users/${userID}`,{
        method : "DELETE",
    }).then(res => {
        console.log(res)
        getAllUsers()
        rejectDeleteFunc()
    })
}

function editUser(id){
    userID = id
    console.log(id)
    editUserBtn.classList.add("visible")
}

function rejectEditFunc(){
    editUserBtn.classList.remove("visible")
}

function acceptEditFunc(){
    let userData = {
        firstname: editFirstname.value,
        lastname: editLastname.value,
        password: editPassword.value,
    }

    fetch(`http://localhost:3000/api/users/${userID}`,{
        method : "PUT",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify(userData)
    }).then(items =>{
        getAllUsers()
        rejectEditFunc()
    })
}

