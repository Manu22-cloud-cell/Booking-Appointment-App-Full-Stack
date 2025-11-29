const API_URL = "http://localhost:3000/users";

// CREATE user
function handleFormSubmit(event) {
  event.preventDefault();

  const userDetails = {
    userName: event.target.username.value,
    email: event.target.email.value,
    phoneNumber: event.target.phone.value
  };

  //Add user
    axios
      .post(`${API_URL}/add`, userDetails)
      .then((response) => {
        displayUserOnScreen(response.data);
      })
      .catch((error) => console.log(error));

    // Clear form inputs
  event.target.reset();
}


// READ (GET) — fetch all users on page load
window.addEventListener("DOMContentLoaded", getAllUsers);

function getAllUsers() {
  axios
    .get(API_URL)
    .then((response) => {
      const userList = document.getElementById("userList");
      userList.innerHTML = ""; // clear existing list
      response.data.forEach((user) => displayUserOnScreen(user));
    })
    .catch((error) => console.log(error));
}

// DISPLAY user on screen
function displayUserOnScreen(userDetails) {
  const userList = document.getElementById("userList");

  const userItem = document.createElement("li");
  userItem.className = 'list-group-item text-center text-muted';
  userItem.textContent = `${userDetails.userName} - ${userDetails.email} - ${userDetails.phoneNumber}`;

  // Delete button 
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "btn btn-danger btn-sm ms-2";

  deleteBtn.addEventListener("click", () => {
    axios
      .delete(`${API_URL}/delete/${userDetails.id}`)
      .then(() => {
        userList.removeChild(userItem);
      })
      .catch((err) => console.log(err));
  });

  userItem.appendChild(deleteBtn);
  userList.appendChild(userItem);
}