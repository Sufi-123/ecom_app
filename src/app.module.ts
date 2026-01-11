import { Module } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { AdminModule } from '@adminjs/nestjs';
import AdminJS from 'adminjs';

const AdminJSMongoose = require('@adminjs/mongoose');

import { Enquiry, EnquirySchema } from './enquiry/enquiry.schema';
import { Order, OrderSchema } from './orders/orders.schema';
import { EnquiryModule } from './enquiry/enquiry.module';
import { OrdersModule } from './orders/orders.module';

AdminJS.registerAdapter(AdminJSMongoose);

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/ecommerce'),
    // These need to be here for the rest of your app
    MongooseModule.forFeature([
      { name: Enquiry.name, schema: EnquirySchema },
      { name: Order.name, schema: OrderSchema },
    ]),
    AdminModule.createAdminAsync({
      // IMPORTANT: We must import the MongooseModule here too 
      // so AdminModule can "resolve" the models
      imports: [
        MongooseModule.forFeature([
          { name: Enquiry.name, schema: EnquirySchema },
          { name: Order.name, schema: OrderSchema },
        ]),
      ],
      inject: [getModelToken(Enquiry.name), getModelToken(Order.name)],
      useFactory: (enquiryModel, orderModel) => ({
        adminJsOptions: {
          rootPath: '/admin',
          resources: [
            { resource: enquiryModel, options: { navigation: { name: 'Store' } } },
            { resource: orderModel, options: { navigation: { name: 'Store' } } },
          ],
        },
        auth: {
          authenticate: async (email, password) => {
            if (email === 'admin@test.com' && password === 'password123') {
              return { email };
            }
            return null;
          },
          cookieName: 'adminjs-session',
          cookiePassword: 'secure-password-must-be-32-characters-long',
        },
      }),
    }),
    EnquiryModule,
    OrdersModule,
  ],
})
export class AppModule {}