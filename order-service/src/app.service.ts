import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { CreateOrderDto } from './app.controller';
import { db } from './db/db';
import { orders } from './db/schema';

@Injectable()
export class AppService {
  constructor(
    @Inject('KITCHEN_SERVICE') private readonly kitchenClient: ClientProxy,
  ) {}
  async createOrder(dto: CreateOrderDto) {
    const [order] = await db
      .insert(orders)
      .values({
        customer_name: dto.customerName,
        item: dto.item,
        qunatity: dto.quantity,
        status: 'pending',
      })
      .returning();
    console.log(`Order saved to DB ${order.id}`);

    this.kitchenClient.emit('order_created', {
      orderId: order.id,
      customerName: order.customer_name,
      item: order.item,
      qunatity: order.qunatity,
    });

    console.log('Event Emmited to Kitchen Queue');

    return { success: true, orderId: order.id };
  }
}
