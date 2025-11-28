import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list'
import { ExtractionService } from '../../core/services/extraction.service';
import { ExtractionResult } from '../../core/models/extraction.models';

const  SampleEmailText = `Hi Patricia,
Please create an expense claim for the below. Relevant details are marked up as requested...

<expense><cost_centre>DEV632</cost_centre><total>35,000</total><payment_method>personal card</payment_method></expense>
 
From: William Steele
Sent: Friday, 16 June 2022 10:32 AM
To: Maria Washington
Subject: test

Hi Maria,

Please create a reservation for 10 at the at 7.30pm.  <vendor>Seaside Steakhouse</vendor> for our
 <description>development team’s project end celebration</description> on <date>27 April 2022</date> at 7.30pm

Regards,
William`;

@Component({
  standalone: true,
  selector: 'app-email-tester',
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatInputModule,
    MatCardModule,
    MatListModule,
    MatExpansionModule,
    MatDividerModule
  ],
  templateUrl: './email-tester.html',
  styleUrls: ['./email-tester.scss']
})
export class EmailTester {
  isProcessing = signal(false);
  errorMessage = signal('');
  results = signal<ExtractionResult[]>([]);

  emailText = SampleEmailText;
  emails: string[] = [];

  constructor(private extractionService: ExtractionService) {}

  submit() {
    this.errorMessage.set('');
    this.results.set([]);

    this.emails = [this.emailText]
      .map(x => x.trim())
      .filter(x => x.length > 0);

    if (this.emails.length === 0) {
      this.errorMessage.set('Please enter at least one email.');
      return;
    }

    this.isProcessing.set(true);

    this.extractionService.processEmails(this.emails)
    .subscribe({
      next: (res) => {
        console.log('Extraction results:', res);
        this.results.set(res);
      },
      error: (err) => {
        this.errorMessage.set(err?.error ?? 'Processing failed.');
        this.isProcessing.set(false);
      },
      complete: () => {
        this.isProcessing.set(false);
      }
    });
  }

  trackByIndex(_index: number, item: ExtractionResult) {
    return item.emailIndex;
  }

  json(obj: unknown): string {
    return JSON.stringify(obj, null, 2);
  }
}
