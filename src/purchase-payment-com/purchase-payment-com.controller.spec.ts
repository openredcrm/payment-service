import { Test, TestingModule } from '@nestjs/testing';
import { PurchasePaymentComController } from './purchase-payment-com.controller';
import { PurchasePaymentComService } from './purchase-payment-com.service';

describe('PurchasePaymentComController', () => {
  let controller: PurchasePaymentComController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PurchasePaymentComController],
      providers: [PurchasePaymentComService],
    }).compile();

    controller = module.get<PurchasePaymentComController>(PurchasePaymentComController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
