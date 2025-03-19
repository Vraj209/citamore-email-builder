import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface EmailElement {
  id: string;
  type: string;
  content: any;
  style?: any;
}

@Injectable({
  providedIn: 'root'
})
export class EmailBuilderService {
  private emailContent = new BehaviorSubject<EmailElement[]>([]);
  
  constructor() {}

  // Get current email content
  getEmailContent(): Observable<EmailElement[]> {
    return this.emailContent.asObservable();
  }

  // Add new element
  addElement(element: EmailElement) {
    const currentContent = this.emailContent.getValue();
    this.emailContent.next([...currentContent, element]);
  }

  // Remove element
  removeElement(elementId: string) {
    const currentContent = this.emailContent.getValue();
    this.emailContent.next(
      currentContent.filter(element => element.id !== elementId)
    );
  }

  // Update element
  updateElement(elementId: string, updates: Partial<EmailElement>) {
    const currentContent = this.emailContent.getValue();
    this.emailContent.next(
      currentContent.map(element => 
        element.id === elementId ? { ...element, ...updates } : element
      )
    );
  }

  // Reorder elements
  reorderElements(startIndex: number, endIndex: number) {
    const currentContent = this.emailContent.getValue();
    const [removed] = currentContent.splice(startIndex, 1);
    currentContent.splice(endIndex, 0, removed);
    this.emailContent.next([...currentContent]);
  }

  // Clear all content
  clearContent() {
    this.emailContent.next([]);
  }
}
