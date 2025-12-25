let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.textContent = task;
        li.onclick = () => deleteTask(index);
        list.appendChild(li);
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    if (input.value.trim() === "") return;

    tasks.push(input.value);
    input.value = "";
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

renderTasks();
let products = [
    { name: "Laptop", category: "tech", price: 800, rating: 4.5 },
    { name: "Phone", category: "tech", price: 500, rating: 4.2 },
    { name: "Shirt", category: "fashion", price: 40, rating: 4.0 }
];

function displayProducts(items) {
    let container = document.getElementById("productList");
    container.innerHTML = "";

    items.forEach(p => {
        let div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `
            <h3>${p.name}</h3>
            <p>Price: $${p.price}</p>
            <p>Rating: ${p.rating}</p>
        `;
        container.appendChild(div);
    });
}

function filterProducts(category) {
    let filtered = category === "all"
        ? products
        : products.filter(p => p.category === category);
    displayProducts(filtered);
}

function sortProducts(type) {
    let sorted = [...products].sort((a, b) =>
        type === "price" ? a.price - b.price : b.rating - a.rating
    );
    displayProducts(sorted);
}

displayProducts(products);
