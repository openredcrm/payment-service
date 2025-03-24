import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PurchasePaymentComService } from './purchase-payment-com.service';
import { CreatePurchasePaymentComDto } from './dto/create-purchase-payment-com.dto';
import { UpdatePurchasePaymentComDto } from './dto/update-purchase-payment-com.dto';

@Controller('purchase-payment-com')
export class PurchasePaymentComController {
  constructor(private readonly purchasePaymentComService: PurchasePaymentComService) {}

  @Post()
  create(@Body() createPurchasePaymentComDto: CreatePurchasePaymentComDto) {
    return this.purchasePaymentComService.create(createPurchasePaymentComDto);
  }

  @Get()
  findAll() {
    return this.purchasePaymentComService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.purchasePaymentComService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePurchasePaymentComDto: UpdatePurchasePaymentComDto) {
    return this.purchasePaymentComService.update(+id, updatePurchasePaymentComDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.purchasePaymentComService.remove(+id);
  }
}
