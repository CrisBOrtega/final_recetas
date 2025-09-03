import { IsAlpha, IsDate, IsNotEmpty, IsString, MinLength } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCategoriaDto {

  @IsNotEmpty({message: "nombre debe estar presente"})
  nombre: string


  @IsNotEmpty({ message: "tiempo debe estar presente"})
  tiempo :  String

  @IsNotEmpty({ message: "tiempo debe estar presente"})
  @MinLength(10)
  descripcion:  String

  @Type(() => Date)
  @IsDate({ message: 'La fecha debe estar en formato YYYY-MM-DD' })
  @IsNotEmpty({ message: "fecha debe estar presete"})
  fecha  :      Date


  @IsNotEmpty()
  foto  :       String

  @IsNotEmpty({ message: "categoria id no debe estar vacio"})
  categoria_id : number

}
