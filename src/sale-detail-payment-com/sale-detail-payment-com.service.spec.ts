import { Test, TestingModule } from '@nestjs/testing';
import { SaleDetailPaymentComService } from './sale-detail-payment-com.service';

describe('SaleDetailPaymentComService', () => {
  let service: SaleDetailPaymentComService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SaleDetailPaymentComService],
    }).compile();

    service = module.get<SaleDetailPaymentComService>(SaleDetailPaymentComService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
