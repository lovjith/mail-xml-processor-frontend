import { ExtractionResultDto } from '../models/extraction.api.models';
import { ExtractionResult } from '../models/extraction.models';

export function mapExtractionResult(dto: ExtractionResultDto): ExtractionResult {
  const derivedTags: Record<string, string> = {};

  if (dto.extractedJsonBlocks?.length > 0) {
    const first = dto.extractedJsonBlocks[0];

    if (typeof first === 'object' && first !== null) {
      Object.assign(derivedTags, first as Record<string, string>);
    }
  }
  return {
    emailIndex: dto.emailIndex,
    data: dto.data,
    extractedXmlBlocks: dto.extractedXmlBlocks ?? [],
    extractedJsonBlocks: dto.extractedJsonBlocks as any ?? [],
    taggedFields: {
      ...dto.taggedFields,
      ...derivedTags
    },
    errors: dto.errors ?? []
  };
}

export function mapExtractionResults(dtos: ExtractionResultDto[]): ExtractionResult[] {
  return dtos.map(mapExtractionResult);
}
