import { Component } from "@angular/core";
import { Validators, FormBuilder } from "@angular/forms";
import { Router } from "@angular/router";
import { LoginRequest } from "../../../../core/models/auth.model";
import { AuthService } from "../../../../core/services/auth.service";

@Component({ selector: 'app-login', templateUrl: './login.component.html' })
export class LoginComponent {
form = this.fb.group({
email: ['', [Validators.required, Validators.email]],
password: ['', Validators.required]
});


constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}


submit(): void {
if (this.form.valid) {
this.auth.login(this.form.value as LoginRequest)
.subscribe(() => this.router.navigate(['/users']));
}
}
}