CREATE TABLE "tickets " (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"orderId" varchar NOT NULL,
	"customer_name" varchar(100) NOT NULL,
	"item" varchar(100) NOT NULL,
	"status" varchar(50) DEFAULT 'received' NOT NULL,
	"createdAt" timestamp DEFAULT now()
);
