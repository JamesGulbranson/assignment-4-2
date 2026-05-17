import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../expense-service';
import { Router } from '@angular/router';
import { Expense, ExpenseCategory} from '../expense';

@Component({
  selector: 'app-add-expense',
  imports: [FormsModule],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.css'
})
export class AddExpense {
  private expenseService = inject(ExpenseService);
  private router = inject(Router);

categories = signal<ExpenseCategory[]>(['Work', 'Personal', 'Grocery', 'Utilities', 'Shopping', 'Travel', 'Food']);

  newExpense: Omit<Expense, 'id'> = {
    title: '',
    amount: 0,
    category: 'Work'
  };

  onSubmit() {
    this.expenseService.addExpense(this.newExpense);
  }
}