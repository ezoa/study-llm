import { Module } from '@nestjs/common';
import { OtpService } from './service/otp.service';
import { EmailService } from './service/email.service';
import { MailerModule } from './mailer/mailer.module';
import { PasswordService } from './service/password.service';

@Module({
  imports: [MailerModule],
  providers: [OtpService, EmailService, PasswordService],
  exports: [OtpService, EmailService, PasswordService],
})
export class CommonAppModule {}
