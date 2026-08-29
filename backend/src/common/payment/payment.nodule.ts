import { HttpModule } from "@nestjs/axios";
import { PaymentWaveService } from "./service/wave.service";
import { ConfigModule } from "@nestjs/config";
import { Module } from "@nestjs/common";

@Module({
    imports: [
        HttpModule,
    ],
    providers: [
        PaymentWaveService
    ],
    exports: [PaymentWaveService],
  })
  export class PaymentModule { }