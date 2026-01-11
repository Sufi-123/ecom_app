import { Controller, Get, Post, Body } from '@nestjs/common';
import { EnquiryService } from './enquiry.service.js';

@Controller('enquiry') // <--- Must be exactly 'enquiry'
export class EnquiryController {
  constructor(private readonly enquiryService: EnquiryService) {}

  @Get() // This handles: GET http://localhost:3001/enquiry
  findAll() {
    return this.enquiryService.findAll();
  }
  @Post()
create(@Body() data: any) {
  return this.enquiryService.create(data);
}
}

