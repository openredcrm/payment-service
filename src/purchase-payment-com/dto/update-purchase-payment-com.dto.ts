import { PartialType } from '@nestjs/swagger';
import { CreatePurchasePaymentComDto } from './create-purchase-payment-com.dto';

export class UpdatePurchasePaymentComDto extends PartialType(CreatePurchasePaymentComDto) {}
