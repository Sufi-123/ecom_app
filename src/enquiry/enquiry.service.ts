import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Enquiry } from './enquiry.schema.js';

@Injectable()
export class EnquiryService {
  constructor(@InjectModel(Enquiry.name) private enquiryModel: Model<Enquiry>) {}

  // 1. Add the Create function (for saving enquiries)
  async create(enquiryData: any): Promise<Enquiry> {
    const newEnquiry = new this.enquiryModel(enquiryData);
    return newEnquiry.save();
  }

  // 2. ADD THIS: The findAll function (for the Admin page)
  async findAll(): Promise<Enquiry[]> {
    return this.enquiryModel.find().exec();
  }
}