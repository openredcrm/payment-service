import { Injectable } from '@nestjs/common';
import { CreateSaleDetailPaymentComDto } from './dto/create-sale-detail-payment-com.dto';
import { UpdateSaleDetailPaymentComDto } from './dto/update-sale-detail-payment-com.dto';

@Injectable()
export class SaleDetailPaymentComService {
  create(createSaleDetailPaymentComDto: CreateSaleDetailPaymentComDto) {
    return 'This action adds a new saleDetailPaymentCom';
  }

  findAll() {
    return `This action returns all saleDetailPaymentCom`;
  }

  findOne(id: number) {
    return `This action returns a #${id} saleDetailPaymentCom`;
  }

  update(id: number, updateSaleDetailPaymentComDto: UpdateSaleDetailPaymentComDto) {
    return `This action updates a #${id} saleDetailPaymentCom`;
  }

  remove(id: number) {
    return `This action removes a #${id} saleDetailPaymentCom`;
  }
}
