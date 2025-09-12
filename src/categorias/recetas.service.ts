import {HttpException, HttpStatus, Injectable} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {CreateCategoriaDto} from "./dto/create-categoria.dto";
import {CreateRecetaDto} from "./dto/create-receta.dto";
import slugify from "slugify";
import * as fs from 'fs'
import {UpdateRecetaDto} from "./dto/update-receta.dto";

@Injectable()
export class RecetasService {

  constructor(private servicio: PrismaService) {
  }


  async create(createRecetaDto: CreateRecetaDto , foto:any) {
        let existeCat = await this.servicio.categoria.findFirst({
            where: {id: +createRecetaDto.categoria_id
            }});
        if (!existeCat) {
            fs.unlink(`./assets/uploads/recetas/${foto}` , ()=>{

            })
            throw new HttpException({
                status: HttpStatus.NOT_FOUND,
                error: 'no existe categoria '
            }, HttpStatus.NOT_FOUND);
        }else{
           let  existeRec = await this.servicio.receta.findFirst({
               where: {nombre: createRecetaDto.nombre},
           })
            if (existeRec) {
                fs.unlink(`./assets/uploads/recetas/${foto}` , ()=>{

                })
                throw new HttpException({
                    status: HttpStatus.NOT_FOUND,
                    error: 'ya existe la receta'
                }, HttpStatus.NOT_FOUND);
            }else {
                let creada = await this.servicio.receta.create({
                    data:{
                        nombre : createRecetaDto.nombre,
                        slug : slugify(createRecetaDto.nombre),
                        tiempo: createRecetaDto.tiempo,
                        descripcion: createRecetaDto.descripcion,
                        categoria_id: +createRecetaDto.categoria_id ,
                        foto: foto,
                    }
                })
                return {
                    success: true,
                    data: creada,
                }
            }
        }
  }



  async findAll() {
    return this.servicio.receta.findMany({
      orderBy:{id: 'desc'},
      select: {
        id:true,
        nombre: true,
        tiempo: true,
        descripcion: true,
        fecha: true,
        foto:true,
        categoria: true
      }
    })
  }

  async findOne(id: number) {
      let dato =   await this.servicio.receta.findFirst({
            where: {id},
            select: {
              id:true,
              nombre: true,
              tiempo: true,
              descripcion: true,
              fecha: true,
              foto:true,
              categoria: true
            }
      })
      if(dato){
        return dato
      }else {
        throw new HttpException({
          status: HttpStatus.NOT_FOUND,
          statusText: 'No recetas found',

        }, HttpStatus.NOT_FOUND)
      }
  }

  async update(id: number, updateDto : UpdateRecetaDto) {
      let existeCat = await this.servicio.categoria.findFirst({
          where: {id: updateDto.categoria_id
          }});
      if (!existeCat) {
          throw new HttpException({
              status: HttpStatus.NOT_FOUND,
              error: 'no existe categoria '
          }, HttpStatus.NOT_FOUND);
      }else{
          let dato = await this.servicio.receta.findFirst({
              where: {id: id},
          })
          if(!dato){
              throw new HttpException({
                  estado: HttpStatus.BAD_REQUEST,
                  error: 'no existe la receta en el sistema '
              }, HttpStatus.BAD_REQUEST);
          }else{
              // @ts-ignore
              await this.servicio.receta.update({
                  where:{id},
                  data: {
                      nombre: updateDto.nombre,
                      slug:slugify(updateDto.nombre ? updateDto.nombre.toLowerCase() : dato.nombre.toLowerCase()),
                      tiempo: updateDto.tiempo,
                      descripcion: updateDto.descripcion,
                      categoria_id: updateDto.categoria_id,

                  }
              })
              return{
                  success: true,
                  mensaje: "modificado registro"
              }
          }

      }

  }


  async delete(id: number) {
      let dato = await this.servicio.receta.findFirst({
          where: {id: id},
      })
      if(!dato){
          throw new HttpException({
              estado: HttpStatus.BAD_REQUEST,
              error: 'no existe la receta en el sistema '
          }, HttpStatus.BAD_REQUEST);
      }else{
          fs.unlink(`./assets/uploads/recetas/${dato.foto}` , ()=>{
          })
          await this.servicio.receta.delete({
              where:{id: id},
          })
          return {
              success: true,
              mensaje: "eliminado registro"
          }
      }
  }


  //Metodos Helper
    async updateDtoFoto(id: any , foto: any) {
        let dato = await this.servicio.receta.findFirst({
            where: {id: id},
        })
        if(!dato) {
            fs.unlink(`./assets/uploads/recetas/${foto}` , ()=>{
            })
            throw new HttpException({
                estado: HttpStatus.BAD_REQUEST,
                error: 'no existe la receta en el sistema '
            }, HttpStatus.BAD_REQUEST);
        }else{
            fs.unlink(`./assets/uploads/recetas/${dato.foto}` , ()=>{
            })
            await this.servicio.receta.update({
                where:{id:parseInt(id)},
                data: {foto: foto},
            })
            return {
                success: true,
                mensaje: "modificado registro foto"
            }
        }




    }


}
