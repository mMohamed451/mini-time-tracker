import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-chip',
  standalone: true,
  imports: [],
  templateUrl: './status-chip.component.html',
  styleUrls: ['./status-chip.component.scss']
})
export class StatusChipComponent {
  @Input() status: 'todo' | 'in_progress' | 'done' = 'todo';

  get statusLabel(): string {
    return this.status.replace('_', ' ');
  }
}
