import { Component, OnInit } from "@angular/core";
import { Validators, FormBuilder } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { AuthService } from "../../../../core/services/auth.service";

@Component({ selector: 'app-reset-password', templateUrl: './reset-password.component.html' })
export class ResetPasswordComponent implements OnInit {
token!: string;
form = this.fb.group({ password: ['', Validators.required] });


constructor(
private fb: FormBuilder,
private route: ActivatedRoute,
private auth: AuthService,
private router: Router
) {}


ngOnInit(): void {
this.token = this.route.snapshot.queryParamMap.get('token')!;
}


submit(): void {
if (this.form.valid) {
this.auth.resetPassword(this.token, this.form.value.password!)
.subscribe(() => this.router.navigate(['/login']));
}
}
}