class BankAccount {
    constructor(accountNo, holderName, balance) {
        this.accountNo = accountNo;
        this.holderName = holderName;
        this.balance = balance;
    }
    deposit(amount) {
        this.balance = this.balance + amount;
        console.log(amount, "deposited successfully.");
    }
    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Insufficient balance!");
        } 
        else {
            this.balance = this.balance - amount;
            console.log(amount, "withdrawn successfully.");
        }
    }
    displayBalance() {
        console.log("Account No:", this.accountNo);
        console.log("Holder Name:", this.holderName);
        console.log("Balance:", this.balance);
    }
    static bankInfo() {
        console.log("Bank Name: ABC Bank");
        console.log("Banking Information: Secure and reliable banking services.");
    }
}
let account1 = new BankAccount(101, "Tushar", 5000);
let account2 = new BankAccount(102, "Rahul", 3000);
BankAccount.bankInfo();
console.log("\n--- Account 1 ---");
account1.deposit(2000);
account1.withdraw(1500);
account1.displayBalance();
console.log("\n--- Account 2 ---");
account2.deposit(1000);
account2.withdraw(5000);
account2.displayBalance();