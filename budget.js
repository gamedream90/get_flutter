import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(
      debugShowCheckedModeBanner: false,
      home: BudgetCalculator(),
    );
  }
}

class BudgetCalculator extends StatefulWidget {
  const BudgetCalculator({super.key});

  @override
  State<BudgetCalculator> createState() => _BudgetCalculatorState();
}

class _BudgetCalculatorState extends State<BudgetCalculator> {
  final TextEditingController incomeController = TextEditingController();
  final TextEditingController expenseController = TextEditingController();
  double totalIncome = 0;
  double totalExpenses = 0;
  double balance = 0;

  void addIncome() {
    final double? amount = double.tryParse(incomeController.text);
    if (amount != null && amount > 0) {
      setState(() {
        totalIncome += amount;
        balance = totalIncome - totalExpenses;
      });
      incomeController.clear();
    }
  }

  void addExpense() {
    final double? amount = double.tryParse(expenseController.text);
    if (amount != null && amount > 0) {
      setState(() {
        totalExpenses += amount;
        balance = totalIncome - totalExpenses;
      });
      expenseController.clear();
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Budget Calculator")),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            TextField(
              controller: incomeController,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(
                labelText: "Add Income (₹)",
                border: OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 10),
            ElevatedButton(onPressed: addIncome, child: const Text("Add Income")),
            const SizedBox(height: 20),
            TextField(
              controller: expenseController,
              keyboardType: TextInputType.number,
              decoration: const InputDecoration(
                labelText: "Add Expense (₹)",
                border: OutlineInputBorder(),
              ),
            ),
            const SizedBox(height: 10),
            ElevatedButton(onPressed: addExpense, child: const Text("Add Expense")),
            const SizedBox(height: 30),
            Text("Total Income: ₹${totalIncome.toStringAsFixed(2)}",
                style: const TextStyle(fontSize: 18)),
            Text("Total Expenses: ₹${totalExpenses.toStringAsFixed(2)}",
                style: const TextStyle(fontSize: 18)),
            const SizedBox(height: 10),
            Text(
              "Balance: ₹${balance.toStringAsFixed(2)}",
              style: TextStyle(
                fontSize: 22,
                fontWeight: FontWeight.bold,
                color: balance >= 0 ? Colors.green : Colors.red,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
