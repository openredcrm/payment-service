import { Test, TestingModule } from '@nestjs/testing';
import { PlanPaymentComController } from './plan-payment-com.controller';
import { PlanPaymentComService } from './plan-payment-com.service';

describe('PlanPaymentComController', () => {
  let controller: PlanPaymentComController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PlanPaymentComController],
      providers: [PlanPaymentComService],
    }).compile();

    controller = module.get<PlanPaymentComController>(PlanPaymentComController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
