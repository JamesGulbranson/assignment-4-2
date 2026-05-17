import { Component, inject } from '@angular/core';
import { ExpenseService } from '../expense-service';
import { ExpenseItemComponent } from '../expense-item/expense-item';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-expense-list',
  imports: [ExpenseItemComponent, RouterLink],
  templateUrl: './expense-list.html',
  styleUrl: './expense-list.css'
})
export class ExpenseList {
  expenseService = inject(ExpenseService);

  onDelete(id: string) {
      this.expenseService.deleteExpense(id);
  }
}