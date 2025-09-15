import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import {PrismaModule} from "../prisma/prisma.module";
import {JwtModule} from "@nestjs/jwt";
import {MailerModule} from "@nestjs-modules/mailer";


@Module({
  imports: [PrismaModule ,
            MailerModule,
            JwtModule.register({
              secret: process.env.JWT_SECRET,
              signOptions: {
                  expiresIn: '24h',
              }})],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
