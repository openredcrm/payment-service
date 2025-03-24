import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SalePaymentComService } from './sale-payment-com.service';
import { CreateSalePaymentComDto } from './dto/create-sale-payment-com.dto';
import { UpdateSalePaymentComDto } from './dto/update-sale-payment-com.dto';

@Controller('sale-payment-com')
export class SalePaymentComController {
  constructor(private readonly salePaymentComService: SalePaymentComService) {}

  @Post()
  create(@Body() createSalePaymentComDto: CreateSalePaymentComDto) {
    return this.salePaymentComService.create(createSalePaymentComDto);
  }

  @Get()
  findAll() {
    return this.salePaymentComService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.salePaymentComService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSalePaymentComDto: UpdateSalePaymentComDto) {
    return this.salePaymentComService.update(+id, updateSalePaymentComDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.salePaymentComService.remove(+id);
  }
}
