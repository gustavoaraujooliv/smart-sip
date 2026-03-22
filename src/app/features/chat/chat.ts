import { NgClass } from '@angular/common';
import { Component, inject, OnInit, Signal, signal, WritableSignal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-chat',
  imports: [NgClass, ReactiveFormsModule, ReactiveFormsModule, MatButtonModule],
  templateUrl: './chat.html',
  styleUrl: './chat.scss',
})
export class Chat implements OnInit {
  public form!: FormGroup;
  public loading: WritableSignal<boolean> = signal(false);
  private readonly formBuilder = inject(FormBuilder);
  private readonly mockAIResponses: Array<{source: string, content: string}> = [{
    source: 'AI',
    content: "Nossa sinto muito por ouvir isso, você pode fazer um bochecho com água gelada ou chupar uma uva gelada"
  }]
  public messages: WritableSignal<Array<{source: string, content: string}>> = signal([
    {
      source: 'AI',
      content: 'Olá Leandro, como posso te ajudar hoje?'
    }
  ]);

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      message: [null]
    });
  }

  public send(): void {
    const control = this.form.get("message");
    const messageValue = control?.value;
    if(!messageValue) {
      return;
    }

    const messageObj: {source: string, content: string} = {
      source: 'user',
      content: messageValue,
    }

    this.messages.update((oldValue) => [...oldValue, messageObj]);
    this.addMockedMessage();
    control.setValue(null);
  }

  private addMockedMessage(): void {
    this.loading.set(true);
    setTimeout(() => {
      this.messages.update((oldValue) => [...oldValue, this.mockAIResponses[0]]);
      this.loading.set(false);
    }, 3000)
  }

}
