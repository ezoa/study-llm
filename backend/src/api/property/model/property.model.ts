import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Document, Types } from 'mongoose';
import { PropertyStatus } from "../object/property-status.object";
import { FurnishingStatus } from "../object/furnishing-status.object";
import { PropertyAmnetyDto } from "../dto/response/property-amnety.dto";
import { LocationObject } from "../object/location.object";
import { PropertyTypeEntity } from "./property-type.model";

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

    @Prop({ type: Types.ObjectId, ref: 'PropertyTypeEntity', required: true })
    propertyType: PropertyTypeEntity;
  
  
    @Prop({ required : false })
    forrent: boolean;

    @Prop({ required: false})
    rentalMode?: string;


    @Prop({ required : false })
    residency: boolean;
  
    @Prop({ required: true, enum: PropertyStatus, default: PropertyStatus.AVAILABLE })
    status: PropertyStatus;
  
    // Location Information
    @Prop({ type: Object, required: true })
    address: any;
  
    @Prop({ required: false })
    addressDetail?: string;


    @Prop({ required: false })
    coordinates?: LocationObject;
  

  
    @Prop({ required: false })
    zipCode?: string;
  

    // Property Details
    @Prop({ required: false, min: 0 })
    price?: number;
  
    @Prop({ required: false, min: 0 })
    rentalPrice?: number;
  
    @Prop({ required: false, min: 0 })
    squareFootage?: number;
  
    @Prop({ required: false, min: 0 })
    bedrooms: number;
  
    @Prop({ required: false, min: 0 })
    bathrooms: number;
  
    @Prop({ default: 0, min: 0 })
    halfBaths: number;
  
    @Prop({ required: false})
    yearBuilt?: string;
  
    @Prop({ default: 1, min: 0 })
    floors: number;
  
    @Prop({ default: 0, min: 0 })
    parkingSpaces?: number;
  
    @Prop({ enum: FurnishingStatus, default: FurnishingStatus.UNFURNISHED })
    furnishingStatus: FurnishingStatus;
  
    // Features and Amenities
    
    @Prop({ type: [String], default: [] })
    features: string[];
  
    // Media
    @Prop({ type: [String], default: [] })
    images: string[];

    @Prop({ type: [String], default: [] })
    thumbnails: string[];
  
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


    @Prop({ min: 0, default: 0 })
    vues: number;
  
    // References
    @Prop({ required: false })
    agencyCode: string;
  
    @Prop({ required : false })
    ownerId: string;
  
    @Prop({ type: Types.Array,  required : false })
    amneties : PropertyAmnetyDto[]
    // System Fields
    @Prop({ default: true })
    enable: boolean;
  
    @Prop({ default: false })
    isFeatured: boolean;


    @Prop({ default: true })
    isDisplayed: boolean;
  
    
    @Prop()
    createdAt: Date;
  
    @Prop()
    updatedAt: Date;
  
  }
  
  export const PropertySchema = SchemaFactory.createForClass(PropertyEntity);
  