const API = "http://localhost:5000/api/items";

let editId = null;
let displayMode = false;

// ==========================
// Add / Update Item
// ==========================
// ==========================
// Add / Update Item
// ==========================
async function saveItem() {

    const data = {

        itemName: document.getElementById("itemName").value,
        category: document.getElementById("category").value,
        condition: document.getElementById("condition").value,
        owner: document.getElementById("owner").value,
        status: document.getElementById("status").value,
        exchangeFor: document.getElementById("exchangeFor").value

    };

    // Check empty fields
    if (
        data.itemName === "" ||
        data.category === "" ||
        data.condition === "" ||
        data.owner === "" ||
        data.exchangeFor === ""
    ) {

        alert("Please fill all fields.");
        return;

    }

    // Add New Item
    if (editId == null) {

        await fetch(API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        });

        alert("✅ Item Added Successfully");

    }

    // Update Existing Item
    else {

        await fetch(API + "/" + editId, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        });

        alert("✅ Item Updated Successfully");

        document.getElementById("saveBtn").innerHTML = "➕ Add Item";

    }

    // Clear Form
    clearForm();

    // Reset Edit Mode
    editId = null;

    // Refresh list only if Display All is active
    if (displayMode) {

        displayItems();

    }

}

// ==========================
// Clear Form
// ==========================
function clearForm() {

    document.getElementById("itemName").value = "";
    document.getElementById("category").value = "";
    document.getElementById("condition").value = "";
    document.getElementById("owner").value = "";
    document.getElementById("exchangeFor").value = "";
    document.getElementById("status").value = "Available";

}

// ==========================
// Display All Items
// ==========================
async function displayItems() {

    displayMode = true;

    document.getElementById("itemsHeading").style.display = "block";

    document.getElementById("searchBox").style.display = "none";

    const response = await fetch(API);

    const items = await response.json();

    showItems(items);

}

// ==========================
// Show Items
// ==========================
function showItems(items) {

    const itemList = document.getElementById("itemList");

    itemList.innerHTML = "";

    if (items.length === 0) {

        itemList.innerHTML = "<h3>No Items Found</h3>";

        return;

    }

    items.forEach(item => {

        itemList.innerHTML += `

        <div class="item">

            <h3>📦 ${item.itemName}</h3>

            <p><strong>Category:</strong> ${item.category}</p>

            <p><strong>Condition:</strong> ${item.condition}</p>

            <p><strong>Owner:</strong> ${item.owner}</p>

            <p><strong>Status:</strong> ${item.status}</p>

            <p><strong>Exchange For:</strong> ${item.exchangeFor}</p>

            <div class="actions">

                <button
                class="editBtn"
                onclick='editItem(${JSON.stringify(item)})'>

                ✏ Edit

                </button>

                <button
                class="deleteBtn"
                onclick="deleteItem('${item._id}')">

                🗑 Delete

                </button>

            </div>

        </div>

        `;

    });

}
// ==========================
// Show Search Box
// ==========================
function showSearch() {

    displayMode = false;

    document.getElementById("itemsHeading").style.display = "block";

    document.getElementById("searchBox").style.display = "block";

    document.getElementById("itemList").innerHTML = "";

    document.getElementById("searchValue").value = "";

}

// ==========================
// Search Item
// ==========================
async function searchItem() {

    const field = document.getElementById("searchField").value;

    const value = document.getElementById("searchValue").value
        .trim()
        .toLowerCase();

    if (value === "") {

        alert("Please enter a value.");

        return;

    }

    const response = await fetch(API);

    const items = await response.json();

    const filteredItems = items.filter(item => {

        if (!item[field]) {
            return false;
        }

        const databaseValue = item[field]
            .toString()
            .trim()
            .toLowerCase();

        return databaseValue === value;

    });

    showItems(filteredItems);

    document.getElementById("searchValue").value = "";

}

// ==========================
// Edit Item
// ==========================
function editItem(item) {

    displayMode = true;

    document.getElementById("itemName").value = item.itemName;

    document.getElementById("category").value = item.category;

    document.getElementById("condition").value = item.condition;

    document.getElementById("owner").value = item.owner;

    document.getElementById("status").value = item.status;

    document.getElementById("exchangeFor").value = item.exchangeFor;

    editId = item._id;

    document.getElementById("saveBtn").innerHTML = "💾 Update Item";

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

// ==========================
// Delete Item
// ==========================
async function deleteItem(id) {

    const confirmDelete = confirm("Are you sure you want to delete this item?");

    if (!confirmDelete) return;

    await fetch(API + "/" + id, {

        method: "DELETE"

    });

    alert("✅ Item Deleted Successfully");

    if (displayMode) {

        displayItems();

    } else {

        document.getElementById("itemList").innerHTML = "";

    }

}

// ==========================
// Initial Page Load
// ==========================
window.onload = function () {

    document.getElementById("itemsHeading").style.display = "none";

    document.getElementById("searchBox").style.display = "none";

    document.getElementById("itemList").innerHTML = "";

};