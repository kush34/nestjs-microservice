import { Injectable } from '@nestjs/common';
import { db } from './db/db';
import { dispatchers } from './db/schema';
const RIDERS = ['Mike', 'Alex', 'Jones', 'Alice'];
@Injectable()
export class AppService {
  async dispatchOrder(data: {
    orderId: string;
    item: string;
    customerName: string;
  }) {
    const rider = RIDERS[Math.floor(Math.random() * RIDERS.length)];

    const [dispatch] = await db
      .insert(dispatchers)
      .values({
        orderId: data.orderId,
        customer_name: data.customerName,
        item: data.item,
        riderStatus: 'dispatch',
      })
      .returning();

    console.log(`Dispatch saved with ID : ${dispatch.id}`);
    console.log(
      `${rider} is on the way with your item: ${data.item} for customer ${data.customerName}`,
    );
  }
}
