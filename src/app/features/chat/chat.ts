import { NgClass } from '@angular/common';
import {
  Component,
  inject,
  OnInit,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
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
  private readonly mockAIResponses: Array<{ source: string; content: string }> =
    [
      {
        source: 'AI',
        content:
          'Nossa sinto muito por ouvir isso, você pode fazer um bochecho com água gelada ou chupar uma uva gelada',
      },
    ];
  public messages: WritableSignal<Array<{ source: string; content: string }>> =
    signal([
      {
        source: 'AI',
        content: 'Olá Leandro, como posso te ajudar hoje?',
      },
    ]);

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      message: [null],
    });
  }

  public send(): void {
    const control = this.form.get('message');
    const messageValue = control?.value;
    if (!messageValue) {
      return;
    }

    const messageObj: { source: string; content: string } = {
      source: 'user',
      content: messageValue,
    };
    this.messages.update((oldValue) => [...oldValue, messageObj]);
    this.addMockedMessage(messageObj);
    control.setValue(null);
  }

  private addMockedMessage(message: any): void {
    this.loading.set(true);
    setTimeout(() => {
      this.getResponse(message);
      this.loading.set(false);
    }, 3000);
  }

  private getResponse(message: { source: string; content: string }): void {
    let messageObj: { source: string; content: string };
    if (
      message.content.includes(
        'Estou com muita sede, mas já ultrapassei o limite de água. Estou desesperado sem saber o que fazer',
      )
    ) {
      const aiMessage: string = `Eu sinto muito, de verdade. Sei que a sensação de boca seca é agoniante. Como você já atingiu o limite, beber mais agora pode sobrecarregar seu corpo, então vamos tentar dar um 'truque' nos seus receptores de sede sem engolir líquidos?

• Gelo picado: Pegue uma pedrinha de gelo bem pequena (do tamanho de um grão de feijão) e deixe derreter lentamente na boca. O frio ajuda a 'anestesiar' a sede.
• Higiene bucal: Escovar os dentes com uma pasta refrescante ou usar um enxaguante bucal gelado ajuda muito a tirar aquela sensação de 'boca de algodão'.
• Fruta congelada: Se sua dieta permitir, uma uva congelada ou um pedacinho de limão gelado estimula a salivação.`;
      messageObj = {
        source: 'AI',
        content: aiMessage,
      };
      this.messages.update((oldValue) => [...oldValue, messageObj]);
    } else if (
      message.content.includes(
        'Bebi mais água do que era previsto para agora de tarde. Estou com medo, o que eu faço?',
      )
    ) {
      const aiMessage: string = `Respire fundo. Aconteceu, e se culpar só vai te deixar mais ansioso (o que aumenta a sede!). O importante agora é o que faremos a seguir:

• Ajuste o Próximo Bloco: Vamos tentar reduzir um pouco as próximas horas para compensar, mas sem passar mal.
• Cuidado com o Sal: Verifique se o que você comeu antes não estava muito salgado. O sal é o maior inimigo da sua restrição agora.
• Sinais de Alerta: Se sentir falta de ar ou inchaço excessivo, você sabe que precisa avisar seu médico, ok?`;
      messageObj = {
        source: 'AI',
        content: aiMessage,
      };
      this.messages.update((oldValue) => [...oldValue, messageObj]);
    } else if (
      message.content.includes(
        'Fiquei com muita sede hoje. Como posso fazer a minha água render mais amanhã?',
      )
    ) {
      const aiMessage: string = `Ótima pergunta! Planejamento é tudo. Aqui estão três dicas de ouro:

• Copos pequenos: Use copos de 50ml ou 100ml. Beber um copo pequeno cheio dá mais satisfação visual do que um copo grande pela metade.
• Picolé caseiro: Congele sua cota de chá ou água com limão em formas de picolé. O tempo que você leva para consumir ajuda a saciar a vontade.
• Temperatura: Beba tudo muito gelado. Líquidos gelados mandam sinais de saciedade mais rápidos para o cérebro do que líquidos em temperatura ambiente.`;
      messageObj = {
        source: 'AI',
        content: aiMessage,
      };
      this.messages.update((oldValue) => [...oldValue, messageObj]);
    } else if (
      message.content.includes(
        'Quando sei que eu preciso consultar meu médico com urgência?',
      )
    ) {
      const aiMessage: string = `Essa é a pergunta mais importante que você pode fazer. Em casos de restrição hídrica, o acúmulo de líquidos pode sobrecarregar o coração e os pulmões rapidamente.
Aqui estão os "Sinais Vermelhos". Se você notar qualquer um destes, deve procurar atendimento médico ou uma emergência imediatamente:

• Falta de ar inexplicável: Se você sentir dificuldade para respirar ao fazer esforços mínimos ou, principalmente, se precisar de mais travesseiros para conseguir dormir (precisar ficar sentado para respirar melhor).
• Tosse seca persistente: Especialmente se ela piorar quando você se deita.
• Diminuição súbita da urina: Se você perceber que, mesmo bebendo a sua cota permitida, quase não está indo ao banheiro.
• Confusão ou cansaço extremo: Sentir-se muito sonolento, desorientado ou com uma fraqueza que não é comum para você.`;
      messageObj = {
        source: 'AI',
        content: aiMessage,
      };
      this.messages.update((oldValue) => [...oldValue, messageObj]);
    }
  }

  autoResize(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;

    textarea.style.height = 'auto';

    textarea.style.height = `${textarea.scrollHeight}px`;
  }
}
