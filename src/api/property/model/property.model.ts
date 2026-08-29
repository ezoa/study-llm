import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Document, Types } from 'mongoose';
import { PropertyType } from "../object/property-types.object";
import { ListingType } from "../object/listing-types.object";
import { PropertyStatus } from "../object/property-status.object";
import { FurnishingStatus } from "../object/furnishing-status.object";

export type PropertyDocument = PropertyEntity & Document;

@Schema({
    timestamps: true,
    toJSON: {
        transform: (_, ret) => {
            ret.id = ret._id.toString();
            delete ret._id;
            delete ret.__v;
            return ret;
        },
    },
    collection: 'properties'
  })
  export class PropertyEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;
  
    // Basic Information
    @Prop({ required: true, trim: true })
    title: string;
  
    @Prop({ required: true })
    description: string;
  
    @Prop({ required: true, enum: PropertyType })
    propertyType: PropertyType;
  
    @Prop({ required: true, enum: ListingType })
    listingType: ListingType;
  
    @Prop({ required: true, enum: PropertyStatus, default: PropertyStatus.AVAILABLE })
    status: PropertyStatus;
  
    // Location Information
    @Prop({ required: true })
    address: string;
  
    @Prop({ required: true })
    city: string;
  
    @Prop({ required: false })
    state?: string;
  
    @Prop({ required: false })
    zipCode?: string;
  
    @Prop({ required: true })
    country: string;
  
    @Prop({
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number],
        default: [0, 0]
      }
    })
    location: {
      type: string;
      coordinates: number[];
    };
  
    // Property Details
    @Prop({ required: false, min: 0 })
    price?: number;
  
    @Prop({ required: false, min: 0 })
    rentalPrice?: number;
  
    @Prop({ required: false, min: 0 })
    squareFootage?: number;
  
    @Prop({ required: true, min: 0 })
    bedrooms: number;
  
    @Prop({ required: true, min: 0 })
    bathrooms: number;
  
    @Prop({ default: 0, min: 0 })
    halfBaths: number;
  
    @Prop({ required: false, min: 0 })
    yearBuilt?: number;
  
    @Prop({ default: 1, min: 1 })
    floors: number;
  
    @Prop({ default: 0, min: 0 })
    parkingSpaces?: number;
  
    @Prop({ enum: FurnishingStatus, default: FurnishingStatus.UNFURNISHED })
    furnishingStatus: FurnishingStatus;
  
    // Features and Amenities
    @Prop({ type: [String], default: [] })
    amenities: string[];
  
    @Prop({ type: [String], default: [] })
    features: string[];
  
    // Media
    @Prop({ type: [String], default: [] })
    images: string[];
  
    @Prop({ type: [String], default: [] })
    videos: string[];
  
    @Prop()
    virtualTour?: string;
  
    // Financial Information
    @Prop({ default: 0 })
    maintenanceFee: number;
  
    @Prop({ default: 0 })
    propertyTax: number;
  
    @Prop({ default: 0 })
    insuranceCost: number;
  
    // Additional Information
    @Prop({ type: Boolean, default: false })
    isPetFriendly: boolean;
  
    @Prop({ type: Boolean, default: false })
    isSmokingAllowed: boolean;
  
    @Prop()
    availableFrom?: Date;
  
    @Prop({ min: 0, max: 5, default: 0 })
    rating: number;
  
    // References
    @Prop({ type: Types.ObjectId, ref: 'users', required: false })
    @Transform(({ value }) => value?.toString())
    agent: Types.ObjectId;
  
    @Prop({ type: Types.ObjectId, ref: 'users' })
    @Transform(({ value }) => value?.toString())
    owner: Types.ObjectId;
  
    // System Fields
    @Prop({ default: true })
    enable: boolean;
  
    @Prop({ default: false })
    isFeatured: boolean;
  
    
    @Prop()
    createdAt: Date;
  
    @Prop()
    updatedAt: Date;
  
  }
  
  export const PropertySchema = SchemaFactory.createForClass(PropertyEntity);
  