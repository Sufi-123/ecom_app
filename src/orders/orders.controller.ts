import { Controller, Get, Post, Body } from '@nestjs/common'; // Added Post and Body
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // 1. This is for the Admin to see all orders
  @Get() 
  findAll() {
    return this.ordersService.findAll();
  }

  // 2. ADD THIS: This is for the User to send a new order
  @Post() 
  create(@Body() orderData: any) {
    return this.ordersService.create(orderData);
  }
}