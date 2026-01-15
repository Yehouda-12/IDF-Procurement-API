import { Controller, Get, Post, Body, Patch, Param, Delete,UploadedFile,
  UseInterceptors,
  BadRequestException } from '@nestjs/common';
import { ItemsService } from './items.service';
import { CreateItemDto } from './dto/create-item.dto';

import { FileInterceptor } from '@nestjs/platform-express';





@Controller()
export class ItemController {
  constructor(private readonly itemService: ItemsService) {}
   @Post('image/check/:itemId')
  @UseInterceptors(
    FileInterceptor('image', {
      limits: {
        fileSize: 250 * 1024 * 1024, 
      },
      fileFilter: (req, file, cb) => {
        if (file.mimetype !== 'image/png') {
          return cb(
            new BadRequestException('Only PNG'),
            false,
          );
        }
        cb(null, true);
      },
    }),
  )
  checkImage(
    @Param('itemId') itemId: string,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const item = this.itemService.findById(itemId);
    if (!item) {
      throw new BadRequestException('Item not is exist');
    }

    if (!file) {
      return {
        itemId,
        isValid: false,
        reason: 'Invalid file',
      };
    }

    this.itemService.updateHasImage(itemId, true);

    return {
      itemId,
      isValid: true,
      reason: null,
    };
  }
  @Post('transactions/purchase')
  purchaseItem(@Body() createItemDto: CreateItemDto) {
    return this.itemService.purchaseItem(createItemDto);
    
}

 
}