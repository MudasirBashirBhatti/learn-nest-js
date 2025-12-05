import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
  @MaxLength(50, {
    message: 'fullName is too long. Maximum length is 50 characters',
  })
  @MinLength(3, {
    message: 'fullName is too short. Minimum length is 3 characters',
  })
  @IsString({ message: 'fullName is requred' })
  fullName?: string;

  @IsEmail({}, { message: 'Invalid email address' })
  email: string;

  @MinLength(6, {
    message: 'Password is too short. Minimum length is 6 characters',
  })
  @MaxLength(20, {
    message: 'Password is too long. Maximum length is 20 characters',
  })
  @IsString({ message: 'Password is required' })
  password: string;
}
