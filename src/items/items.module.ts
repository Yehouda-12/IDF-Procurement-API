import { Module } from '@nestjs/common';
import { ItemsService } from './items.service';
import { ItemController } from './items.controller';

@Module({
  controllers: [ItemController],
  providers: [ItemsService],
})
export class ItemsModule {}
