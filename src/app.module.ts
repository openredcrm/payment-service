import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { typeOrmConfig } from './config/typeorm.config';
import { PassportModule } from '@nestjs/passport';
import { LoggingModule } from './common/logging/logging.module';
import { ActivityModule } from './activity/activity.module';
import { PaymentPlanComModule } from './payment_plan_com/payment_plan_com.module';
import { PurchasePaymentComModule } from './purchase_payment_com/purchase_payment_com.module';
import { SalePaymentComModule } from './sale_payment_com/sale_payment_com.module';
import { PlanPaymentComModule } from './plan-payment-com/plan-payment-com.module';
import { SalePaymentComModule } from './sale-payment-com/sale-payment-com.module';
import { PurchasePaymentComModule } from './purchase-payment-com/purchase-payment-com.module';
import { SaleDetailPaymentComModule } from './sale-detail-payment-com/sale-detail-payment-com.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule, LoggingModule],
      useFactory: (configService: ConfigService) =>
        typeOrmConfig(configService),
      inject: [ConfigService],
    }),
    ActivityModule,
    PaymentPlanComModule,
    PurchasePaymentComModule,
    SalePaymentComModule,
    PlanPaymentComModule,
    SaleDetailPaymentComModule,
  ],
})
export class AppModule {}
