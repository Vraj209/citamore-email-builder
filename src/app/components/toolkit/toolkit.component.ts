import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TextStyle {
  fontFamily?: string;
  fontSize?: string;
  color?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  alignment?: 'left' | 'center' | 'right';
}

@Component({
  selector: 'app-toolkit',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="w-72 bg-white border-l border-gray-200 p-4">
      <div class="mb-6">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">Style Options</h2>
        
        <!-- Quick Styles -->
        <div class="flex flex-wrap gap-2 mb-6">
          <button (click)="onTextStyleChange('bold')"
                  class="inline-flex items-center justify-center w-9 h-9 rounded border border-gray-200 hover:bg-gray-50">
            <span class="material-icons text-gray-600">format_bold</span>
          </button>
          <button (click)="onTextStyleChange('italic')"
                  class="inline-flex items-center justify-center w-9 h-9 rounded border border-gray-200 hover:bg-gray-50">
            <span class="material-icons text-gray-600">format_italic</span>
          </button>
          <button (click)="onTextStyleChange('underline')"
                  class="inline-flex items-center justify-center w-9 h-9 rounded border border-gray-200 hover:bg-gray-50">
            <span class="material-icons text-gray-600">format_underlined</span>
          </button>
          <button (click)="onAlignmentChange('left')"
                  class="inline-flex items-center justify-center w-9 h-9 rounded border border-gray-200 hover:bg-gray-50">
            <span class="material-icons text-gray-600">format_align_left</span>
          </button>
          <button (click)="onAlignmentChange('center')"
                  class="inline-flex items-center justify-center w-9 h-9 rounded border border-gray-200 hover:bg-gray-50">
            <span class="material-icons text-gray-600">format_align_center</span>
          </button>
          <button (click)="onAlignmentChange('right')"
                  class="inline-flex items-center justify-center w-9 h-9 rounded border border-gray-200 hover:bg-gray-50">
            <span class="material-icons text-gray-600">format_align_right</span>
          </button>
        </div>

        <!-- Font Family -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">Font Family</label>
          <div class="grid grid-cols-1 gap-2">
            <button *ngFor="let font of fontFamilies"
                    (click)="onFontStyleChange(font)"
                    class="text-left px-3 py-2 rounded border border-gray-200 hover:bg-gray-50 truncate"
                    [style.fontFamily]="font">
              {{font}}
            </button>
          </div>
        </div>

        <!-- Font Size -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">Font Size</label>
          <div class="flex flex-wrap gap-2">
            <button *ngFor="let size of fontSizes"
                    (click)="onFontSizeChange(size)"
                    class="px-3 py-1.5 rounded border border-gray-200 hover:bg-gray-50 text-sm">
              {{size}}px
            </button>
          </div>
        </div>

        <!-- Colors -->
        <div class="mb-6">
          <label class="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
          <div class="grid grid-cols-6 gap-2">
            <button *ngFor="let color of colors"
                    (click)="onColorChange(color)"
                    class="w-8 h-8 rounded-full border border-gray-200 shadow-sm"
                    [style.backgroundColor]="color">
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      height: 100%;
      overflow-y: auto;
    }
  `]
})
export class ToolkitComponent {
  @Output() styleChange = new EventEmitter<TextStyle>();

  fontFamilies = [
    'Arial',
    'Helvetica',
    'Times New Roman',
    'Georgia',
    'Verdana',
    'Roboto',
    'Open Sans'
  ];

  fontSizes = ['12', '14', '16', '18', '20', '24', '32'];

  colors = [
    '#000000', // Black
    '#4A5568', // Gray
    '#E53E3E', // Red
    '#DD6B20', // Orange
    '#D69E2E', // Yellow
    '#38A169', // Green
    '#3182CE', // Blue
    '#805AD5', // Purple
    '#D53F8C', // Pink
    '#2C5282', // Dark Blue
    '#2D3748', // Dark Gray
    '#742A2A', // Dark Red
  ];

  onFontStyleChange(fontFamily: string) {
    this.styleChange.emit({ fontFamily });
  }

  onFontSizeChange(size: string) {
    this.styleChange.emit({ fontSize: `${size}px` });
  }

  onColorChange(color: string) {
    this.styleChange.emit({ color });
  }

  onTextStyleChange(style: 'bold' | 'italic' | 'underline') {
    const styleUpdate: TextStyle = {};
    styleUpdate[style] = true;
    this.styleChange.emit(styleUpdate);
  }

  onAlignmentChange(alignment: 'left' | 'center' | 'right') {
    this.styleChange.emit({ alignment });
  }
} 