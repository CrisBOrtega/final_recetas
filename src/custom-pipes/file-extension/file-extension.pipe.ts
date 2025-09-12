import { ArgumentMetadata, Injectable, PipeTransform, BadRequestException, } from '@nestjs/common';
import {extname } from 'path'

@Injectable()
export class FileExtensionPipe implements PipeTransform {

  constructor(private allowedExtensions: string[]) {}

  transform(file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('No se subió ningún archivo');
    }

    // Obtener extensión del archivo original (.jpg, .png…)
    const extension = extname(file.originalname).toLowerCase();

    if (!this.allowedExtensions.includes(extension)) {
      throw new BadRequestException(
          `Extensión no permitida. Solo se permiten: ${this.allowedExtensions.join(', ')}`,
      );
    }

    return file;
  }
}
