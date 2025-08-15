import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
selector: 'app-login',
standalone: true,
imports: [FormsModule],
templateUrl: './login.component.html',
styleUrls: ['./login.component.scss']
})
export class LoginComponent {
userId = '';
constructor(private auth: AuthService, private router: Router) {}
  submit(){ const id=this.userId.trim(); if(!id) return; this.auth.login(id); this.router.navigateByUrl('/quiz'); }
}
