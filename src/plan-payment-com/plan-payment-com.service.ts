import { Injectable } from '@nestjs/common';
import { CreatePlanPaymentComDto } from './dto/create-plan-payment-com.dto';
import { UpdatePlanPaymentComDto } from './dto/update-plan-payment-com.dto';

@Injectable()
export class PlanPaymentComService {
  create(createPlanPaymentComDto: CreatePlanPaymentComDto) {
    return 'This action adds a new planPaymentCom';
  }

  findAll() {
    return `This action returns all planPaymentCom`;
  }

  findOne(id: number) {
    return `This action returns a #${id} planPaymentCom`;
  }

  update(id: number, updatePlanPaymentComDto: UpdatePlanPaymentComDto) {
    return `This action updates a #${id} planPaymentCom`;
  }

  remove(id: number) {
    return `This action removes a #${id} planPaymentCom`;
  }
}
