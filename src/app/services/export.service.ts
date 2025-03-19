import { Injectable } from '@angular/core';
import { EmailElement } from './email-builder.service';

@Injectable({
  providedIn: 'root'
})
export class ExportService {
  constructor() {}

  // Export to HTML
  exportToHTML(elements: EmailElement[]): string {
    let html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          /* Add your email CSS here */
          body { font-family: Arial, sans-serif; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          /* Add more styles as needed */
        </style>
      </head>
      <body>
        <div class="container">
    `;

    // Convert each element to HTML
    elements.forEach(element => {
      html += this.elementToHTML(element);
    });

    html += `
        </div>
      </body>
      </html>
    `;

    return html;
  }

  // Export to plain text
  exportToText(elements: EmailElement[]): string {
    return elements
      .map(element => this.elementToText(element))
      .join('\n\n');
  }

  private elementToHTML(element: EmailElement): string {
    switch (element.type) {
      case 'title':
        return `<h1 style="font-size: 24px; font-weight: bold;">${element.content}</h1>`;
      case 'paragraph':
        return `<p style="font-size: 16px; line-height: 1.5;">${element.content}</p>`;
      case 'image':
        return `<img src="${element.content}" style="max-width: 100%; height: auto;" />`;
      case 'button':
        return `
          <div style="text-align: center; margin: 20px 0;">
            <a href="${element.content.url}" 
               style="background: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 4px;">
              ${element.content.text}
            </a>
          </div>
        `;
      case 'divider':
        return `<hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />`;
      case 'social':
        return this.generateSocialLinks(element.content);
      default:
        return '';
    }
  }

  private elementToText(element: EmailElement): string {
    switch (element.type) {
      case 'title':
        return element.content.toUpperCase();
      case 'paragraph':
        return element.content;
      case 'button':
        return `[${element.content.text}] (${element.content.url})`;
      case 'divider':
        return '---';
      case 'social':
        return 'Follow us on social media';
      default:
        return '';
    }
  }

  private generateSocialLinks(socialLinks: any): string {
    // Generate HTML for social media links
    return `
      <div style="text-align: center; margin: 20px 0;">
        ${Object.entries(socialLinks).map(([platform, url]) => `
          <a href="${url}" style="margin: 0 10px; text-decoration: none;">
            <img src="path-to-${platform}-icon.png" alt="${platform}" style="width: 24px; height: 24px;" />
          </a>
        `).join('')}
      </div>
    `;
  }
}  