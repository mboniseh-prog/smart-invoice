import { Component } from "@angular/core";
import { Validators, FormBuilder } from "@angular/forms";
import { Router } from "@angular/router";
import { RegisterRequest } from "../../../../core/models/auth.model";
import { AuthService } from "../../../../core/services/auth.service";

@Component({ selector: 'app-register', templateUrl: './register.component.html' })
export class RegisterComponent {
form = this.fb.group({
firstName: ['', Validators.required],
lastName: ['', Validators.required],
email: ['', [Validators.required, Validators.email]],
password: ['', [Validators.required, Validators.minLength(6)]]
});


constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}


submit(): void {
if (this.form.valid) {
this.auth.register(this.form.value as RegisterRequest)
.subscribe(() => this.router.navigate(['/login']));
}
}
}