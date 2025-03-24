import { Test, TestingModule } from '@nestjs/testing';
import { SalePaymentComService } from './sale-payment-com.service';

describe('SalePaymentComService', () => {
  let service: SalePaymentComService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SalePaymentComService],
    }).compile();

    service = module.get<SalePaymentComService>(SalePaymentComService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
