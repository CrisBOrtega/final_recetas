import {IsAlpha, IsDate, IsNotEmpty, IsOptional, IsString, MinLength} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateRecetaDto {

  @IsNotEmpty({message: "nombre debe estar presente"})
  nombre: string

  @IsNotEmpty({ message: "tiempo debe estar presente"})
  tiempo :  string

  @IsNotEmpty({ message: "tiempo debe estar presente"})
  @MinLength(10)
  descripcion:  string


  @IsNotEmpty({ message: "categoria id no debe estar vacio"})
  categoria_id : number

}
