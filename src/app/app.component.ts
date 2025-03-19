import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { EmailBuilderComponent } from './email-builder/email-builder.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, EmailBuilderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'email-builder';
}
