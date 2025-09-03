import { IsAlpha, IsNotEmpty, IsString } from 'class-validator';

export class CreateCategoriaDto {

  @IsNotEmpty({message: "nombre debe estar presente"})
  nombre: string



}
