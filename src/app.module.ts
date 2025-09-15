import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { CategoriasModule } from './categorias/categorias.module';
import { AuthModule } from './auth/auth.module';
import {MailerModule} from "@nestjs-modules/mailer";
import * as process from "node:process";
import {JwtModule} from "@nestjs/jwt";
import {JwtStrategy} from "./jwt/jwt.strategy";

@Module({
  imports: [PrismaModule,
            CategoriasModule,
            AuthModule,
            MailerModule.forRoot({
              transport:{
              host:process.env.SMTP_SERVER,
                secure:false,
                auth:{
                  user:process.env.SMTP_USER,
                  pass:process.env.SMTP_PASSWORD,
                }
              }
            }),
            JwtModule.register({
                secret: process.env.JWT_SECRET,
                signOptions: {
                    expiresIn: '24h'
                }
            })
  ],
  controllers: [AppController],
  providers: [AppService, JwtStrategy],
})
export class AppModule {}
