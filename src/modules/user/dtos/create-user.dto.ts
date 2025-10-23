import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsEnum, IsOptional, IsPhoneNumber, IsString, Length } from "class-validator";

export class CreateUserDto {
    @ApiProperty({
        type: String,
        required: false,
        example: 'Eshmat',
    })
    @IsOptional()
    @IsString()
    full_name: string;

    @ApiProperty({
        type: String,
        required: true,
        example: '+998933211232',
    })
    phone_number?: string;

}