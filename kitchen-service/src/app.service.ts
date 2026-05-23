import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { tickets } from './db/schema';
import { db } from './db/db';

@Injectable()
export class AppService {
  constructor(
    @Inject('RIDER_SERVICE') private readonly riderClient: ClientProxy,
  ) {}
  async processOrder(data: {
    orderId: string;
    customerName: string;
    item: string;
    quantity: number;
  }) {
    const [ticket] = await db
      .insert(tickets)
      .values({
        orderId: data.orderId,
        customer_name: data.customerName,
        item: data.item,
        status: 'received',
      })
      .returning();

    console.log(`Ticket Sent to kitchen DB ${ticket.id}`);

    this.riderClient.emit('order_ready', {
      orderId: data.orderId,
      customerName: data.customerName,
      item: data.item,
    });

    console.log('Event Emitted to the rider_queue (order ready for pickup)');
  }
}
