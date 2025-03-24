import { Test, TestingModule } from '@nestjs/testing';
import { SaleDetailPaymentComController } from './sale-detail-payment-com.controller';
import { SaleDetailPaymentComService } from './sale-detail-payment-com.service';

describe('SaleDetailPaymentComController', () => {
  let controller: SaleDetailPaymentComController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SaleDetailPaymentComController],
      providers: [SaleDetailPaymentComService],
    }).compile();

    controller = module.get<SaleDetailPaymentComController>(SaleDetailPaymentComController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
