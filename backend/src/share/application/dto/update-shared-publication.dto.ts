import { PartialType } from '@nestjs/swagger';
import { SelectContentsDto } from './select-contents.dto';

export class UpdateSharedPublicationDto extends PartialType(SelectContentsDto) {}
