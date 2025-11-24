import { ExtractionResultDto } from '../models/extraction.api.models';
import { ExtractionResult } from '../models/extraction.models';

export function mapExtractionResult(dto: ExtractionResultDto): ExtractionResult {
  return {
    emailIndex: dto.emailIndex,
    extractedXmlBlocks: dto.extractedXmlBlocks ?? [],
    extractedJsonBlocks: dto.extractedJsonBlocks ?? [],
    taggedFields: dto.taggedFields ?? {},
    errors: dto.errors ?? []
  };
}

export function mapExtractionResults(dtos: ExtractionResultDto[]): ExtractionResult[] {
  return dtos.map(mapExtractionResult);
}
