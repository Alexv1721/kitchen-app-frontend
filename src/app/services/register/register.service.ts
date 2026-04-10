import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  private http = inject(HttpClient);

 public register(formValue: any, file: File | null,id:any) {


  
  const formData = new FormData();

    if(id=='1'){
    formData.append("Cookname", formValue.Cookname);
    formData.append("Channelname", formValue.Channelname);
    formData.append("email", formValue.email);
    formData.append("password", formValue.password);
    formData.append("address", formValue.address);
    formData.append("contactNo", formValue.contactNo);
    formData.append("bio", formValue.bio || "");
    formData.append("role", "chef");    
    formValue.foods.forEach((food:any, i:any) => {
      formData.append(`foods[${i}].foodName`, food.foodName || "");
      formData.append(`foods[${i}].recipe`, food.recipe || "");
  formData.append("profilePicPath", file || ""); 
      food.ingredients.forEach((ing:any, j:any) => {
        formData.append(`foods[${i}].ingredients[${j}].name`, ing.name);
      });
    });
  }
  else{
    formData.append("name", formValue.name);
    formData.append("email", formValue.email);
    formData.append("password", formValue.password);
    formData.append("address", formValue.address);
    formData.append("contactNo", formValue.contactNo);
    formData.append("bio", formValue.bio || "");
    formData.append("role", "normal");
  }




    
  

  return this.http.post("http://localhost:5132/api/user/register", formData)
    .subscribe({
      next: (res) => console.log(res),
      error: (err) => console.log(err)
    });
}

}