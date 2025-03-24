import { Module } from '@nestjs/common';
import { SaleDetailPaymentComService } from './sale-detail-payment-com.service';
import { SaleDetailPaymentComController } from './sale-detail-payment-com.controller';

@Module({
  controllers: [SaleDetailPaymentComController],
  providers: [SaleDetailPaymentComService],
})
export class SaleDetailPaymentComModule {}
