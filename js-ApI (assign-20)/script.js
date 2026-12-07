const API_URL = "https://jsonplaceholder.typicode.com/posts";
const USERS_URL = "https://jsonplaceholder.typicode.com/users";
const LOCAL_URL = "http://localhost:3000/students";

function show(id, value) {
  document.getElementById(id).textContent =
    typeof value === "string" ? value : JSON.stringify(value, null, 2);
}
function samplePost() {
  return { title: "AJAX Practical", body: "Created from the browser using an HTTP request.", userId: 1 };
}
function xhrRequest(method, url, body, outputId) {
  const xhr = new XMLHttpRequest();
  xhr.open(method, url, true);
  if (body) xhr.setRequestHeader("Content-Type", "application/json");
  xhr.onload = function () {
    let result;
    try { result = xhr.responseText ? JSON.parse(xhr.responseText) : { message: "Request completed" }; }
    catch { result = xhr.responseText; }
    show(outputId, { status: xhr.status, readyState: xhr.readyState, response: result });
  };
  xhr.onerror = () => show(outputId, "Network error: could not reach the server.");
  xhr.ontimeout = () => show(outputId, "Request timed out.");
  xhr.timeout = 10000;
  xhr.send(body ? JSON.stringify(body) : null);
}

document.querySelectorAll("button[data-action]").forEach(button => {
  button.addEventListener("click", () => {
    const [library, method] = button.dataset.action.split("-");
    const id = library + "Output";
    const url = method === "get" || method === "post" ? API_URL : API_URL + "/1";
    const body = samplePost();

    if (library === "xhr") {
      xhrRequest(method.toUpperCase(), url, ["post", "put"].includes(method) ? body : null, id);
    }

    if (library === "fetch") {
      const options = { method: method.toUpperCase(), headers: { "Content-Type": "application/json" } };
      if (["post", "put"].includes(method)) options.body = JSON.stringify(body);
      if (method === "get" || method === "post") {
        fetch(API_URL, options)
          .then(async response => {
            if (!response.ok) throw new Error("HTTP " + response.status);
            return response.json();
          })
          .then(data => show(id, data))
          .catch(error => show(id, "Fetch error: " + error.message));
      } else {
        fetch(url, options)
          .then(async response => {
            if (!response.ok) throw new Error("HTTP " + response.status);
            return method === "delete" ? { message: "Delete request completed", status: response.status } : response.json();
          })
          .then(data => show(id, data))
          .catch(error => show(id, "Fetch error: " + error.message));
      }
    }

    if (library === "axios") {
      const request = method === "get" ? axios.get(API_URL)
        : method === "post" ? axios.post(API_URL, body)
        : method === "put" ? axios.put(url, body)
        : axios.delete(url);
      request.then(response => show(id, { status: response.status, data: response.data }))
        .catch(error => show(id, "Axios error: " + (error.response ? error.response.status : error.message)));
    }

    if (library === "jquery") {
      $.ajax({
        url, method: method.toUpperCase(), contentType: "application/json",
        data: ["post", "put"].includes(method) ? JSON.stringify(body) : undefined,
        success: data => show(id, data),
        error: xhr => show(id, { error: xhr.statusText, status: xhr.status })
      });
    }
  });
});

// Render remote user data in HTML.
document.getElementById("loadUsers").addEventListener("click", async () => {
  const target = document.getElementById("users");
  target.innerHTML = "<p class='muted'>Loading users...</p>";
  try {
    const response = await fetch(USERS_URL);
    if (!response.ok) throw new Error("HTTP " + response.status);
    const users = await response.json();
    target.innerHTML = users.map(user =>
      `<article class="user-card"><h3>${escapeHTML(user.name)}</h3><p>${escapeHTML(user.email)}</p><p>${escapeHTML(user.company.name)}</p></article>`
    ).join("");
  } catch (error) {
    target.textContent = "Unable to load users: " + error.message;
  }
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}

// JSON Server CRUD examples using Fetch API.
async function localRequest(path = "", options = {}) {
  const response = await fetch(LOCAL_URL + path, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  if (!response.ok) throw new Error("HTTP " + response.status + " — is JSON Server running?");
  return response.status === 204 ? { message: "Request completed" } : response.json();
}
async function loadStudents() {
  try {
    const students = await localRequest();
    const list = document.getElementById("studentList");
    list.innerHTML = students.map(student =>
      `<article class="student-card"><h3>${escapeHTML(student.name)}</h3><p>Age: ${escapeHTML(student.age)}</p><p>Course: ${escapeHTML(student.course)}</p><p>ID: ${escapeHTML(student.id)}</p></article>`
    ).join("") || "<p class='muted'>No students found.</p>";
    show("jsonServerOutput", students);
  } catch (error) { show("jsonServerOutput", error.message); }
}
document.getElementById("loadStudents").addEventListener("click", loadStudents);
document.getElementById("studentForm").addEventListener("submit", async event => {
  event.preventDefault();
  const student = {
    name: document.getElementById("studentName").value.trim(),
    age: Number(document.getElementById("studentAge").value),
    course: document.getElementById("studentCourse").value.trim()
  };
  try {
    const result = await localRequest("", { method: "POST", body: JSON.stringify(student) });
    show("jsonServerOutput", { message: "Student added", result });
    event.target.reset();
    loadStudents();
  } catch (error) { show("jsonServerOutput", error.message); }
});
document.getElementById("updateStudent").addEventListener("click", async () => {
  try {
    const result = await localRequest("/1", { method: "PATCH", body: JSON.stringify({ score: 92 }) });
    show("jsonServerOutput", { message: "Student 1 updated", result });
    loadStudents();
  } catch (error) { show("jsonServerOutput", error.message); }
});
document.getElementById("deleteStudent").addEventListener("click", async () => {
  try {
    const result = await localRequest("/3", { method: "DELETE" });
    show("jsonServerOutput", { message: "Student 3 delete request completed", result });
    loadStudents();
  } catch (error) { show("jsonServerOutput", error.message); }
});

// Fetch does not reject just because the server returns HTTP 404.
document.getElementById("errorTest").addEventListener("click", async () => {
  try {
    const response = await fetch(API_URL + "/999999");
    if (!response.ok) throw new Error("HTTP Error: " + response.status);
    show("errorOutput", await response.json());
  } catch (error) { show("errorOutput", error.message); }
});
