
import {
    IsString,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    Min,
} from 'class-validator';

import {
    ApiProperty,
    ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreateProductDto {

    @ApiProperty({ example: 'Wireless Headphones', description: 'Product name' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 1999, description: 'Product price' })
    @IsNumber()
    @Min(0)
    price: number;

    @ApiPropertyOptional({ example: 'Bluetooth wireless headphones' })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiPropertyOptional({ example: 'Electronics' })
    @IsOptional()
    @IsString()
    category?: string;

    @ApiPropertyOptional({ example: 'https://example.com/image.jpg' })
    @IsOptional()
    @IsString()
    imageUrl?: string;

    @ApiPropertyOptional({ example: 20, description: 'Available stock' })
    @IsOptional()
    @IsNumber()
    @Min(0)
    stock?: number;
}
