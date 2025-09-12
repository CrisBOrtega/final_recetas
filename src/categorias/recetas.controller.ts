import {
    Body,
    Controller, Delete, FileTypeValidator,
    Get, HttpCode, HttpStatus, MaxFileSizeValidator,
    Param,
    ParseFilePipe, Patch,
    Post,
    Req,
    Res,
    UploadedFile,
    UseInterceptors
} from '@nestjs/common';
import { RecetasService } from './recetas.service';
import {CreateRecetaDto} from "./dto/create-receta.dto";
import {UpdateRecetaDto} from "./dto/update-receta.dto";
import type { Request } from 'express';
import {FileInterceptor} from "@nestjs/platform-express";
import { diskStorage } from 'multer'
import {extname } from 'path'
import {FileExtensionPipe} from "../custom-pipes/file-extension/file-extension.pipe";
import {UpdateCategoriaDto} from "./dto/update-categoria.dto";


@Controller('recetas')
export class RecetasController {

  constructor(private readonly recetasService: RecetasService) {
  }

      @Post()
      @UseInterceptors(FileInterceptor('file', {
                            storage: diskStorage({
                                destination: "./assets/uploads/recetas",
                                filename:(req, file , callback)=>{
                                    callback(null ,`${ Date.now()  }${extname(file.originalname)}` )
                                }
                            })
                        })
      )
      create(
          @UploadedFile(
              new ParseFilePipe({
                  validators:[
                      new MaxFileSizeValidator({maxSize: 1024 * 1024 * 4})
                  ]
              }),
              new FileExtensionPipe(['.png', '.jpg', '.jpeg', '.gif', '.svg']),
          )file: Express.Multer.File,
          @Body() createRecetaDto: CreateRecetaDto) {
        return this.recetasService.create(createRecetaDto , file.filename);
      }

      @Get()
      async findAll(@Req() req: Request) {
        const datos = await this.recetasService.findAll();

        return datos.map(dato => ({
            id: dato.id,
            nombre: dato.nombre,
            tiempo: dato.tiempo,
            fecha: dato.fecha.toLocaleDateString("es-CO"),
            foto:`${req.protocol}://${req.get('Host')}/uploads/recetas/${dato.foto}`,
            categoria : dato.categoria.nombre
        }))


      }

      @Get(':id')
      async findOne(@Param('id') id: string , @Req() req: Request) {

              const dato = await this.recetasService.findOne(+id)
              return {
                  id: dato.id,
                  nombre: dato.nombre,
                  tiempo: dato.tiempo,
                  fecha: dato.fecha.toLocaleDateString("es-CO"),
                  foto:`${req.protocol}://${req.get('Host')}/uploads/recetas/${dato.foto}`,
                  categoria : dato.categoria.nombre
              }



          }


      @Patch(':id')
      @HttpCode(HttpStatus.OK)
      update(@Param('id') id: string, @Body() updateDto: UpdateRecetaDto) {
            return this.recetasService.update(+id,updateDto );
        }

        @Delete(':id')
        @HttpCode(HttpStatus.OK)
        delete(@Param('id') id: string) {
            return this.recetasService.delete(+id);
        }



}












