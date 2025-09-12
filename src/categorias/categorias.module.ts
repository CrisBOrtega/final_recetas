import { Module } from '@nestjs/common';
import { CategoriasService } from './categorias.service';
import { CategoriasController } from './categorias.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { RecetasService } from './recetas.service';
import { RecetasController } from './recetas.controller';
import { RecetasHelperController } from './recetas-helper.controller';

@Module({
  imports: [PrismaModule],
  controllers: [CategoriasController, RecetasController, RecetasHelperController],
  providers: [CategoriasService, RecetasService],
})
export class CategoriasModule {}
