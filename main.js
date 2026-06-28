/*let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

const form = document.getElementById('form');
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const amount = document.getElementById('amount').value;
    const description = document.getElementById('text').value;

    const transaction = {
        amount: parseFloat(amount),
        description: description,
        date: new Date().getTime(),
        id: generateSemiUniqueId()
    }
    
    transactions.push(transaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    form.reset();
    displayTransactions()
});
function generateSemiUniqueId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

function displayTransactions(){
    const listTran=document.getElementById("list");
    listTran.innerHTML='';
    transactions.forEach(transaction=>{
        const li=document.createElement('li');
        li.innerHTML=`${transaction.description}: $${transaction.amount} <button onclick="deleteTransction('${transaction.id}')">X</button>`
        listTran.appendChild(li)
    })
     updateSummary()
}
function deleteBtn(id){
    transactions=transactions.filter(transacion=>transaction.id !==id);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    displayTransactions();
}
const inflow=document.getElementById('income');
const outflow=document.getElementById('expense');
const balance=document.getElementById('balance');

function updateSummary(){
    let inAmount = 0;
    let outAmount = 0;
    transactions.forEach(transaction => {
        if (transaction.amount > 0) {
            inAmount += transaction.amount;
        } else {
            outAmount += transaction.amount;
        }
    });
    const currentBalance = inAmount + outAmount;
    inflow.textContent = `$${inAmount}`;
    outflow.textContent = `$${Math.abs(outAmount)}`;
    balance.textContent = `$${currentBalance}`;
}  

*/

window.addEventListener('load', displayTransactions);

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

const form = document.getElementById('form');
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const amount = document.getElementById('amount').value;
    const description = document.getElementById('text').value;

    const transaction = {
        amount: parseFloat(amount),
        description: description,
        date: new Date().getTime(),
        id: generateSemiUniqueId()
    }
    
    transactions.push(transaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    form.reset();
    displayTransactions();
});
function generateSemiUniqueId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

function displayTransactions() {
    const transactionList = document.getElementById('list');
    transactionList.innerHTML = '';
    transactions.forEach(transaction => {
        const li = document.createElement('li');
        li.innerHTML = `${transaction.description}: $${transaction.amount} <button onclick="deleteTransaction('${transaction.id}')">x</button>`;
        
        transactionList.appendChild(li);
    });
    updateSummary();
}
function deleteTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    displayTransactions();
}

const inflow = document.getElementById('income');
const outflow = document.getElementById('expense');
const balance = document.getElementById('balance');

function updateSummary() {
    // const totalInflow = transactions.filter(transaction => transaction.amount > 0).reduce((sum, transaction) => sum + transaction.amount, 0);
    // const totalOutflow = transactions.filter(transaction => transaction.amount < 0).reduce((sum, transaction) => sum + transaction.amount, 0);
    // const currentBalance = totalInflow + totalOutflow;
    // inflow.textContent = `$${totalInflow}`;
    // outflow.textContent = `$${Math.abs(totalOutflow)}`;
    // balance.textContent = `$${currentBalance}`;

    let inAmount = 0;
    let outAmount = 0;
    transactions.forEach(transaction => {
        if (transaction.amount > 0) {
            inAmount += transaction.amount;
        } else {
            outAmount += transaction.amount;
        }
    });
    const currentBalance = inAmount + outAmount;
    inflow.textContent = `$${inAmount}`;
    outflow.textContent = `$${Math.abs(outAmount)}`;
    balance.textContent = `$${currentBalance}`;
}