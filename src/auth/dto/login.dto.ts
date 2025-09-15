import {IsEmail, IsNotEmpty} from "class-validator";

export class LoginDto {

    @IsNotEmpty({ message: 'Email required' })
    @IsEmail({}, {message: 'Email address required'})
    email: string;

    @IsNotEmpty({ message: 'Password required' })
    password: string;

}
