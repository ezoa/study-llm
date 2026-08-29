import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Transform } from 'class-transformer';
import { Types } from 'mongoose';


export type UserStatDocument = UserStatEntity & Document;


@Schema({
    collection: "userStats",
    timestamps: true,
    toJSON: {
        transform: (_, ret) => {
            ret.id = ret._id.toString();
            delete ret._id;
            delete ret.__v;
            return ret;
        },
    },
})
export class UserStatEntity  {

    @Transform(({ value }) => value.toString())
    _id: Types.ObjectId;

    @Prop({ required: true })
    userid: string;
  
    @Prop({ required: false })
    nbproperty?: number;

    @Prop({ required: false })
    nbreservation?: number;

    @Prop({ required: false })
    nbreservationhosted?: number;
    
    @Prop({ required: false })
    nbvisite?: number;

    @Prop({ required: false })
    nbvisitehosted?: number;

    @Prop({ required: false })
    nbfavorite?: number;

    @Prop({ required: false })
    nbfavoriteowned?: number;


    @Prop({ required: false })
    nbcomment?: number;
  
    @Prop({ default: true })
    enable: boolean;

  }
  
  export const UserStatSchema = SchemaFactory.createForClass(UserStatEntity);