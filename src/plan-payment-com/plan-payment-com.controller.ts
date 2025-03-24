import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PlanPaymentComService } from './plan-payment-com.service';
import { CreatePlanPaymentComDto } from './dto/create-plan-payment-com.dto';
import { UpdatePlanPaymentComDto } from './dto/update-plan-payment-com.dto';

@Controller('plan-payment-com')
export class PlanPaymentComController {
  constructor(private readonly planPaymentComService: PlanPaymentComService) {}

  @Post()
  create(@Body() createPlanPaymentComDto: CreatePlanPaymentComDto) {
    return this.planPaymentComService.create(createPlanPaymentComDto);
  }

  @Get()
  findAll() {
    return this.planPaymentComService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.planPaymentComService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePlanPaymentComDto: UpdatePlanPaymentComDto) {
    return this.planPaymentComService.update(+id, updatePlanPaymentComDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.planPaymentComService.remove(+id);
  }
}
