import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Transform } from "class-transformer";
import { Types } from "mongoose";
import { PropertyEntity } from "./property.model";
import { UserDto } from "src/api/user/dto/response/user.dto";

export type PropertyCommentDocument = PropertyCommentEntity & Document;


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
    collection: 'properties_comment'
  })
  export class PropertyCommentEntity {
    @Transform(({ obj }) => obj._id.toString())
    _id: Types.ObjectId;

    @Prop({ required: true, trim: true })
    message: string;

    @Prop({ type: Types.ObjectId, ref: 'PropertyEntity', required: true })
    property: PropertyEntity;

    @Prop({ type: UserDto, required : true })
    userInfo: UserDto;


    @Prop({ default: true })
    enable: boolean;

    @Prop()
    createdAt: Date;
  
    @Prop()
    updatedAt: Date;
  }


  export const PropertyCommentSchema = SchemaFactory.createForClass(PropertyCommentEntity);
  