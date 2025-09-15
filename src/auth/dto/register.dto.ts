import {IsEmail, IsNotEmpty} from "class-validator";

export class RegisterDto {

    @IsNotEmpty({ message: 'Email required' })
    @IsEmail({}, {message: 'Email address required'})
    email: string;

    @IsNotEmpty({ message: 'Password required' })
    password: string;

    @IsNotEmpty({ message: 'name required' })
    nombre: string;

}
