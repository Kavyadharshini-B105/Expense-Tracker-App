
const expenseForm = document.getElementById("expenseForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const transactionList = document.getElementById("transactionList");
const message = document.getElementById("message");

let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function updateSummary() {
    const income = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const expenses = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    const balance = income - expenses;

    document.getElementById("income").textContent =
        "₹" + income.toFixed(2);

    document.getElementById("expenses").textContent =
        "₹" + expenses.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);
}

function displayTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            '<p class="empty">No transactions yet.</p>';
        return;
    }

    transactions.forEach(item => {
        const div = document.createElement("div");
        div.className = "transaction";

        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = item.title;

        const amount = document.createElement("p");
        amount.textContent =
            (item.type === "income" ? "+ ₹" : "- ₹") +
            item.amount.toFixed(2);

        amount.className =
            item.type === "income"
                ? "income-amount"
                : "expense-amount";

        details.appendChild(heading);
        details.appendChild(amount);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTransaction(item.id);
        });

        div.appendChild(details);
        div.appendChild(deleteButton);

        transactionList.appendChild(div);
    });
}

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (!title || !Number.isFinite(amount) ||
        amount <= 0 || !type) {
        message.textContent = "Please enter valid details!";
        return;
    }

    const transaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    saveTransactions();
    updateSummary();
    displayTransactions();

    expenseForm.reset();
    message.textContent = "";
});

function deleteTransaction(id) {
    transactions = transactions.filter(
        item => item.id !== id
    );

    saveTransactions();
    updateSummary();
    displayTransactions();
}

updateSummary();
displayTransactions();
