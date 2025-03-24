import { Test, TestingModule } from '@nestjs/testing';
import { PlanPaymentComService } from './plan-payment-com.service';

describe('PlanPaymentComService', () => {
  let service: PlanPaymentComService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PlanPaymentComService],
    }).compile();

    service = module.get<PlanPaymentComService>(PlanPaymentComService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
