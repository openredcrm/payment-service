import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SaleDetailPaymentComService } from './sale-detail-payment-com.service';
import { CreateSaleDetailPaymentComDto } from './dto/create-sale-detail-payment-com.dto';
import { UpdateSaleDetailPaymentComDto } from './dto/update-sale-detail-payment-com.dto';

@Controller('sale-detail-payment-com')
export class SaleDetailPaymentComController {
  constructor(private readonly saleDetailPaymentComService: SaleDetailPaymentComService) {}

  @Post()
  create(@Body() createSaleDetailPaymentComDto: CreateSaleDetailPaymentComDto) {
    return this.saleDetailPaymentComService.create(createSaleDetailPaymentComDto);
  }

  @Get()
  findAll() {
    return this.saleDetailPaymentComService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.saleDetailPaymentComService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSaleDetailPaymentComDto: UpdateSaleDetailPaymentComDto) {
    return this.saleDetailPaymentComService.update(+id, updateSaleDetailPaymentComDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.saleDetailPaymentComService.remove(+id);
  }
}
