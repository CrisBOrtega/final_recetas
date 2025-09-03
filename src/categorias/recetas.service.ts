import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RecetasService {

  constructor(private servicio: PrismaService) {
  }


}
