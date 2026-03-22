import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { HistoryModal } from '../history-modal/history-modal';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-history',
  imports: [MatButtonModule, MatIcon, DatePipe],
  templateUrl: './history.html',
  styleUrl: './history.scss',
})
export class History {
  private modalService = inject(MatDialog);
  public historyList: Array<{
    sodium: number;
    water: number;
    food: string;
    date: string;
    time: string;
  }> = [
    {
      sodium: 200,
      water: 600,
      date: '2026-02-03',
      food: 'suco de acerola',
      time: '00:54',
    },
  ];

  public openModal(): void {
    const modalRef = this.modalService.open(HistoryModal);

    modalRef
      .afterClosed()
      .subscribe(
        (value: {
          date: string;
          food: string;
          sodium: number;
          water: number;
        }) => {
          if (!value) {
            return;
          }
          const dateInfos = value.date.split("T")
          const date = dateInfos[0];
          const time = dateInfos[1];
          const historyItem: {
            sodium: number;
            water: number;
            food: string;
            date: string;
            time: string;
          } = {
            sodium: value.sodium,
            water: value.water,
            food: value.food,
            date,
            time
          };
          this.historyList.push(historyItem);
        },
      );
  }
}
