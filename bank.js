
class Transaction {

    constructor(amount, date = new Date()) {

        if (typeof amount !== "number" || isNaN(amount)) {
            throw new Error("Invalid transaction amount.");
        }

        this.amount = amount;
        this.date = date;

    }

}


class Customer {

    constructor(name, id) {

        if (!name || typeof name !== "string") {
            throw new Error("Invalid customer name.");
        }

        if (typeof id !== "number" || isNaN(id)) {
            throw new Error("Invalid customer ID.");
        }

        this.name = name;
        this.id = id;
        this.transactions = [];

    }

    getName() {

        return this.name;

    }

    getId() {

        return this.id;

    }

    getTransactions() {

        return this.transactions;

    }

    getBalance() {

        let balance = 0;

        for (let transaction of this.transactions) {

            balance += transaction.amount;

        }

        if (balance < 0) {

            return 0;

        }

        return balance;

    }

    addTransactions(amount) {

        if (typeof amount !== "number" || isNaN(amount)) {

            return false;

        }

        if (this.getBalance() + amount < 0) {

            return false;

        }

        const transaction = new Transaction(amount);

        this.transactions.push(transaction);

        return true;

    }

}

class Branch {

    constructor(name) {

        if (!name || typeof name !== "string") {
            throw new Error("Invalid branch name.");
        }

        this.name = name;
        this.customers = [];

    }

    getName() {

        return this.name;

    }

    getCustomers() {

        return this.customers;

    }

    addCustomer(customer) {

        if (!(customer instanceof Customer)) {

            return false;

        }

        for (let c of this.customers) {

            if (c.getId() === customer.getId()) {

                return false;

            }

        }

        this.customers.push(customer);

        return true;

    }

    addCustomerTransaction(customerId, amount) {

        if (typeof customerId !== "number") {

            return false;

        }

        if (typeof amount !== "number") {

            return false;

        }

        for (let customer of this.customers) {

            if (customer.getId() === customerId) {

                return customer.addTransactions(amount);

            }

        }

        return false;

    }

}

class Bank {

    constructor(name) {

        if (!name || typeof name !== "string") {
            throw new Error("Invalid bank name.");
        }

        this.name = name;
        this.branches = [];

    }

    addBranch(branch) {

        if (!(branch instanceof Branch)) {

            return false;

        }

        if (this.checkBranch(branch)) {

            return false;

        }

        this.branches.push(branch);

        return true;

    }

    addCustomer(branch, customer) {

        if (!(customer instanceof Customer)) {

            return false;

        }

        if (!this.checkBranch(branch)) {

            return false;

        }

        return branch.addCustomer(customer);

    }

    addCustomerTransaction(branch, customerId, amount) {

        if (!this.checkBranch(branch)) {

            return false;

        }

        return branch.addCustomerTransaction(customerId, amount);

    }

    findBranchByName(branchName) {

        if (!branchName || typeof branchName !== "string") {

            return null;

        }

        const matchedBranches = [];

        for (let branch of this.branches) {

            if (
                branch.getName()
                .toLowerCase()
                .includes(branchName.toLowerCase())
            ) {

                matchedBranches.push(branch);

            }

        }

        if (matchedBranches.length === 0) {

            return null;

        }

        return matchedBranches;

    }

    checkBranch(branch) {

        return this.branches.includes(branch);

    }

    listCustomers(branch, includeTransactions) {

        if (!this.checkBranch(branch)) {

            return false;

        }

        console.log("================================");
        console.log("Branch: " + branch.getName());
        console.log("================================");

        const customers = branch.getCustomers();

        if (customers.length === 0) {

            console.log("No customers found.");

            return true;

        }

        for (let customer of customers) {

            console.log(
                "Customer: " +
                customer.getName() +
                " | ID: " +
                customer.getId()
            );

            if (includeTransactions) {

                const transactions = customer.getTransactions();

                if (transactions.length === 0) {

                    console.log("   No Transactions");

                } else {

                    for (let transaction of transactions) {

                        console.log(
                            "   Amount: " +
                            transaction.amount +
                            " | Date: " +
                            transaction.date.toLocaleString()
                        );

                    }

                }

            }

        }

        return true;

    }

}

const arizonaBank = new Bank("Arizona");

const westBranch = new Branch("West Branch");
const sunBranch = new Branch("Sun Branch");

const customer1 = new Customer("John", 1);
const customer2 = new Customer("Anna", 2);
const customer3 = new Customer("John", 3);

console.log("===== Add Branches =====");

console.log(arizonaBank.addBranch(westBranch));
console.log(arizonaBank.addBranch(sunBranch));
console.log(arizonaBank.addBranch(westBranch));

console.log("");

console.log("===== Find Branch =====");

console.log(arizonaBank.findBranchByName("bank"));
console.log(arizonaBank.findBranchByName("sun"));

console.log("");

console.log("===== Add Customers =====");

console.log(arizonaBank.addCustomer(westBranch, customer1));
console.log(arizonaBank.addCustomer(westBranch, customer3));
console.log(arizonaBank.addCustomer(sunBranch, customer1));
console.log(arizonaBank.addCustomer(sunBranch, customer2));

console.log("");

console.log("===== Add Transactions =====");

console.log(
    arizonaBank.addCustomerTransaction(
        westBranch,
        customer1.getId(),
        3000
    )
);

console.log(
    arizonaBank.addCustomerTransaction(
        westBranch,
        customer1.getId(),
        2000
    )
);

console.log(
    arizonaBank.addCustomerTransaction(
        westBranch,
        customer2.getId(),
        3000
    )
);

console.log("");

console.log("===== Withdraw =====");

console.log(customer1.addTransactions(-1000));

console.log("");

console.log("===== Customer Balance =====");

console.log(customer1.getBalance());

console.log("");

console.log("===== West Branch Customers =====");

arizonaBank.listCustomers(westBranch, true);

console.log("");

console.log("===== Sun Branch Customers =====");

arizonaBank.listCustomers(sunBranch, true);

console.log("");

console.log("===== Extra Tests =====");

console.log(arizonaBank.findBranchByName("West"));

console.log(arizonaBank.findBranchByName("East"));

console.log(customer1.addTransactions(-10000));

console.log(customer2.getBalance());

console.log(customer3.getBalance());