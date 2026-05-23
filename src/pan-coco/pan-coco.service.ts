import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePanCocoDto } from './dto/create-pan-coco.dto';
import { UpdatePanCocoDto } from './dto/update-pan-coco.dto';
import { PanCoco } from './entities/pan-coco.entity';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PanCocoService {

  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePanCocoDto) {
    return this.prisma.panCoco.create({
      data: {
        nombre: dto.nombre,
        precio: dto.precio,
        stock: dto.stock,
      },
    });
  }

  async findAll() {
    return this.prisma.panCoco.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number) {

    const panCoco = await this.prisma.panCoco.findUnique({
      where: { id },
    });

    if (!panCoco) {
      throw new NotFoundException(`PanCoco ${id} no existe`);
    }

    return panCoco;
  }

  async update(id: number, dto: UpdatePanCocoDto) {

    await this.findOne(id);

    return this.prisma.panCoco.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {

    await this.findOne(id);

    await this.prisma.panCoco.delete({
      where: { id },
    });
  }
}