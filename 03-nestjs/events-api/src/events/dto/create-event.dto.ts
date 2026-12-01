import { Transform } from 'class-transformer';
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsString,
  Min,
} from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value?.toLowerCase().trim())
  title: string;

  @IsDateString({}, { message: 'Date is invalid, example: 2023-10-10' })
  date: string;

  @IsInt()
  @Min(1)
  capacity: number;
}
