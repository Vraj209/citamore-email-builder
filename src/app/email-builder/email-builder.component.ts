import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { ToolkitComponent, TextStyle } from '../components/toolkit/toolkit.component';
import { PreviewComponent } from '../components/preview/preview.component';

interface EmailTemplate {
  name: string;
  content: EmailContent[];
  createdAt: string;
  updatedAt: string;
}

interface EmailContent {
  type: string;
  content: string;
  isEditing?: boolean;
  style?: TextStyle;
}

@Component({
  selector: 'app-email-builder',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule, ToolkitComponent, PreviewComponent],
  template: `
    <div class="flex flex-col h-screen">
      <!-- Top Action Bar -->
      <div class="bg-white border-b border-gray-200 px-4 py-3">
        <div class="flex justify-between items-center max-w-7xl mx-auto">
          <div class="flex items-center space-x-2">
            <button class="p-2 hover:bg-gray-100 rounded-full" title="Back">
              <span class="material-icons">arrow_back</span>
            </button>
            <h1 class="text-lg font-semibold">Create blast email</h1>
          </div>
          <div class="flex items-center space-x-3">
            <button class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md flex items-center" (click)="togglePreview()">
              <span class="material-icons mr-1">preview</span>
              Preview
            </button>
            <button class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md flex items-center" (click)="saveEmail()">
              <span class="material-icons mr-1">save</span>
              Save
            </button>
            <button class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-md flex items-center" (click)="exportEmail()">
              <span class="material-icons mr-1">download</span>
              Export
            </button>
            <button class="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 flex items-center" (click)="sendEmail()">
              <span class="material-icons mr-1">send</span>
              Send
            </button>
          </div>
        </div>
      </div>

      <!-- Main Content Area -->
      <div class="flex flex-1 overflow-hidden">
        <!-- Sidebar -->
        <div class="w-72 bg-white border-r border-gray-200">
          <div class="p-4">
            <h2 class="text-lg font-semibold mb-4">Add Content</h2>
            <div class="grid grid-cols-2 gap-3">
              <div *ngFor="let element of elements" 
                   (click)="addElement(element)"
                   class="flex flex-col items-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                <span class="material-icons mb-1">{{element.icon}}</span>
                <span class="text-sm">{{element.label}}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Main Content -->
        <div class="flex-1 bg-gray-50 overflow-auto">
          <div class="p-4">
            <div class="max-w-2xl mx-auto bg-white rounded-lg shadow-sm p-6">
              <div cdkDropList 
                   (cdkDropListDropped)="drop($event)"
                   class="min-h-[200px]">
                <div *ngFor="let content of emailContent; let i = index" 
                     class="mb-4 group relative"
                     cdkDrag
                     [cdkDragDisabled]="content.isEditing">
                  <!-- Drag Handle -->
                  <div class="absolute left-0 top-0 hidden group-hover:flex items-center space-x-2 bg-white p-1 rounded shadow cursor-move cdkDragHandle"
                       cdkDragHandle>
                    <span class="material-icons text-gray-400">drag_indicator</span>
                  </div>

                  <!-- Edit/Delete Controls -->
                  <div class="absolute right-0 top-0 hidden group-hover:flex items-center space-x-2 bg-white p-1 rounded shadow z-10">
                    <button (click)="deleteElement(i); $event.stopPropagation()" 
                            class="text-red-500 hover:text-red-700 p-1">
                      <span class="material-icons">delete</span>
                    </button>
                  </div>

                  <!-- Content Elements -->
                  <div [ngSwitch]="content.type" class="pl-8 pr-8"> <!-- Added padding for drag/delete handles -->
                    <!-- Title -->
                    <div *ngSwitchCase="'title'" class="relative">
                      <h2 *ngIf="!content.isEditing" 
                          [style.fontFamily]="content.style?.fontFamily"
                          [style.fontSize]="content.style?.fontSize"
                          [style.color]="content.style?.color"
                          [style.fontWeight]="content.style?.bold ? 'bold' : 'normal'"
                          [style.fontStyle]="content.style?.italic ? 'italic' : 'normal'"
                          [style.textDecoration]="content.style?.underline ? 'underline' : 'none'"
                          [style.textAlign]="content.style?.alignment || 'center'"
                          class="text-3xl font-bold text-center cursor-pointer hover:bg-gray-50 p-2 rounded"
                          (click)="startEditing(i)">
                        {{content.content || 'Add a catchy title'}}
                      </h2>
                      <input *ngIf="content.isEditing"
                             [(ngModel)]="content.content"
                             [style.fontFamily]="content.style?.fontFamily"
                             [style.fontSize]="content.style?.fontSize"
                             [style.color]="content.style?.color"
                             [style.fontWeight]="content.style?.bold ? 'bold' : 'normal'"
                             [style.fontStyle]="content.style?.italic ? 'italic' : 'normal'"
                             [style.textDecoration]="content.style?.underline ? 'underline' : 'none'"
                             [style.textAlign]="content.style?.alignment || 'center'"
                             (blur)="stopEditing(i)"
                             (keyup.enter)="stopEditing(i)"
                             class="w-full text-3xl font-bold text-center p-2 border rounded"
                             [placeholder]="'Add a catchy title'"
                             autoFocus>
                    </div>

                    <!-- Paragraph -->
                    <div *ngSwitchCase="'paragraph'" class="relative">
                      <p *ngIf="!content.isEditing" 
                         [style.fontFamily]="content.style?.fontFamily"
                         [style.fontSize]="content.style?.fontSize"
                         [style.color]="content.style?.color"
                         [style.fontWeight]="content.style?.bold ? 'bold' : 'normal'"
                         [style.fontStyle]="content.style?.italic ? 'italic' : 'normal'"
                         [style.textDecoration]="content.style?.underline ? 'underline' : 'none'"
                         [style.textAlign]="content.style?.alignment"
                         class="text-gray-600 cursor-pointer hover:bg-gray-50 p-2 rounded"
                         (click)="startEditing(i)">
                        {{content.content || 'Tell your clients what you want them to know in this paragraph.'}}
                      </p>
                      <textarea *ngIf="content.isEditing"
                               [(ngModel)]="content.content"
                               [style.fontFamily]="content.style?.fontFamily"
                               [style.fontSize]="content.style?.fontSize"
                               [style.color]="content.style?.color"
                               [style.fontWeight]="content.style?.bold ? 'bold' : 'normal'"
                               [style.fontStyle]="content.style?.italic ? 'italic' : 'normal'"
                               [style.textDecoration]="content.style?.underline ? 'underline' : 'none'"
                               [style.textAlign]="content.style?.alignment"
                               (blur)="stopEditing(i)"
                               class="w-full p-2 border rounded"
                               rows="3"
                               autoFocus></textarea>
                    </div>

                    <!-- Divider -->
                    <hr *ngSwitchCase="'divider'" class="my-4">

                    <!-- Image -->
                    <div *ngSwitchCase="'image'" 
                         class="bg-gray-100 h-48 rounded-lg flex items-center justify-center cursor-pointer"
                         (click)="uploadImage(i)">
                      <img *ngIf="content.content" [src]="content.content" class="max-h-full max-w-full object-contain">
                      <span *ngIf="!content.content" class="text-gray-400">Click to add image</span>
                      <input type="file" 
                             [id]="'image-upload-' + i" 
                             class="hidden" 
                             accept="image/*"
                             (change)="handleImageUpload($event, i)">
                    </div>

                    <!-- Button -->
                    <div *ngSwitchCase="'button'" class="text-center">
                      <button *ngIf="!content.isEditing"
                              (click)="startEditing(i)"
                              class="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800">
                        {{content.content || 'Button'}}
                      </button>
                      <input *ngIf="content.isEditing"
                             [(ngModel)]="content.content"
                             (blur)="stopEditing(i)"
                             (keyup.enter)="stopEditing(i)"
                             class="text-center px-6 py-2 border rounded"
                             [placeholder]="'Button text'"
                             autoFocus>
                    </div>

                    <!-- Social -->
                    <div *ngSwitchCase="'social'" class="flex justify-center space-x-4">
                      <span class="cursor-pointer hover:text-blue-600">Facebook</span>
                      <span class="cursor-pointer hover:text-blue-400">Twitter</span>
                      <span class="cursor-pointer hover:text-pink-600">Instagram</span>
                    </div>
                  </div>

                  <!-- Drag Preview (optional) -->
                  <div *cdkDragPreview [ngSwitch]="content.type" class="bg-white p-4 rounded shadow-lg">
                    <span class="text-sm">{{content.type}}</span>
                  </div>
                </div>
              </div>
              <!-- Footer -->
              <div class="mt-8 pt-8 border-t border-gray-200">
                <div class="text-center text-sm text-gray-500">
                  <p class="font-semibold">Powered by <span class="font-bold text-2xl"><br>Citamore</span></p>
                  <p class="mt-2">You are receiving this email as you created account with Citamore</p>
                  <p class="mt-1">
                    <a href="#" class="text-blue-500 hover:underline">Unsubscribe here</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Sidebar (Toolkit) -->
        <app-toolkit 
          *ngIf="currentlyEditingIndex !== null"
          (styleChange)="applyStyle($event)">
        </app-toolkit>
      </div>
    </div>

    <!-- Preview Component -->
    <app-preview 
      [emailContent]="emailContent"
      [(isOpen)]="isPreviewOpen">
    </app-preview>
  `
})
export class EmailBuilderComponent {
  elements = [
    { type: 'title', icon: 'title', label: 'Title' },
    { type: 'paragraph', icon: 'subject', label: 'Paragraph' },
    { type: 'divider', icon: 'remove', label: 'Divider' },
    { type: 'image', icon: 'image', label: 'Image' },
    { type: 'button', icon: 'smart_button', label: 'Button' },
    { type: 'social', icon: 'share', label: 'Social' }
  ];

  emailContent: EmailContent[] = [];

  addElement(element: any) {
    this.emailContent.push({ 
      type: element.type, 
      content: '',
      isEditing: false,
      style: {} 
    });
  }

  startEditing(index: number) {
    this.emailContent.forEach(item => item.isEditing = false);
    this.currentlyEditingIndex = index;
    this.emailContent[index].isEditing = true;
  }

  stopEditing(index: number) {
    this.emailContent[index].isEditing = false;
    this.currentlyEditingIndex = null;
  }

  deleteElement(index: number) {
    this.emailContent.splice(index, 1);
  }

  uploadImage(index: number) {
    const fileInput = document.getElementById('image-upload-' + index) as HTMLInputElement;
    fileInput?.click();
  }

  handleImageUpload(event: any, index: number) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.emailContent[index].content = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  drop(event: CdkDragDrop<string[]>) {
    moveItemInArray(this.emailContent, event.previousIndex, event.currentIndex);
  }

  previewEmail() {
    // Implement preview functionality
    console.log('Preview email');
  }

  saveEmail() {
    // Implement save functionality
    console.log('Save email');
  }

  sendEmail() {
    // Implement send functionality
    console.log('Send email');
  }

  applyStyle(style: TextStyle) {
    if (this.currentlyEditingIndex !== null) {
      const currentElement = this.emailContent[this.currentlyEditingIndex];
      currentElement.style = {
        ...currentElement.style,
        ...style
      };
    }
  }

  exportEmail() {
    const template: EmailTemplate = {
      name: 'email-template',
      content: this.emailContent,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(template, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `email-template-${new Date().getTime()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }

  importEmail(event: Event) {
    const fileInput = event.target as HTMLInputElement;
    const file = fileInput.files?.[0];
    
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const template: EmailTemplate = JSON.parse(e.target?.result as string);
          this.emailContent = template.content;
        } catch (error) {
          console.error('Error importing template:', error);
          // You might want to add proper error handling/user notification here
        }
      };
      reader.readAsText(file);
    }
  }

  currentlyEditingIndex: number | null = null;
  isPreviewOpen = false;

  togglePreview() {
    this.isPreviewOpen = !this.isPreviewOpen;
  }
}
