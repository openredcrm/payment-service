import { Test, TestingModule } from '@nestjs/testing';
import { SalePaymentComController } from './sale-payment-com.controller';
import { SalePaymentComService } from './sale-payment-com.service';

describe('SalePaymentComController', () => {
  let controller: SalePaymentComController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SalePaymentComController],
      providers: [SalePaymentComService],
    }).compile();

    controller = module.get<SalePaymentComController>(SalePaymentComController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
