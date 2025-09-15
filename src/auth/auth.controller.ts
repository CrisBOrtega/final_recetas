import {Controller, Get, Post, Body, Patch, Param, Delete,
  HttpCode, HttpStatus, Req, Res} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import express from 'express';
import {RegisterDto} from "./dto/register.dto";

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {
  }

  @Post("registo"
  )
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createAuthDto: RegisterDto,
         @Req() request: express.Request
         ) {
    return this.authService.register(createAuthDto , request);
  }


  //la verificacion del token
  @Get("verificacion/:token")
  @HttpCode(HttpStatus.OK)
  verificacion(@Res() response: express.Response,
               @Param() params) {
    return this.authService.verificarToken(params.token , response)
  }

  @Post("login"
  )
  @HttpCode(HttpStatus.OK)
  login(@Body() loginDto: LoginDto,
         @Req() request: express.Request
  ) {
    return this.authService.getLogin(loginDto.email, loginDto.password);
  }






}
