import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { UserFormComponent } from "./components/user-form/user-form.component";
import { UserListComponent } from "./components/user-list/user-list.component";

const routes: Routes = [
{ path: '', component: UserListComponent },
{ path: 'create', component: UserFormComponent },
{ path: ':id', component: UserDetailsComponent }
];


@NgModule({
imports: [RouterModule.forChild(routes)],
exports: [RouterModule]
})
export class UsersRoutingModule {}