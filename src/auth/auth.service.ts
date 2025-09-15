import {HttpException, HttpStatus, Injectable} from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import {PrismaService} from "../prisma/prisma.service";
import {RegisterDto} from "./dto/register.dto";
import * as bcrypt from 'bcrypt';
import {v4 as uuidv4} from 'uuid';
import {MailerService} from "@nestjs-modules/mailer";
import {JwtService} from "@nestjs/jwt";


@Injectable()
export class AuthService {

  constructor(private prismaService: PrismaService ,
              private readonly mailService: MailerService,
              private readonly jwtService: JwtService) {
  }

  async register(createAuthDto: RegisterDto, request:any) {
    let existe = await this.prismaService.usuario.findFirst({
      where: { correo: createAuthDto.email}
    })
    if (existe) {
      throw new HttpException('Email already exist', HttpStatus.BAD_REQUEST);
    }else{
      //token
      let token = uuidv4();
      let url_verificacion = `${request.protocol}://${request.get("Host")}/auth/verificacion/${token}`;


      let newUser = await this.prismaService.usuario.create({
        data:{
          nombre: createAuthDto.nombre,
          correo: createAuthDto.email,
          password: await bcrypt.hash(createAuthDto.password , 10),
          token:token
        }
      })
      //envio correo
      let email_prueba = "yo@entershaman.com"
      await this.mailService.sendMail({

        from: `Prueba nestjs "<${email_prueba}>"`,
        to: createAuthDto.email,
        subject: "Verificacion de cuenta",
        html: `Hola , ${createAuthDto.nombre} , te has registrado. haz click aqui para verificar: 
          <br/>
          <a href="${ url_verificacion }"> ${ url_verificacion}</a>
          <br />
          o copia y pega la siguiente url en tu navegador : ${ url_verificacion }
        `,
      })

      //fin envio corre

      return {
        status: HttpStatus.CREATED,
        data: {
          nombre: newUser.nombre,
          email: newUser.correo
        }
      }
    }
  }

  async verificarToken(token:any , response:any) {
    console.log(token);
    //buscar usuario con token:
    let existe = await this.prismaService.usuario.findFirst({
      where: {
        token: token,
        estado_id: 2
      }
    })
    console.log(existe);
    if (!existe) {
      throw new HttpException('Recurso token no disponible', HttpStatus.NOT_FOUND);
    }
    //si existe usuario, actualizar estado y limpiar token
    else{
      await this.prismaService.usuario.update({
        where:{ id : existe.id },
        data: {
          estado_id: 1,
          token: ''
        }
      })
      /*return {
        success: true,
        status: HttpStatus.OK,
        message: "activacion creada exitosamente"
      }*/
      return response.redirect("http://localhost:3000/login");
    }

  }


  //login
  async getLogin(correo: string, password: string)  {
    let existe = await this.prismaService.usuario.findFirst({
        where: {
          correo: correo,
          estado_id: 1

        }
  })
    if (!existe) {
      throw new HttpException('no existe usuario', HttpStatus.BAD_REQUEST);
    } else{
      let isMatch = await bcrypt.compare(password, existe.password)
      if(isMatch){
        //generar el jwt
        let payload = {
          username:existe.correo,
          sub: existe.id
        }
        return {
          id:existe.id,
          nombre: existe.nombre,
          token: this.jwtService.sign(payload)
        }
      }else{
        throw new HttpException('password no', HttpStatus.BAD_REQUEST);
      }
    }
  }
}
