import { BaseDto } from './base-dto';
import { SelectListItemDto } from './select-list-item-dto';
import { IncomingMaterialItem } from './incoming-material-item';

export interface IncomingDocument extends BaseDto {
    documentDate: Date;
    documentNumber: number;
    completed: boolean;
    contractor: SelectListItemDto;
    contract: SelectListItemDto;
    warehouse: SelectListItemDto;
    materialItems: IncomingMaterialItem[];
}
