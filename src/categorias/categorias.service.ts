import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { UpdateCategoriaDto } from './dto/update-categoria.dto';
import { PrismaService } from '../prisma/prisma.service';
import { request } from 'express';

@Injectable()
export class CategoriasService {

  constructor(private servicio: PrismaService) {
  }


  async create(createCategoriaDto: CreateCategoriaDto) {
      let existe = await this.servicio.categoria.findFirst(
        {
          where: { nombre : createCategoriaDto.nombre }
        }
      )
      if(existe){
        throw new HttpException({
          status: HttpStatus.BAD_REQUEST,
          error: `categoria ${createCategoriaDto.nombre } ya existe en sistema`
        }, HttpStatus.BAD_REQUEST, )
      }else{
          let data =  await this.servicio.categoria.create({
            data:createCategoriaDto
          })
          return {
            success: true,
            data
          }
      }



  }

  async findAll() {
    return this.servicio.categoria.findMany()
  }

  async findOne(id: number) {
    if(  await this.servicio.categoria.findFirst({
      where: {id}
    })){
        return {
          success : true,
          data: await this.servicio.categoria.findFirst({
              where: {id}
          })
        }
    }else{
      throw new HttpException({
        status: HttpStatus.BAD_REQUEST,
        error: `categoria ${id} no existe en sistema`
      }, HttpStatus.BAD_REQUEST, )
    }
  }

  update(id: number, updateCategoriaDto: UpdateCategoriaDto) {
    return `This action updates a #${id} categoria`;
  }

  remove(id: number) {
    return `This action removes a #${id} categoria`;
  }
}
