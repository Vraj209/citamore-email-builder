import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { EmailElement } from './email-builder.service';

export interface Template {
  id: string;
  name: string;
  content: EmailElement[];
  thumbnail?: string;
  category?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TemplateService {
  private templates = new BehaviorSubject<Template[]>([]);
  
  constructor() {
    // Initialize with some default templates
    this.loadDefaultTemplates();
  }

  // Get all templates
  getTemplates(): Observable<Template[]> {
    return this.templates.asObservable();
  }

  // Save new template
  saveTemplate(template: Template) {
    const currentTemplates = this.templates.getValue();
    this.templates.next([...currentTemplates, template]);
    // Here you might want to add API call to persist template
  }

  // Load template
  loadTemplate(templateId: string): Template | undefined {
    return this.templates.getValue().find(t => t.id === templateId);
  }

  // Delete template
  deleteTemplate(templateId: string) {
    const currentTemplates = this.templates.getValue();
    this.templates.next(
      currentTemplates.filter(template => template.id !== templateId)
    );
    // Here you might want to add API call to delete template
  }

  private loadDefaultTemplates() {
    const defaultTemplates: Template[] = [
      {
        id: '1',
        name: 'Welcome Email',
        content: [
          {
            id: '1',
            type: 'title',
            content: 'Welcome to Our Service'
          },
          {
            id: '2',
            type: 'paragraph',
            content: "We're excited to have you on board!"
          }
        ]
      }
      // Add more default templates as needed
    ];
    
    this.templates.next(defaultTemplates);
  }
}
