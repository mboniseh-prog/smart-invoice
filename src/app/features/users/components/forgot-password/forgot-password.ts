import { Component } from "@angular/core";
import { Validators, FormBuilder } from "@angular/forms";
import { AuthService } from "../../../../core/services/auth.service";

@Component({ selector: 'app-forgot-password', templateUrl: './forgot-password.component.html' })
export class ForgotPasswordComponent {
form = this.fb.group({ email: ['', [Validators.required, Validators.email]] });


constructor(private fb: FormBuilder, private auth: AuthService) {}


submit(): void {
if (this.form.valid) {
this.auth.forgotPassword(this.form.value.email!).subscribe();
}
}
}