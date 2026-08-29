import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailerService {
  private transporter;

  constructor(private readonly configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: configService.get('EMAIL_SERVER'), // 'smtp.gmail.com', // or your SMTP server
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  async sendMail(to: string, subject: string, text: string, html?: string) {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to,
      subject,
      text,
      html,
    };

    try {
      const result = await this.transporter.sendMail(mailOptions);
      console.log('Email sent successfully:', result.messageId);
      return result;
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  }

  async sendWelcomeEmail(userEmail: string, userName: string) {
    const subject = 'Welcome to our platform!';
    const text = `Hello ${userName}, welcome to our platform!`;
    const html = `
      <h1>Welcome ${userName}!</h1>
      <p>Thank you for joining our platform.</p>
      <p>We're excited to have you on board!</p>
    `;

    return this.sendMail(userEmail, subject, text, html);
  }
}
