import { Body, Controller, Delete, Get, Param, Post, Put, NotFoundException, ParseIntPipe, ValidationPipe, UseGuards, Patch, BadRequestException, Query } from '@nestjs/common';
import { CreateNinjaDto } from './dto/create-ninjas.dto.js';
import { UpdateNinjaDto } from './dto/update-ninjas.dto.js';
import { NinjasService } from './ninjas.service.js';
import { Ninja } from './ninja.entity.js';
import { GetNinjaFilterDto } from './dto/get-ninja-filter.dto.js';

@Controller('ninjas')
export class NinjasController {
    constructor(private ninjaService: NinjasService) { }

    @Get('/:id')
    GetById(@Param('id') id: string): Promise<Ninja> {
        return this.ninjaService.getNinjaById(id);
    }

    @Post()
    CreateNinja(@Body() CreateNinjaDto: CreateNinjaDto): Promise<Ninja> {
        return this.ninjaService.createNinja(CreateNinjaDto);
    }

    @Delete('/:id')
    DeleteNinja(@Param('id') id: string): Promise<void> {
        return this.ninjaService.DeleteNinjaById(id);
    }

    @Patch('/:id/status')
    UpdateStatus(@Body() UpdateNinjaDto: UpdateNinjaDto, @Param('id') id: string) {
        const { status } = UpdateNinjaDto;
        if (!status) {
            throw new BadRequestException('Status is required');
        }
        return this.ninjaService.updateNinjaStatus(id, status);
    }
 
    @Get()
    GetNinjas(@Query() filterDto: GetNinjaFilterDto): Promise<Ninja[]> {
        // Bug fix: the list route called a nonexistent service method; fixed to call getNinjas.
        return this.ninjaService.getNinjas(filterDto);
    }
    
}
