import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EnquiryService } from './enquiry.service.js';
import { EnquiryController } from './enquiry.controller.js';
import { Enquiry, EnquirySchema } from './enquiry.schema.js'; // Path to your schema

@Module({
  imports: [
    // This line is what makes "EnquiryModel" available to your service!
    MongooseModule.forFeature([{ name: Enquiry.name, schema: EnquirySchema }])
  ],
  controllers: [EnquiryController],
  providers: [EnquiryService],
})
export class EnquiryModule {}