console.log("Frontend Ready ✅");

// ================= ADD DATA =================
function addData() {
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value;
    const email = document.getElementById("email").value;

    // 🔍 Validation
    if (!name || !age || !course || !email) {
        alert("Please fill all fields ⚠️");
        return;
    }

    fetch("/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, age, course, email })
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);

        // ✅ If success → instantly update UI
        if (data.message.includes("Successfully")) {
            const table = document.getElementById("tableBody");

            const newRow = `
                <tr>
                    <td>${name}</td>
                    <td>${age}</td>
                    <td>${course}</td>
                    <td>${email}</td>
                </tr>
            `;

            table.innerHTML += newRow;
            clearFields();
        }
    })
    .catch(err => console.log("Error:", err));
}

// ================= LOAD DATA =================
function loadData() {
    fetch("/get")
    .then(res => res.json())
    .then(data => {
        const table = document.getElementById("tableBody");
        table.innerHTML = "";

        data.forEach(item => {
            const row = `
                <tr>
                    <td>${item.name || ""}</td>
                    <td>${item.age || ""}</td>
                    <td>${item.course || ""}</td>
                    <td>${item.email || ""}</td>
                </tr>
            `;
            table.innerHTML += row;
        });
    })
    .catch(err => console.log("Error:", err));
}

// ================= SEARCH =================
function searchData() {
    const input = document.getElementById("search").value.toLowerCase();
    const rows = document.querySelectorAll("#tableBody tr");

    rows.forEach(row => {
        const name = row.children[0].textContent.toLowerCase();
        row.style.display = name.includes(input) ? "" : "none";
    });
}

// ================= CLEAR FIELDS =================
function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
    document.getElementById("email").value = ""; // ✅ fixed
}

// ================= LOAD ON START =================
loadData();