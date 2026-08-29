import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BookingEntity, BookingSchema } from './model/booking.model';
import { PromoCodeEntity, PromoCodeSchema } from './model/promo-code.model';
import { PromoCodeUsageEntity, PromoCodeUsageSchema } from './model/promo-code-usage.model';
import { BookingRepository } from './repository/booking.repository';
import { PromoCodeRepository } from './repository/promo-code.repository';
import { BookingMapper } from './mapper/booking.mapper';
import { PromoCodeMapper } from './mapper/promo-code.mapper';
import { BookingService } from './service/booking.service';
import { PromoCodeService } from './service/promo-code.service';
import { BookingController } from './controller/booking.controller';
import { PromoCodeController } from './controller/promo-code.controller';
import { CustomPassportModule } from 'src/common/guards/passport.module';

// Import des modules nécessaires (avec forwardRef pour éviter les dépendances circulaires)
import { PublicationModule } from '../publication/publication.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: BookingEntity.name, schema: BookingSchema },
      { name: PromoCodeEntity.name, schema: PromoCodeSchema },
      { name: PromoCodeUsageEntity.name, schema: PromoCodeUsageSchema },
    ]),
    CustomPassportModule,
    // Utilisation de forwardRef pour éviter les dépendances circulaires
    PublicationModule,
  ],
  controllers: [
    BookingController,
    PromoCodeController,
  ],
  providers: [
    BookingService,
    PromoCodeService,
    BookingRepository,
    PromoCodeRepository,
    BookingMapper,
    PromoCodeMapper,
  ],
  exports: [
    BookingService,
    PromoCodeService,
  ],
})
export class BookingModule {}
