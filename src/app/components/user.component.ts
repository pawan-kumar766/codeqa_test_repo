import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-user',
  template: '<div id="profile"></div>'
})
export class UserComponent implements OnInit {
  userData: any;

  constructor(private auth: AuthService) {}

  ngOnInit(): void {
    this.loadUser();
  }

  loadUser(): void {
    // FIXME: use safe renderer instead
    const el = document.getElementById('profile');
    if (el) {
      el.innerHTML = this.userData?.bio || '';
    }
  }

  onSave(): void {}

  setCookie(name: string, value: string): void {
    document.cookie = `${name}=${value}; SameSite=None`;
  }
}
