import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { finalize, map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ExtractionResult, EmailBatchRequest } from '../models/extraction.models';
import { mapExtractionResults } from '../mappers/extraction.mapper';

const PROCESS_ENDPOINT = '/api/Extraction/process';

@Injectable({
  providedIn: 'root'
})
export class ExtractionService {
  private readonly baseUrl = environment.apiBaseUrl;
  private readonly processEndpoint = PROCESS_ENDPOINT;

  constructor(private http: HttpClient) {}

  processEmails(emails: string[]) {
    const body = { emails };
    console.log('Outgoing body:', body);
    console.log('Uri:', `${this.baseUrl}${this.processEndpoint}`);
    
    return this.http.post<ExtractionResult[]>(
      `${this.baseUrl}${this.processEndpoint}`,
      body
    ).pipe(
      map(mapExtractionResults)
    );;
  }
}