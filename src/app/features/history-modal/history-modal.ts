import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogTitle,
  MatDialogContent,
  MatDialogActions,
  MatDialogClose,
  MAT_DIALOG_DATA,
  MatDialogRef,
} from '@angular/material/dialog';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';

@Component({
  selector: 'app-history-modal',
  imports: [
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
    MatButtonModule,
    ReactiveFormsModule,
    NgxMaskDirective
  ],
  providers: [provideNgxMask()],
  templateUrl: './history-modal.html',
  styleUrl: './history-modal.scss',
})
export class HistoryModal implements OnInit {
  public form!: FormGroup;
  private modalRef = inject(MatDialogRef);
  private formBuilder = inject(FormBuilder);

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      date: [null],
      food: [null],
      sodium: [null],
      water: [null],
    });
  }

  public close(register: boolean): void {
    if (!register) {
      this.modalRef.close();
      return;
    }
    const historyData: {
      date: string;
      food: string;
      sodium: number;
      water: number;
    } = {
      date: this.form.get('date')?.value,
      food: this.form.get('food')?.value,
      sodium: this.form.get('sodium')?.value,
      water: this.form.get('water')?.value,
    };

    this.modalRef.close(historyData);
  }
}
