import { Component } from '@angular/core';
import { Todo } from './Todo';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Angular Todo';

  todos: Todo[] = []
  todo = new Todo();


  updateTodo() {
    // this.todo = content
    this.todo.description = this.todo.description.trim();
    if (this.todo.description.length > 0) {
      this.todos.push(this.todo)
      this.todo.description = ''
    }
  }
}