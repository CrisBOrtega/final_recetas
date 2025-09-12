import {
    Controller,
    HttpCode,
    HttpStatus,
    MaxFileSizeValidator,
    Param,
    ParseFilePipe,
    Post,
    UploadedFile,
    UseInterceptors
} from '@nestjs/common';
import {FileInterceptor} from "@nestjs/platform-express";
import {diskStorage} from "multer";
import {extname} from "path";
import {FileExtensionPipe} from "../custom-pipes/file-extension/file-extension.pipe";
import {RecetasService} from "./recetas.service";

@Controller('recetas-helper')
export class RecetasHelperController {

    constructor(private servicio: RecetasService) {
    }

    @Post(':id')
    @HttpCode(HttpStatus.OK)
    @UseInterceptors(FileInterceptor('file', {
            storage: diskStorage({
                destination: "./assets/uploads/recetas",
                filename:(req, file , callback)=>{
                    callback(null ,`${ Date.now()  }${extname(file.originalname)}` )
                }
            })
        })
    )
    update(@Param() params,
           @UploadedFile(
               new ParseFilePipe({
                   validators:[
                       new MaxFileSizeValidator({maxSize: 1024 * 1024 * 4})
                   ]
               }),
               new FileExtensionPipe(['.png', '.jpg', '.jpeg', '.gif', '.svg']),
           )file: Express.Multer.File,){

        return this.servicio.updateDtoFoto(params.id, file.filename);

    }

}
