import { Component, input, output } from '@angular/core';
import { Expense } from '../expense';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-expense-item',
  imports: [RouterLink],
  templateUrl: './expense-item.html',
  styleUrl: './expense-item.css'
})
export class ExpenseItemComponent {
  //input binding
  expense = input.required<Expense>();
  
  delete = output<string>(); 
}