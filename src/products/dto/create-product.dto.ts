import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, Min } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Caderno' })
  @IsString()
  name: string;

  @ApiProperty({ example: 12.5 })
  @IsNumber()
  @Min(0)
  price: number;
}
