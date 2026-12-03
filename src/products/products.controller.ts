import {
    Controller,
    Get,
    Post,
    Body,
} from '@nestjs/common';

import {
    ApiTags,
    ApiOperation,
    ApiCreatedResponse,
    ApiOkResponse,
} from '@nestjs/swagger';

import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';

@ApiTags('Products')
@Controller('products')
export class ProductsController {

    constructor(
        private readonly productsService: ProductsService,
    ) { }

    // GET API
    @Get()
    @ApiOperation({ summary: 'Get all products' })
    @ApiOkResponse({ description: 'Products fetched successfully' })
    getAllProducts() {
        return this.productsService.getAllProducts();
    }

    // POST API
    @Post()
    @ApiOperation({ summary: 'Add a new product' })
    @ApiCreatedResponse({ description: 'Product created successfully' })
    createProduct(@Body() createProductDto: CreateProductDto) {
        return this.productsService.createProduct(createProductDto);
    }
}