import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Product } from "./product.entity";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productsRepository: Repository<Product>
  ) {}

  async create(
    createProductDto: CreateProductDto,
    userId: number
  ): Promise<Product> {
    const product = this.productsRepository.create({
      ...createProductDto,
      userId,
    });
    return this.productsRepository.save(product);
  }

  async findAll(userId: number): Promise<Product[]> {
    return this.productsRepository.find({
      where: { userId },
      order: { createdAt: "DESC" },
    });
  }

  async findOne(id: number, userId: number): Promise<Product> {
    const product = await this.productsRepository.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException("Product not found");
    }
    if (product.userId !== userId) {
      throw new ForbiddenException("You do not have access to this product");
    }
    return product;
  }

  async update(
    id: number,
    updateProductDto: UpdateProductDto,
    userId: number
  ): Promise<Product> {
    const product = await this.findOne(id, userId);
    Object.assign(product, updateProductDto);
    return this.productsRepository.save(product);
  }

  async remove(id: number, userId: number): Promise<void> {
    const product = await this.findOne(id, userId);
    await this.productsRepository.remove(product);
  }
}
