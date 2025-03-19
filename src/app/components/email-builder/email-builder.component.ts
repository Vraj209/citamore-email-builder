import { Component } from '@angular/core';
import { EmailBuilderService } from '../../services/email-builder.service';
import { TemplateService } from '../../services/template.service';
import { ExportService } from '../../services/export.service';

@Component({
  selector: 'app-email-builder',
  template: `...`
})
export class EmailBuilderComponent {
  constructor(
    private emailBuilderService: EmailBuilderService,
    private templateService: TemplateService,
    private exportService: ExportService
  ) {
    // Subscribe to email content changes
    this.emailBuilderService.getEmailContent().subscribe(content => {
      // Handle content updates
    });
  }

  // Example method to export email
  exportEmail() {
    this.emailBuilderService.getEmailContent().subscribe(content => {
      const htmlOutput = this.exportService.exportToHTML(content);
      // Handle the HTML output (e.g., download, preview, etc.)
    });
  }

  // Example method to save template
  saveAsTemplate() {
    this.emailBuilderService.getEmailContent().subscribe(content => {
      const template = {
        id: Date.now().toString(),
        name: 'New Template',
        content: content
      };
      this.templateService.saveTemplate(template);
    });
  }
} 