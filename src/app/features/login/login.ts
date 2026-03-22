import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, MatButtonModule, MatIcon],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  private formBuilder = inject(FormBuilder);
  private router = inject(Router);
  public form!: FormGroup;



  ngOnInit(): void {
    this.form = this.formBuilder.group({
      login: [null],
      password: [null]
    });
  }

  public register(): void {
    this.router.navigateByUrl('register');
  }

  public login(): void {
    this.router.navigateByUrl('');
  }

}
