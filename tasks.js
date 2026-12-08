// broken: the flawed query pre-loaded into the text area so the user can see what's wrong.
// expected: the correct SQL solution used behind the scenes to grade the user's answer.
// hints: a ladder of helpful clues that unlock progressively as the user makes incorrect attempts.

const TASKS = [
    {
        id: 'join-drops-rows',
        example: {
            question: 'List every product with the number of order lines it appears in, including products that were never ordered.',
            broken: "SELECT p.name, COUNT(oi.order_id) AS times_ordered\nFROM products p\nJOIN order_items oi ON oi.product_id = p.id\nGROUP BY p.name;",
            fixed: "SELECT p.name, COUNT(oi.order_id) AS times_ordered\nFROM products p\nLEFT JOIN order_items oi ON oi.product_id = p.id\nGROUP BY p.name;",
            why: 'An inner JOIN keeps only rows that have a match on both sides. Products that were never ordered have no match, so they disappear. A LEFT JOIN keeps every row from the left table and fills in NULL or 0 when there is no match.'
        },
        title: 'Task 1: Orders per customer',
        question: 'List every customer with the number of orders they have placed, including customers who have never ordered.',
        broken: "SELECT c.name, COUNT(o.id) AS order_count\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nGROUP BY c.name;",
        expected: "SELECT c.name, COUNT(o.id) AS order_count\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.name;",
        hints: [
            'Count the rows in your result. Is every customer there?',
            'Which kind of join throws away rows that have no match in the other table?',
            'Use a LEFT JOIN so customers with no orders are kept.'
        ]
    },
    {
        id: 'null-comparison',
        example: {
            question: 'List the customers who were not referred by customer 5, including customers who were not referred by anyone.',
            broken: "SELECT id, name\nFROM customers\nWHERE referred_by <> 5;",
            fixed: "SELECT id, name\nFROM customers\nWHERE referred_by <> 5 OR referred_by IS NULL;",
            why: 'Comparing a missing value (NULL) with anything gives "unknown", not true, so those rows are silently dropped. NULL has to be tested with IS NULL or IS NOT NULL.'
        },
        title: 'Task 2: Customers who were not referred',
        question: 'List the id and name of customers who were not referred by another customer.',
        broken: "SELECT id, name\nFROM customers\nWHERE referred_by = NULL;",
        expected: "SELECT id, name\nFROM customers\nWHERE referred_by IS NULL;",
        hints: [
            'Look at how your WHERE clause treats missing values.',
            'Can a value be tested for equality using = with NULL?',
            'SQL uses a special predicate for missing values: IS NULL.'
        ]
    },
    {
        id: 'where-vs-having',
        example: {
            question: 'Show each customer\'s total spending, but only customers whose total spending is over 500.',
            broken: "SELECT customer_id, SUM(total) AS spent\nFROM orders\nWHERE total > 500\nGROUP BY customer_id;",
            fixed: "SELECT customer_id, SUM(total) AS spent\nFROM orders\nGROUP BY customer_id\nHAVING SUM(total) > 500;",
            why: 'WHERE filters individual rows before they are grouped, so this query only adds up the big orders. HAVING filters whole groups after the totals are calculated, which is what the question asks for.'
        },
        title: 'Task 3: Big spenders',
        question: 'Show each customer whose average order total is over 100, with that average.',
        broken: "SELECT customer_id, AVG(total) AS avg_total\nFROM orders\nWHERE total > 100\nGROUP BY customer_id;",
        expected: "SELECT customer_id, AVG(total) AS avg_total\nFROM orders\nGROUP BY customer_id\nHAVING AVG(total) > 100;",
        hints: [
            'Does WHERE filter individual orders or whole customers?',
            'You need to filter groups after they are averaged. Which clause does that?',
            'Remove the WHERE and use HAVING AVG(total) > 100.'
        ]
    }
];