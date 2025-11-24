export interface ExtractionResultDto {
  emailIndex: number;
  extractedXmlBlocks: string[];
  extractedJsonBlocks: string[];
  taggedFields: Record<string, string>;
  errors: string[];
}
