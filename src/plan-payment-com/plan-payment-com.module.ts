import { Module } from '@nestjs/common';
import { PlanPaymentComService } from './plan-payment-com.service';
import { PlanPaymentComController } from './plan-payment-com.controller';

@Module({
  controllers: [PlanPaymentComController],
  providers: [PlanPaymentComService],
})
export class PlanPaymentComModule {}
