import { PartialType } from '@nestjs/swagger';
import { CreateSalePaymentComDto } from './create-sale-payment-com.dto';

export class UpdateSalePaymentComDto extends PartialType(CreateSalePaymentComDto) {}
