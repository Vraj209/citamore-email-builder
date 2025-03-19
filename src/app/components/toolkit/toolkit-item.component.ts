import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-toolkit-item',
  standalone: true,
  imports: [CommonModule, DragDropModule],
  template: `
    <div class="p-3 bg-gray-50 rounded border border-gray-200 cursor-move flex items-center gap-2" 
         cdkDrag>
      <span class="material-icons text-gray-600">{{icon}}</span>
      {{label}}
    </div>
  `
})
export class ToolkitItemComponent {
  @Input() icon: string = '';
  @Input() label: string = '';
} 