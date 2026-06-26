import { Component, Input } from '@angular/core';
import { GridModule } from '@progress/kendo-angular-grid';
import { GridColumnConfig } from '../../models/dashboard.models';
import { SmartBoxComponent } from '../smart-box/smart-box.component';

@Component({
  selector: 'app-data-grid-card',
  standalone: true,
  imports: [GridModule, SmartBoxComponent],
  templateUrl: './data-grid-card.component.html',
  styleUrl: './data-grid-card.component.css',
})
export class DataGridCardComponent {
  @Input() public title = '';
  @Input() public data: unknown[] = [];
  @Input() public columns: GridColumnConfig[] = [];
  @Input() public smartMessage = '';
  @Input() public pageSize = 5;
}
