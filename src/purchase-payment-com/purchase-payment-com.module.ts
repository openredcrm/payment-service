import { Module } from '@nestjs/common';
import { PurchasePaymentComService } from './purchase-payment-com.service';
import { PurchasePaymentComController } from './purchase-payment-com.controller';

@Module({
  controllers: [PurchasePaymentComController],
  providers: [PurchasePaymentComService],
})
export class PurchasePaymentComModule {}
