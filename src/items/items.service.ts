import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateItemDto } from './dto/create-item.dto';

import fs from 'fs';



import { readItems, writeItems } from './utils/utilsRead';

@Injectable()
export class ItemsService {
  private readonly itemFilePath = './src/items/data/itemsData.json';
  private readonly budjetFileTXTPath = './src/items/data/budjet.txt';
  findById(id) {
    const items = fs.existsSync(this.itemFilePath)
      ? JSON.parse(fs.readFileSync(this.itemFilePath, 'utf-8'))
      : [];
    return items.find((item) => item.name === id);}

  
  async writeToJson(data: CreateItemDto[]): Promise<void> {
    await writeItems(data, this.itemFilePath);
  }

  async readToJson(): Promise<CreateItemDto[]> {
    return await readItems();
  }
  async readToTxt() {
    return fs.promises.readFile(this.budjetFileTXTPath, 'utf-8');
  }
  async writeToTxt(data: string): Promise<void> {
    await fs.promises.writeFile(this.budjetFileTXTPath, data, 'utf-8');
  }

  async purchaseItem(CreateItemDto: CreateItemDto) {
    const items = await this.readToJson();
    

    const budjetTXT = await this.readToTxt();
    
    let currentBudget = parseInt(budjetTXT.split(':')[1].trim());
    currentBudget = Number(currentBudget);

    const totalCost = CreateItemDto.pricePerUnit * CreateItemDto.quantity;
    if (currentBudget < totalCost) {
      throw new Error('Insufficient budget for this purchase.');
    }
    currentBudget -= totalCost;
    console.log(currentBudget);

    const txt = `currentBudjet :${currentBudget}`;

    await this.writeToTxt(txt);
    let item = items.find(
      (i) => i.name === CreateItemDto.name && i.type === CreateItemDto.type,
    );
    if (item) {
      item.quantity += CreateItemDto.quantity;
    } else {
      CreateItemDto.hasImage = false;
      items.push(CreateItemDto);
    }
    await this.writeToJson(items);
    return {
      id: item ? item.name : CreateItemDto.name,
      newQuantity: item ? item.quantity : CreateItemDto.quantity,
      spent: totalCost,
    };
  }
  
  
  increaseQuantity(id: string, quantity: number): CreateItemDto {
    const item = this.findById(id);
    if (!item) {
      throw new NotFoundException('Item not found');
    }
    item.quantity += quantity;
    return item;
  }

  decreaseQuantity(id: string, quantity: number): CreateItemDto {
    const item = this.findById(id);
    if (!item) {
      throw new NotFoundException('Item not found');
    }

    if (item.quantity - quantity < 0) {
      throw new Error('Quantity cannot go below zero');
    }

    item.quantity -= quantity;
    return item;
  }

  updateHasImage(id: string, hasImage: boolean): CreateItemDto {
    const item = this.findById(id);
    if (!item) {
      throw new NotFoundException('Item not found');
    }
    item.hasImage = hasImage;
    return item;
  }


}
