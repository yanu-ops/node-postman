const API_URL = "/users";

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const addBtn = document.getElementById("addBtn");
const userTable = document.getElementById("userTable");

async function fetchUsers() {
  const res = await fetch(API_URL);
  const data = await res.json();
  userTable.innerHTML = "";
  data.forEach(u => {
    const row = `
      <tr>
        <td>${u.id}</td>
        <td><input type="text" value="${u.name}" id="name-${u.id}" /></td>
        <td><input type="email" value="${u.email}" id="email-${u.id}" /></td>
        <td>
          <button onclick="updateUser(${u.id})">Update</button>
          <button onclick="deleteUser(${u.id})" class="delete">Delete</button>
        </td>
      </tr>
    `;
    userTable.innerHTML += row;
  });
}

addBtn.addEventListener("click", async () => {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  if (!name || !email) return alert("Please fill all fields");

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email })
  });

  nameInput.value = "";
  emailInput.value = "";
  fetchUsers();
});

async function updateUser(id) {
  const name = document.getElementById(`name-${id}`).value;
  const email = document.getElementById(`email-${id}`).value;

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email })
  });
  fetchUsers();
}

async function deleteUser(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  fetchUsers();
}

fetchUsers();
