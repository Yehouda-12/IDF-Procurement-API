import {Min } from 'class-validator';

export class CreateItemDto {
  
  
  @Min( 0)
  currentBudget: number 

  

}
