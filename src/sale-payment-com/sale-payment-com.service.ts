import { Injectable } from '@nestjs/common';
import { CreateSalePaymentComDto } from './dto/create-sale-payment-com.dto';
import { UpdateSalePaymentComDto } from './dto/update-sale-payment-com.dto';

@Injectable()
export class SalePaymentComService {
  create(createSalePaymentComDto: CreateSalePaymentComDto) {
    return 'This action adds a new salePaymentCom';
  }

  findAll() {
    return `This action returns all salePaymentCom`;
  }

  findOne(id: number) {
    return `This action returns a #${id} salePaymentCom`;
  }

  update(id: number, updateSalePaymentComDto: UpdateSalePaymentComDto) {
    return `This action updates a #${id} salePaymentCom`;
  }

  remove(id: number) {
    return `This action removes a #${id} salePaymentCom`;
  }
}
