import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Product, ProductDocument } from './schemas/product.schema';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class ProductsService {

    constructor(
        @InjectModel(Product.name)
        private productModel: Model<ProductDocument>,
    ) { }

    // GET: Fetch all products
    async getAllProducts(): Promise<Product[]> {
        return this.productModel.find().exec();
    }

    // POST: Add a new product
    async createProduct(
        createProductDto: CreateProductDto,
    ): Promise<Product> {
        const newProduct = new this.productModel(createProductDto);

        return newProduct.save();
    }
}