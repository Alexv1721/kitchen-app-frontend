import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/User/login/login.component';
import { RegisterComponent } from './features/User/register/register.component';
import { HomeComponent } from './features/Home/home/home.component';
import { PageNotFoundComponent } from './features/page-not-found/page-not-found.component';

const routes:Routes=[
    {path:'',component:HomeComponent}
    ,{path:'login/:id',component:LoginComponent},
    {path:'register/:id',component:RegisterComponent},
    {path:"***",component:PageNotFoundComponent}
]

@NgModule({
  imports: [RouterModule.forRoot(routes),RouterModule],
  exports: [RouterModule]
})
export class AppRoutingModule { }