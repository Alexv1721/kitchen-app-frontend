
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private http = inject(HttpClient);

  constructor() { }

  login(Formdata:any,role:any){
    const data={
        email:Formdata.email,
        password:Formdata.password,
        role:role
      }
      console.log("dfjkbdjkf");
      
      this.http.post("http://localhost:5132/api/user/login",data).subscribe((res)=>console.log(res)
      )
  }
}
