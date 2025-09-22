async function loadDoctors() {
  let response = await fetch("doctors.json");
  let doctors = await response.json();
  displayDoctors(doctors);

  // Search functionality
  document.getElementById("searchBox").addEventListener("input", function () {
    let searchValue = this.value.toLowerCase();
    let filtered = doctors.filter(doc =>
      doc.name.toLowerCase().includes(searchValue) ||
      doc.specialization.toLowerCase().includes(searchValue)
    );
    displayDoctors(filtered);
  });
}

function displayDoctors(doctors) {
  let list = document.getElementById("doctorList");
  list.innerHTML = "";

  doctors.forEach(doc => {
    let card = document.createElement("div");
    card.className = "doctor-card";
    card.innerHTML = `
      <img src="${doc.image}" alt="${doc.name}">
      <h3>${doc.name}</h3>
      <p><strong>${doc.degree}</strong></p>
      <p>${doc.specialization}</p>
      <p>📞 ${doc.phone}</p>
    `;
    list.appendChild(card);
  });
}

loadDoctors();
