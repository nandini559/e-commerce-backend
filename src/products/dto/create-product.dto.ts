
import {
    IsString,
    IsNotEmpty,
    IsNumber,
    Min,
    IsUrl,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {

    @ApiProperty({ example: 'Classic Leather Tote' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 'Tote Bags' })
    @IsString()
    @IsNotEmpty()
    category: string;

    @ApiProperty({ example: 2499 })
    @IsNumber()
    @Min(0)
    price: number;

    @ApiProperty({
        example: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600',
    })
    @IsUrl()
    image: string;
}
