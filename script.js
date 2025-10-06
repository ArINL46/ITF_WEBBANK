// function updateDisplay() {
//     document.getElementById("accountBalance").textContent = accountBalance;
//     document.getElementById("cashBalance").textContent = cashBalance;
// }
// function setBalances() {
//     const account = parseFloat(document.getElementById("account_input").value);
//     const cash = parseFloat(document.getElementById("cash_input").value);
//     if (!isNaN(account)) {
//         document.getElementById("trans_history").value += `Current Account Balance: ${account}\n`;
// }
//     if (!isNaN(cash)) {
//     document.getElementById("trans_history").value += `Current Cash Balance: ${cash}\n`;
// }
// }
// function proceedOperation() {
//     const type = document.getElementById("operation").value;
//     const amount = parseFloat(document.getElementById("operation_input").value) || 0;
//     if (type === "deposit") {
//         cashBalance += amount;
//         logTransaction(`Deposited ${amount}`);
// } else if (type === "withdraw") {
//     if (cashBalance >= amount) {
//         cashBalance -= amount;
//         logTransaction(`Withdrew ${amount}`);
//     } else {
//         alert("Insufficient cash balance");
//     }
// }
// function logTransaction(text) {
//     const history = document.getElementById("trans_history");
//     history.value += "\n" + text;
// }
// }
let accountBalance = 0;
let cashBalance = 0;

function updateDisplay() {
    document.getElementById("accountBalance").textContent = accountBalance;
    document.getElementById("cashBalance").textContent = cashBalance;
}

function setBalances() {
    const account = parseFloat(document.getElementById("account_input").value);
    const cash = parseFloat(document.getElementById("cash_input").value);

    if (!isNaN(account)) {
        accountBalance = account;
        document.getElementById("trans_history").value += `Current Account Balance: ${accountBalance}\n`;
    }

    if (!isNaN(cash)) {
        cashBalance = cash;
        document.getElementById("trans_history").value += `Current Cash Balance: ${cashBalance}\n`;
    }

    updateDisplay();
}

function proceedOperation() {
    const type = document.getElementById("operation").value;
    const amount = parseFloat(document.getElementById("operation_input").value) || 0;

    if (type === "deposit") {
        cashBalance += amount;
        logTransaction(`Deposited ${amount}`);
    } else if (type === "withdraw") {
        if (cashBalance >= amount) {
            cashBalance -= amount;
            logTransaction(`Withdrew ${amount}`);
        } else {
            alert("Insufficient cash balance");
        }
    }

    updateDisplay();
}

function logTransaction(text) {
    const history = document.getElementById("trans_history");
    history.value += "\n" + text;
}
