// Get the HTML elements
const expenseName = document.getElementById("expenseName");
const amount = document.getElementById("amount");
const category = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const expenseList = document.getElementById("expenseList");
const total = document.getElementById("total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || []
let editIndex = null;

   function displayExpenses() {
    expenseList.innerHTML = "";

    let totalAmount = 0;

    expenses.forEach(function(expense, index) {

        const li = document.createElement("li");

        li.innerHTML = `
            <div>
            <strong>${expense.name}</strong><br>
            ₦${expense.amount}<br> 
            ${expense.category}<br>
            <small>${expense.date}</small>
            </div>
            <div>
            <button class="edit-btn" onclick="editExpense(${index})">
                ✏️ Edit
            </button>

            <button class="delete-btn" onclick="deleteExpense(${index})">
                🗑 Delete
             </button>
            </div>
        `;

        expenseList.appendChild(li);

        totalAmount += expense.amount;
    });

    total.textContent = totalAmount;
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();
    
}
function editExpense(index) {
    editIndex = index;

    const expense = expenses[index];

    expenseName.value = expense.name;
    amount.value = expense.amount;
    category.value = expense.category;

}
     displayExpenses();
     addBtn.addEventListener("click", function () {


    // alert("button clicked");
    const name = expenseName.value;
    const price = Number(amount.value);
    const selectedCategory = category.value;
    if (name === "" || price <= 0) {
        alert("please enter a valid expense.");
        return;
    }

    // console.log(name);
    // console.log(price);
    // console.log(selectedCategory);

    const expense = {
        name: name,
        amount: price,
        category: selectedCategory,
        date: new Date().toLocaleDateString()
    };
    if (editIndex !== null) {

    expenses[editIndex] = expense;

    editIndex = null;

} else {

    expenses.push(expense);

}
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();

    console.log(expenses);

    
    
    
    
    
});

// function displayExpenses() {
//     expenseList.innerHTML = "";

//     expenses.forEach(function(expense) {
//         const li = document.createElement("li");

//         li.textContent = `${expense.name} - ₦${expense.amount} (${expense.category})`;

//         expenseList.appendChild(li);
//     });
// }

// displayExpenses();