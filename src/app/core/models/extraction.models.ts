export interface ExtractionResult {
  emailIndex: number;
  extractedXmlBlocks: string[];
  extractedJsonBlocks: string[];
  taggedFields: Record<string, string>;
  errors: string[];
}

export interface EmailBatchRequest {
  emails: string[];
}
