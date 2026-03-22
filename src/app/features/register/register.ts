import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { Router } from '@angular/router';
import { NgxMaskDirective, provideNgxMask } from "ngx-mask";

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, MatButtonModule, MatIcon, NgxMaskDirective],
  templateUrl: './register.html',
  styleUrl: './register.scss',
  providers: [provideNgxMask()]
})
export class Register implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  public form!: FormGroup;

  public readonly genderOptions: Array<{ value: number, text: string }> = [
    {
      value: 0,
      text: "Masculino"
    },
    {
      value: 1,
      text: "Feminino"
    }
  ] 

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      login: [null],
      password: [null],
      age: [null],
      name: [null],
      sodium: [null],
      water: [null],
      gender: [1],
    });
  }

  public goBack(): void {
    this.router.navigateByUrl('login');
  }
}
