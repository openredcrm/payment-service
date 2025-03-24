import { Injectable } from '@nestjs/common';
import { CreatePurchasePaymentComDto } from './dto/create-purchase-payment-com.dto';
import { UpdatePurchasePaymentComDto } from './dto/update-purchase-payment-com.dto';

@Injectable()
export class PurchasePaymentComService {
  create(createPurchasePaymentComDto: CreatePurchasePaymentComDto) {
    return 'This action adds a new purchasePaymentCom';
  }

  findAll() {
    return `This action returns all purchasePaymentCom`;
  }

  findOne(id: number) {
    return `This action returns a #${id} purchasePaymentCom`;
  }

  update(id: number, updatePurchasePaymentComDto: UpdatePurchasePaymentComDto) {
    return `This action updates a #${id} purchasePaymentCom`;
  }

  remove(id: number) {
    return `This action removes a #${id} purchasePaymentCom`;
  }
}
