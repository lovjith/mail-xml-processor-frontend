import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ExtractionService } from '../../core/services/extraction.service';
import { EmailTester } from './email-tester';
import { of, throwError } from 'rxjs';
import { ExtractionResult } from '../../core/models/extraction.models';

describe('EmailTester (Vitest)', () => {
  let component: EmailTester;
  let extractionService: ExtractionService;

  const mockResults: ExtractionResult[] = [
    {
      emailIndex: 0,
      extractedXmlBlocks: ['<expense>...</expense>'],
      extractedJsonBlocks: [],
      taggedFields: {},
      errors: []
    }
  ];

  beforeEach(() => {
    extractionService = {
      processEmails: vi.fn()
    } as unknown as ExtractionService;

    component = new EmailTester(extractionService);
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should set error when no emails provided', () => {
    component.emailText = '   '; // whitespace
    component.submit();

    expect(component.errorMessage()).toBe('Please enter at least one email.');
    expect(component.isProcessing()).toBe(false);
  });

  it('should set results on success', () => {
    vi.spyOn(extractionService, 'processEmails').mockReturnValue(of(mockResults));

    component.submit();

    expect(extractionService.processEmails).toHaveBeenCalled();
    expect(component.results()).toEqual(mockResults);
    expect(component.isProcessing()).toBe(false);
  });

  it('should handle errors properly', () => {
    vi.spyOn(extractionService, 'processEmails').mockReturnValue(
      throwError(() => ({ error: 'Server error' }))
    );

    component.submit();

    expect(component.errorMessage()).toBe('Server error');
    expect(component.isProcessing()).toBe(false);
  });
});
