export interface ExpenseData {
  costCentre?: string;
  total?: number;
  paymentMethod?: string;
  salesTax?: number;
  totalExcludingTax?: number;
}

export interface ExtractionResult {
  emailIndex: number;
  data?: ExpenseData;
  extractedXmlBlocks: string[];
  extractedJsonBlocks: string[];
  taggedFields: Record<string, string>;
  errors: string[];
}

export interface EmailBatchRequest {
  emails: string[];
}
