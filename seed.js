// database schema and mock data
const SEED_SQL = `
CREATE TABLE customers(id INTEGER PRIMARY KEY, name TEXT, region TEXT, referred_by INTEGER);
CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, total REAL);
CREATE TABLE products(id INTEGER PRIMARY KEY, name TEXT, price REAL);
CREATE TABLE order_items(order_id INTEGER, product_id INTEGER, qty INTEGER);

INSERT INTO products VALUES(1,'Notebook',8);
INSERT INTO products VALUES(2,'Desk lamp',35);
INSERT INTO products VALUES(3,'Backpack',60);
INSERT INTO products VALUES(4,'Headphones',120);
INSERT INTO products VALUES(5,'Monitor',210);
INSERT INTO products VALUES(6,'Keyboard',75);
INSERT INTO products VALUES(7,'Mouse',25);
INSERT INTO products VALUES(8,'Webcam',90);

INSERT INTO customers VALUES(1,'Customer 1','South',NULL);
INSERT INTO customers VALUES(2,'Customer 2','West',NULL);
INSERT INTO customers VALUES(3,'Customer 3','West',16);
INSERT INTO customers VALUES(4,'Customer 4','East',39);
INSERT INTO customers VALUES(5,'Customer 5','North',NULL);

INSERT INTO orders VALUES(1,1,'2026-03-13',170);
INSERT INTO order_items VALUES(1,7,2);
INSERT INTO order_items VALUES(1,3,2);
INSERT INTO orders VALUES(2,1,'2026-09-17',590);
INSERT INTO order_items VALUES(2,5,2);
INSERT INTO orders VALUES(3,2,'2026-09-14',120);
INSERT INTO order_items VALUES(3,2,2);
INSERT INTO orders VALUES(4,3,'2026-10-05',150);
INSERT INTO order_items VALUES(4,3,1);
INSERT INTO order_items VALUES(4,8,1);
INSERT INTO orders VALUES(5,3,'2026-10-12',25);
INSERT INTO order_items VALUES(5,7,1);
INSERT INTO orders VALUES(6,4,'2026-10-15',300);
INSERT INTO order_items VALUES(6,5,1);
INSERT INTO order_items VALUES(6,8,1);
INSERT INTO orders VALUES(7,4,'2026-10-20',35);
INSERT INTO order_items VALUES(7,2,1);
`;