import { Injectable, signal, computed } from '@angular/core';
import { Expense } from './expense';

@Injectable({
  providedIn: 'root'
})

export class ExpenseService {
  private nextId = signal<number>(1); //to help addExpense method with ID creation

  expenses = signal<Expense[]>([]);
  categories = signal<string[]>(['Work', 'Personal', 'Grocery', 'Utilities', 'Shopping', 'Travel', 'Food']);


  transactionCount = computed(() => this.expenses().length);
  totalExpense = computed(() => this.expenses().reduce((acc, curr) => acc + curr.amount, 0));
  highestExpense = computed(() => this.expenses().length > 0 ? Math.max(...this.expenses().map(e => e.amount)) : 0);
  averageExpense = computed(() => this.transactionCount() > 0 ? this.totalExpense() / this.transactionCount() : 0);

  
  addExpense(expense: Omit<Expense, 'id'>) {
    const newId = this.nextId().toString();
    this.expenses.update(prev => [...prev, { ...expense, id: newId } as Expense]);
    this.nextId.update(id => id + 1);
  }

  editExpense(updatedExpense: Expense) {
    this.expenses.update(prev => 
      prev.map(e => e.id === updatedExpense.id ? updatedExpense : e)
    );
  }

  deleteExpense(id: string) {
    this.expenses.update(prev => prev.filter(e => e.id !== id));
  }
}