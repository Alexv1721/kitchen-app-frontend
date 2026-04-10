import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, AbstractControl, ValidationErrors } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RegisterService } from 'src/app/services/register/register.service';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit{

  step = 1;
   router = inject(Router);
  form: FormGroup;
  selectedImage: string | null = null;
  selectedFile: File | null = null;

   id = '';
    private route = inject(ActivatedRoute);
    ngOnInit() {
      this.id = this.route.snapshot.paramMap.get('id') ?? '';
      if(this.id=='1'){
       this.router.createUrlTree(['/registerUser'])
      }
    }

  constructor(private fb: FormBuilder, private service: RegisterService) {
    this.form = this.fb.group({
      Channelname: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
      contactNo: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10), Validators.pattern('^[0-9]*$')]],
      address: ['', Validators.required],
      foods: this.fb.array([]),
      bio: [''],
      name:[''],
      profilePic: ['']
    }, { validators: this.passwordMatchValidator });
  }


  passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return password === confirm ? null : { passwordMismatch: true };
  }

  get foods(): FormArray {
    return this.form.get('foods') as FormArray;
  }

  newFood(): FormGroup {
    return this.fb.group({
      foodName: ['', Validators.required],
      recipe: [''],
      ingredients: this.fb.array([])
    });
  }

  addFood() {
    this.foods.push(this.newFood());
  }

  removeFood(index: number) {
    this.foods.removeAt(index);
  }

  getIngredients(foodIndex: number): FormArray {
    return this.foods.at(foodIndex).get('ingredients') as FormArray;
  }

  addIngredient(foodIndex: number) {
    this.getIngredients(foodIndex).push(
      this.fb.group({
        name: ['', Validators.required],
        quantity: ['']
      })
    );
  }

  removeIngredient(foodIndex: number, ingredientIndex: number) {
    this.getIngredients(foodIndex).removeAt(ingredientIndex);
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.selectedImage = reader.result as string;
        this.form.patchValue({ profilePic: this.selectedFile?.name || '' });
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  isStep1Valid(id:any): boolean {
    const channel = this.form.get('Channelname');
    const email = this.form.get('email');
    const password = this.form.get('password');
    const confirm = this.form.get('confirmPassword');
    const contact = this.form.get('contactNo');
    const address = this.form.get('address');
    const name = this.form.get('name');
    
    return !!(
      id=='0'?channel?.valid:name?.valid &&
      email?.valid &&
      password?.valid &&
      confirm?.valid &&
      !this.form.hasError('passwordMismatch') &&
      contact?.valid &&
      address?.valid
    );
  }

  isStep2Valid(): boolean {
    if (this.foods.length === 0) return false;
    
    for (let i = 0; i < this.foods.length; i++) {
      const food = this.foods.at(i);
      if (food.get('foodName')?.invalid) return false;
      
      const ingredients = food.get('ingredients') as FormArray;
      if (ingredients.length === 0) return false;
      
      for (let j = 0; j < ingredients.length; j++) {
        if (ingredients.at(j).get('name')?.invalid) return false;
      }
    }
    return true;
  }

  isStep3Valid(): boolean {
  
    return true;
  }

  next() {
    if (this.step === 1 && this.isStep1Valid('1')) {
      this.step++;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (this.step === 2 && this.isStep2Valid()) {
      this.step++;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (this.step === 2 && !this.isStep2Valid()) {

      this.markFoodsAsTouched();
    } else if (this.step === 1) {
      this.markStep1AsTouched();
    }
  }

  prev() {
    this.step--;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  markStep1AsTouched() {
    Object.keys(this.form.controls).forEach(key => {
      if (key !== 'foods' && key !== 'bio' && key !== 'profilePic') {
        this.form.get(key)?.markAsTouched();
      }
    });
  }

  markFoodsAsTouched() {
    for (let i = 0; i < this.foods.length; i++) {
      const food = this.foods.at(i);
      food.get('foodName')?.markAsTouched();
      const ingredients = food.get('ingredients') as FormArray;
      for (let j = 0; j < ingredients.length; j++) {
        ingredients.at(j).get('name')?.markAsTouched();
      }
    }
  }

  submit(id:any):any {

    if(id=='0'){

  const formValue = this.form.value;
      const submitData = {
        ...formValue 
      }
      this.service.register(formValue, this.selectedFile,'0')
      this.form.reset();
      this.foods.clear();
     return this.router.createUrlTree(['/login/0'])
    
  }
    else{
if (this.isStep1Valid('1') && this.isStep2Valid()) {
      const formValue = this.form.value;
      const submitData = {
        ...formValue,
        profileImage: this.selectedFile ? {
          name: this.selectedFile.name,
          size: this.selectedFile.size,
          type: this.selectedFile.type,
          preview: this.selectedImage
        } : null
      };
      this.service.register(formValue, this.selectedFile,'1')
      this.form.reset();
      this.foods.clear();
      this.step = 1;
      this.selectedImage = null;
      this.selectedFile = null;
      return this.router.createUrlTree(['/login/1'])
    } 
    else {
      if (!this.isStep1Valid('1')) {
        this.markStep1AsTouched();
        alert('Please complete Step 1 correctly');
      } else if (!this.isStep2Valid()) {
        this.markFoodsAsTouched();
        alert('Please add at least one dish with valid food name and ingredients');
      }
    }
    }
    
  }
}