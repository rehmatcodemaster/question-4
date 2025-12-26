import { Component, OnInit } from '@angular/core';
import { UserService } from './user.service';

@Component({
  selector: 'app-root',
  template: `
    <h2>User List</h2>

    <input #userName placeholder="Enter name" />
    <button (click)="add(userName.value)">Add</button>

    <ul>
      <li *ngFor="let user of users">{{ user }}</li>
    </ul>
  `
})
export class AppComponent implements OnInit {

  users: string[] = [];

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.users = this.userService.getUsers();
  }

  add(name: string) {
    this.userService.addUser(name);
    this.users = this.userService.getUsers();
  }
}
