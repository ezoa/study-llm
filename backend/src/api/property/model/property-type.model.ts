import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Types } from "mongoose";



export type PropertyTypeDocument = PropertyTypeEntity & Document;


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
    collection: 'types_propriete'
  })
  export class PropertyTypeEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;

    @Prop({ required: true, trim: true })
    nom: string;

    @Prop({ required: false })
    description: string;

    @Prop({ default: true })
    enable: boolean;

    // Champs restreints (optionnel)
    @Prop({ type: [String], default: [] })
    restricted_fields: string[];

    // Champs requis (optionnel)  
    @Prop({ type: [String], default: [] })
    required_fields: string[];

    @Prop()
    createdAt: Date;
  
    @Prop()
    updatedAt: Date;
  }


  export const PropertyTypeSchema = SchemaFactory.createForClass(PropertyTypeEntity);
  