import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { LoginService } from 'src/app/services/login/login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
    
})
export class LoginComponent implements OnInit {
  role = '';
  model = { email: '' , password:"" ,role:""};
  private route = inject(ActivatedRoute);
  private router=inject(Router)
  private service=inject(LoginService);
  ngOnInit() {
    this.role= this.route.snapshot.paramMap.get('id') ?? '';
  }

  submitLogin(){

    
    if(this.role=="c"){
      this.model.role="chef"
      this.service.login(this.model,"chef")
    }
    else if(this.role=="n"){
      this.model.role="normal"
      this.service.login(this.model,"normal")
    }
    else{
      this.router.createUrlTree(['dfd'])
    }

  }
}
