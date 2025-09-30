// important elements
const form = document.getElementById("registrationForm");
const tableBody = document.querySelector("#studentTable tbody");
const darkToggle = document.getElementById("darkToggle");

// dark mode
function enableDark() {
  document.body.classList.add("dark");
  localStorage.setItem("theme", "dark");
  darkToggle.textContent = "☀️ Light Mode";
}

function disableDark() {
  document.body.classList.remove("dark");
  localStorage.setItem("theme", "light");
  darkToggle.textContent = "🌙 Dark Mode";
}


if (localStorage.getItem("theme") === "dark") {
  enableDark();
} else {
  disableDark();
}


darkToggle.addEventListener("click", () => {
  if (document.body.classList.contains("dark")) {
    disableDark();
  } else {
    enableDark();
  }
});


form.addEventListener("submit", (e) => {
  e.preventDefault(); 

  
  const name = form.name.value.trim();
  const username = form.uname.value.trim();
  const email = form.email.value.trim();
  const phone = form.phone.value.trim();
  const programme = form.programme.value.trim();
  const year = form.year.value;
  const password = form.password.value;
  const confirmPassword = form["confirm-password"].value;
  const gender = form.gender.value;

  
  let errors = [];
  if (!name) errors.push("Full Name is required.");
  if (!username) errors.push("Username is required.");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("Enter a valid email address.");
  }
  if (!phone) errors.push("Phone number is required.");
  if (!programme) errors.push("Programme is required.");
  if (!year) errors.push("Select your year of study.");
  if (password.length < 6) errors.push("Password must be at least 6 characters.");
  if (password !== confirmPassword) errors.push("Passwords do not match.");

  if (errors.length > 0) {
    alert("⚠️ Please fix the following:\n\n" + errors.join("\n"));
    return;
  }

  // Create a new row
  const newRow = document.createElement("tr");
  newRow.innerHTML = `
    <td>${name}</td>
    <td>${email}</td>
    <td>${programme}</td>
    <td>${year}</td>
    <td>${gender}</td>
  `;

  // Add row to table
  tableBody.appendChild(newRow);

  // Reset form
  form.reset();
});
