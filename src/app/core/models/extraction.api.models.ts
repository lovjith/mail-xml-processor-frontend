export interface ExpenseDataDto {
  costCentre?: string;
  total?: number;
  paymentMethod?: string;
  salesTax?: number;
  totalExcludingTax?: number;
}

export interface ExtractionResultDto {
  emailIndex: number;
  data?: ExpenseDataDto;
  extractedXmlBlocks: string[];
  extractedJsonBlocks: string[];
  taggedFields: Record<string, string>;
  errors: string[];
}
