import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { PromoCodeDocument, PromoCodeEntity, PromoCodeStatus } from '../model/promo-code.model';
import { PromoCodeUsageDocument, PromoCodeUsageEntity } from '../model/promo-code-usage.model';
import { CreatePromoCodeDto } from '../dto/request/create-promo-code.dto';
import { UpdatePromoCodeDto } from '../dto/request/update-promo-code.dto';

@Injectable()
export class PromoCodeRepository {
  constructor(
    @InjectModel(PromoCodeEntity.name) private readonly promoCodeModel: Model<PromoCodeDocument>,
    @InjectModel(PromoCodeUsageEntity.name) private readonly promoCodeUsageModel: Model<PromoCodeUsageDocument>,
  ) {}

  async create(createPromoCodeDto: CreatePromoCodeDto, createdBy: string): Promise<PromoCodeDocument> {
    const promoCode = new this.promoCodeModel({
      ...createPromoCodeDto,
      code: createPromoCodeDto.code.toUpperCase(),
      createdBy,
      activatedAt: new Date(),
    });
    return await promoCode.save();
  }

  async findById(id: string): Promise<PromoCodeDocument | null> {
    return await this.promoCodeModel.findById(id);
  }

  async findByCode(code: string): Promise<PromoCodeDocument | null> {
    return await this.promoCodeModel.findOne({ code: code.toUpperCase() });
  }

  async findActiveByCode(code: string): Promise<PromoCodeDocument | null> {
    const now = new Date();
    return await this.promoCodeModel.findOne({
      code: code.toUpperCase(),
      status: PromoCodeStatus.ACTIVE,
      validFrom: { $lte: now },
      validUntil: { $gte: now },
    });
  }

  async findAll(page: number = 1, limit: number = 10): Promise<PromoCodeDocument[]> {
    const skip = (page - 1) * limit;
    return await this.promoCodeModel
      .find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  }

  async findActive(page: number = 1, limit: number = 10): Promise<PromoCodeDocument[]> {
    const skip = (page - 1) * limit;
    const now = new Date();
    return await this.promoCodeModel
      .find({
        status: PromoCodeStatus.ACTIVE,
        validFrom: { $lte: now },
        validUntil: { $gte: now },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  }

  async update(id: string, updatePromoCodeDto: UpdatePromoCodeDto): Promise<PromoCodeDocument | null> {
    const updateData: any = { ...updatePromoCodeDto };

    // Mettre à jour les timestamps selon le statut
    if (updatePromoCodeDto.status === PromoCodeStatus.ACTIVE) {
      updateData.activatedAt = new Date();
    } else if (updatePromoCodeDto.status === PromoCodeStatus.INACTIVE) {
      updateData.deactivatedAt = new Date();
    }

    return await this.promoCodeModel.findByIdAndUpdate(id, updateData, { new: true });
  }

  async delete(id: string): Promise<void> {
    await this.promoCodeModel.findByIdAndDelete(id);
  }

  async incrementUsage(id: string): Promise<void> {
    await this.promoCodeModel.findByIdAndUpdate(id, { $inc: { currentUses: 1 } });
  }

  async checkVisitorUsage(promoCodeId: string, visitorId: string): Promise<boolean> {
    const usage = await this.promoCodeUsageModel.findOne({
      promoCode: new Types.ObjectId(promoCodeId),
      visitor: new Types.ObjectId(visitorId),
    });
    return !!usage;
  }

  async createUsage(usageData: {
    promoCodeId: string;
    bookingId: string;
    visitorId: string;
    originalAmount: number;
    discountAmount: number;
    finalAmount: number;
    promoCodeName: string;
    promoCodeType: string;
    promoCodeValue: number;
    visitorName: string;
    visitorEmail: string;
  }): Promise<PromoCodeUsageDocument> {
    const usage = new this.promoCodeUsageModel({
      promoCode: new Types.ObjectId(usageData.promoCodeId),
      booking: new Types.ObjectId(usageData.bookingId),
      visitor: new Types.ObjectId(usageData.visitorId),
      originalAmount: usageData.originalAmount,
      discountAmount: usageData.discountAmount,
      finalAmount: usageData.finalAmount,
      promoCodeName: usageData.promoCodeName,
      promoCodeType: usageData.promoCodeType,
      promoCodeValue: usageData.promoCodeValue,
      visitorName: usageData.visitorName,
      visitorEmail: usageData.visitorEmail,
      usedAt: new Date(),
    });
    return await usage.save();
  }

  async getUsageByVisitor(visitorId: string, page: number = 1, limit: number = 10): Promise<PromoCodeUsageDocument[]> {
    const skip = (page - 1) * limit;
    return await this.promoCodeUsageModel
      .find({ visitor: new Types.ObjectId(visitorId) })
      .populate('promoCode')
      .populate('booking')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  }

  async getUsageByPromoCode(promoCodeId: string, page: number = 1, limit: number = 10): Promise<PromoCodeUsageDocument[]> {
    const skip = (page - 1) * limit;
    return await this.promoCodeUsageModel
      .find({ promoCode: new Types.ObjectId(promoCodeId) })
      .populate('visitor')
      .populate('booking')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  }

  async getStats(): Promise<any> {
    const stats = await this.promoCodeModel.aggregate([
      {
        $group: {
          _id: null,
          totalPromoCodes: { $sum: 1 },
          activePromoCodes: {
            $sum: { $cond: [{ $eq: ['$status', PromoCodeStatus.ACTIVE] }, 1, 0] }
          },
          inactivePromoCodes: {
            $sum: { $cond: [{ $eq: ['$status', PromoCodeStatus.INACTIVE] }, 1, 0] }
          },
          expiredPromoCodes: {
            $sum: { $cond: [{ $eq: ['$status', PromoCodeStatus.EXPIRED] }, 1, 0] }
          },
          totalUses: { $sum: '$currentUses' }
        }
      }
    ]);

    return stats[0] || {
      totalPromoCodes: 0,
      activePromoCodes: 0,
      inactivePromoCodes: 0,
      expiredPromoCodes: 0,
      totalUses: 0
    };
  }

  async getPromoCodeStats(promoCodeId: string): Promise<any> {
    const [promoCode, usageCount, totalDiscount] = await Promise.all([
      this.promoCodeModel.findById(promoCodeId),
      this.promoCodeUsageModel.countDocuments({ promoCode: new Types.ObjectId(promoCodeId) }),
      this.promoCodeUsageModel.aggregate([
        { $match: { promoCode: new Types.ObjectId(promoCodeId) } },
        { $group: { _id: null, totalDiscount: { $sum: '$discountAmount' } } }
      ])
    ]);

    return {
      promoCode,
      usageCount,
      totalDiscount: totalDiscount[0]?.totalDiscount || 0,
      remainingUses: promoCode ? promoCode.maxUses - promoCode.currentUses : 0
    };
  }

  async checkFirstTimeVisitor(visitorId: string): Promise<boolean> {
    const usageCount = await this.promoCodeUsageModel.countDocuments({
      visitor: new Types.ObjectId(visitorId)
    });
    return usageCount === 0;
  }

  async cleanupExpiredCodes(): Promise<number> {
    const now = new Date();
    const result = await this.promoCodeModel.updateMany(
      {
        validUntil: { $lt: now },
        status: { $ne: PromoCodeStatus.EXPIRED }
      },
      { status: PromoCodeStatus.EXPIRED }
    );
    return result.modifiedCount;
  }
}
