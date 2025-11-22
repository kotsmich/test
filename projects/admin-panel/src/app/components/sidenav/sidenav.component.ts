import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.scss']
})
export class SidenavComponent {

  constructor(@Inject(DOCUMENT) public document: Document,public auth: AuthService, private router: Router) {}
  login() {
    this.auth.loginWithRedirect()
  }

  goTo(path: string) {
    this.router.navigate([path])
  }
}
