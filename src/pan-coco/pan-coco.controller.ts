import { Controller, Get, Post, Body, Param, ParseIntPipe, Patch, Delete, HttpCode } from '@nestjs/common';
import { PanCocoService } from './pan-coco.service';
import { CreatePanCocoDto } from './dto/create-pan-coco.dto';
import { UpdatePanCocoDto } from './dto/update-pan-coco.dto';

@Controller('pan-coco')
export class PanCocoController {
  constructor(private readonly panCocoService: PanCocoService) { }

  @Get()
  async list() {
    return this.panCocoService.findAll();
  }

  @Post()
  async create(@Body() dto: CreatePanCocoDto) {
    return this.panCocoService.create(dto);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.panCocoService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePanCocoDto) {
    return this.panCocoService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.panCocoService.remove(id);
  }
}
