import { Module } from '@nestjs/common';
import { SalePaymentComService } from './sale-payment-com.service';
import { SalePaymentComController } from './sale-payment-com.controller';

@Module({
  controllers: [SalePaymentComController],
  providers: [SalePaymentComService],
})
export class SalePaymentComModule {}
