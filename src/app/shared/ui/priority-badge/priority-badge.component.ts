import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-priority-badge',
  standalone: true,
  imports: [],
  templateUrl: './priority-badge.component.html',
  styleUrls: ['./priority-badge.component.scss']
})
export class PriorityBadgeComponent {
  @Input() priority: 'low' | 'medium' | 'high' = 'medium';
}
