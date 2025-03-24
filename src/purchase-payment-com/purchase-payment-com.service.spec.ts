import { Test, TestingModule } from '@nestjs/testing';
import { PurchasePaymentComService } from './purchase-payment-com.service';

describe('PurchasePaymentComService', () => {
  let service: PurchasePaymentComService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PurchasePaymentComService],
    }).compile();

    service = module.get<PurchasePaymentComService>(PurchasePaymentComService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
