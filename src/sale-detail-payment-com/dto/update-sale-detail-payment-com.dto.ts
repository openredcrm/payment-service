import { PartialType } from '@nestjs/swagger';
import { CreateSaleDetailPaymentComDto } from './create-sale-detail-payment-com.dto';

export class UpdateSaleDetailPaymentComDto extends PartialType(CreateSaleDetailPaymentComDto) {}
