import { Component, Input } from '@angular/core';
import { SummaryMetric } from '../../models/dashboard.models';

@Component({
  selector: 'app-summary-cards',
  standalone: true,
  templateUrl: './summary-cards.component.html',
  styleUrl: './summary-cards.component.css',
})
export class SummaryCardsComponent {
  @Input() public metrics: SummaryMetric[] = [];
}
