console.log("Frontend Loaded ✅");

// Add Data
function addData() {
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value;

    fetch("/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, age, course })
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);
        loadData();
        clearFields();
    })
    .catch(err => console.log("Error:", err));
}

// Load Data
function loadData() {
    fetch("/get")
    .then(res => res.json())
    .then(data => {
        const table = document.getElementById("tableBody");
        table.innerHTML = "";

        data.forEach(item => {
            const row = `
                <tr>
                    <td>${item.name}</td>
                    <td>${item.age}</td>
                    <td>${item.course}</td>
                </tr>
            `;
            table.innerHTML += row;
        });
    })
    .catch(err => console.log("Error:", err));
}

// Search
function searchData() {
    const input = document.getElementById("search").value.toLowerCase();
    const rows = document.querySelectorAll("#tableBody tr");

    rows.forEach(row => {
        const name = row.children[0].textContent.toLowerCase();
        row.style.display = name.includes(input) ? "" : "none";
    });
}

// Clear
function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}

// Load on start
loadData();