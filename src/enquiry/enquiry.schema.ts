// backend/src/enquiry/enquiry.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'; // <--- THIS IS THE FIX
import { Document } from 'mongoose';

@Schema()
export class Enquiry extends Document{
  @Prop({ required: true })
  userName: string;

  @Prop({ required: true })
  email: string;

  @Prop()
  message: string;
}

export const EnquirySchema = SchemaFactory.createForClass(Enquiry);