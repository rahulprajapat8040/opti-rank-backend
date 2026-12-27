import { AuthType, DeviceType } from '@/lib/constant/enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';

export class SendOTPDTO {
  @ApiProperty({
    example: 'joe@example.com',
    description: 'email id to send otp',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    example: AuthType.SIGNUP,
    description: 'Auth type LOGIN or SIGNUP',
  })
  @IsNotEmpty()
  @IsEnum(AuthType)
  authType: AuthType;
}

export class DeviceInfoDTO {
  @ApiProperty({ example: 'device-id', description: 'unique device id' })
  @IsNotEmpty()
  @IsString()
  deviceId: string;

  @ApiPropertyOptional({
    example: 'Device token',
    description: 'device token for send fcm notification',
  })
  @IsOptional()
  deviceToken: string;

  @ApiPropertyOptional({ example: 'hp', description: 'device name' })
  @IsOptional()
  deviceName: string;

  @ApiProperty({
    example: DeviceType.DESKTOP,
    description: 'Device type',
    enum: DeviceType,
  })
  @IsNotEmpty()
  @IsEnum(DeviceType)
  deviceType: DeviceType;

  @ApiPropertyOptional({ example: 'chrome', description: 'browser name' })
  @IsOptional()
  browserName: string;
}

export class SignupDTO extends DeviceInfoDTO {
  @ApiProperty({ example: 'John Doe', description: 'Name of the user' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    example: 'joe@example.com',
    description: 'email id to send otp',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({ example: '123456', description: 'otp for signup' })
  @IsNotEmpty()
  @Length(6)
  otp: string;

  @ApiProperty({ example: 'password@123' })
  @IsNotEmpty()
  @IsString()
  password: string;
}

export class LoginDTO extends DeviceInfoDTO {
  @ApiProperty({
    example: 'joe@example.com',
    description: 'email id to send otp',
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'password@123' })
  @IsNotEmpty()
  @IsString()
  password: string;
}
