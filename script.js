let applications = JSON.parse(localStorage.getItem("applications")) || [];
let editIndex = null;

function saveToLocalStorage() {
  localStorage.setItem("applications", JSON.stringify(applications));
}

function renderApplications(filteredApps = applications) {
  const list = document.getElementById("applicationList");
  list.innerHTML = "";

  filteredApps.forEach((app, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div>
        <strong>${app.company}</strong><br>
        ${app.role} - ${app.status}
      </div>
      <div class="actions">
        <button onclick="editApplication(${index})">Edit</button>
        <button onclick="deleteApplication(${index})">Delete</button>
      </div>
    `;

    list.appendChild(li);
  });

  document.getElementById("totalCount").innerText = applications.length;
}

function addApplication() {
  const company = document.getElementById("company").value.trim();
  const role = document.getElementById("role").value.trim();
  const status = document.getElementById("status").value;

  if (company === "" || role === "") {
    alert("Please fill all fields");
    return;
  }

  if (editIndex === null) {
    applications.push({ company, role, status });
  } else {
    applications[editIndex] = { company, role, status };
    editIndex = null;
  }

  saveToLocalStorage();
  renderApplications();
  clearForm();
}

function editApplication(index) {
  const app = applications[index];

  document.getElementById("company").value = app.company;
  document.getElementById("role").value = app.role;
  document.getElementById("status").value = app.status;

  editIndex = index;
}

function deleteApplication(index) {
  applications.splice(index, 1);
  saveToLocalStorage();
  renderApplications();
}

function filterApplications() {
  const filterValue = document.getElementById("filterStatus").value;

  if (filterValue === "All") {
    renderApplications();
  } else {
    const filtered = applications.filter(app => app.status === filterValue);
    renderApplications(filtered);
  }
}

function clearForm() {
  document.getElementById("company").value = "";
  document.getElementById("role").value = "";
  document.getElementById("status").value = "Applied";
}

renderApplications();
