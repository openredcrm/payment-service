import { PartialType } from '@nestjs/swagger';
import { CreatePlanPaymentComDto } from './create-plan-payment-com.dto';

export class UpdatePlanPaymentComDto extends PartialType(CreatePlanPaymentComDto) {}
