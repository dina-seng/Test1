// Declare variables
let balance = 0;
const transactions = [];
const categories = [ "Food", "Transport", "Entertainment", "Bills", "Other"];

// TODO: Complete the function to add a transaction with validation and update balance
function addTransaction(amount, type, category) {
    // Hint: Use if statements to check if the amount is a positive number, 
    // if the type is "income" or "expense", and if the category is in the categories array.
    // If valid, create a transaction object and use transactions.push() to add it to the array.
    // Use a ternary operator to update the balance.
    if( amount > 0 && (type === "income" || type === "expense") && categories.includes(category)) { 
        const transaction = {
            amount,
            type,
            category
        };

        transactions.push(transaction);

        balance += (type === "income") ? amount : -amount;
    } else {
        console.log("Invalid transactions : ", amount, type, category);
    } 
   
}

// TODO: Complete the function to calculate total expenses for each category
function getCategorySummary() {
    // Hint: Create an empty object for summary.
    // Use a for...of loop to initialize each category in summary to 0.
    // Use another for...of loop to go through transactions and add up expenses for each category.

    const summary = { 

    };

    for ( const category of categories){
        summary[category] = 0;
    }

    for(const tx of transactions){
        if(tx.type === "expense"){
            summary[tx.category] += tx.amount;
        }
    }
    return summary;
}

// TODO: Complete the function to display the current balance and expenses by category
function showBudgetStatus() {
    // Hint: Use console.log to print the balance.
    // Call getCategorySummary() to get the summary object.
    // Use a for...in loop to print each category and its total expense.
    console.log("Current Balance : " + balance);
    
    const summary = getCategorySummary();
    console.log("Expenses by Category : ");
    for( const category in summary){
        console.log(`${category}:  $${summary[category]}`);
    }

}

// Test the budget tracker
function runDemo() {
    // Adding sample transactions
    addTransaction(1000, "income", "Other");
    addTransaction(200, "expense", "Food");
    addTransaction(150, "expense", "Transport");
    addTransaction(300, "expense", "Entertainment");
    addTransaction(100, "expense", "Bills");

    // case handle
    addTransaction("name", "income", "Other");
    addTransaction(500, "income", "not-in");
    addTransaction(150, "pay-pay", "Other");
    
    // Show final status
    showBudgetStatus();
}

// Run the demo
runDemo();