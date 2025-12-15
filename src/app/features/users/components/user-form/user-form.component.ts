import { Component, OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { UserService } from "../../services/user.service";

@Component({ selector: 'app-user-form', templateUrl: './user-form.component.html' })
export class UserFormComponent implements OnInit {
userForm!: FormGroup;


constructor(private fb: FormBuilder, private userService: UserService) {}


ngOnInit(): void {
this.userForm = this.fb.group({
firstName: ['', Validators.required],
lastName: ['', Validators.required],
email: ['', [Validators.required, Validators.email]],
role: ['', Validators.required],
isActive: [true]
});
}


submit(): void {
if (this.userForm.valid) {
this.userService.createUser(this.userForm.value).subscribe();
}
}
}