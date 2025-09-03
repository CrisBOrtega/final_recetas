import { Controller } from '@nestjs/common';
import { CategoriasService } from './categorias.service';
import { RecetasService } from './recetas.service';

@Controller('recetas')
export class RecetasController {

  constructor(private readonly recetasService: RecetasService) {}





}
