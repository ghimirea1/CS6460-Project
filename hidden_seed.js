// hidden dataset: same tables as seed.js, but different people and numbers
// a query that only works for the practice data will fail on this one

const HIDDEN_SEED_SQL = `
CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT, region TEXT, referred_by INTEGER);
CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, total REAL);
CREATE TABLE products(id INTEGER PRIMARY KEY, name TEXT, price REAL);
CREATE TABLE order_items(order_id INTEGER, product_id INTEGER, qty INTEGER);

INSERT INTO products VALUES(1,'Stapler',12);
INSERT INTO products VALUES(2,'Chair',140);
INSERT INTO products VALUES(3,'Tablet',300);

INSERT INTO customers VALUES(1,'Alice','North',NULL);
INSERT INTO customers VALUES(2,'Ben','East',1);
INSERT INTO customers VALUES(3,'Chloe','West',NULL);
INSERT INTO customers VALUES(4,'Dev','South',2);
INSERT INTO customers VALUES(5,'Elena','East',NULL);
INSERT INTO customers VALUES(6,'Farid','North',NULL);

INSERT INTO orders VALUES(1,1,'2026-02-02',400);
INSERT INTO orders VALUES(2,1,'2026-03-09',90);
INSERT INTO orders VALUES(3,2,'2026-04-21',130);
INSERT INTO orders VALUES(4,3,'2026-05-14',60);
INSERT INTO orders VALUES(5,3,'2026-06-01',70);
INSERT INTO orders VALUES(6,4,'2026-07-19',210);
INSERT INTO orders VALUES(7,4,'2026-08-03',20);
INSERT INTO orders VALUES(8,4,'2026-08-30',15);
`;
