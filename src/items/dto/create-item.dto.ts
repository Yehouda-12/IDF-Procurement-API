import { IsString, IsNotEmpty,Min, IsPositive, IsBoolean } from 'class-validator';

export class CreateItemDto {
     @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  type: string;

  
  @Min( 0)
  quantity : number

  @IsPositive()
  pricePerUnit : number

@IsBoolean()
  hasImage: false

}
