// SESSIONS: each session teaches one kind of bug, it has one worked example and two practice tasks
// TASKS: the practice tasks. "session" says which session a task belongs to
//   broken:   the flawed query that is loaded into the editor
//   expected: the correct query, used behind the scenes to grade the answer
//   hints:    three clues that unlock one at a time (diagnostic feedback mode only)

const SESSIONS = [
    {
        number: 1,
        title: 'Session 1: Joins that drop rows',
        example: {
            question: 'List every product with the number of order lines it appears in, including products that were never ordered.',
            broken: "SELECT p.name, COUNT(oi.order_id) AS times_ordered\nFROM products p\nJOIN order_items oi ON oi.product_id = p.id\nGROUP BY p.name;",
            fixed: "SELECT p.name, COUNT(oi.order_id) AS times_ordered\nFROM products p\nLEFT JOIN order_items oi ON oi.product_id = p.id\nGROUP BY p.name;",
            why: 'An inner JOIN keeps only rows that have a match on both sides. Products that were never ordered have no match, so they disappear. A LEFT JOIN keeps every row from the left table and fills in NULL or 0 when there is no match.'
        }
    },
    {
        number: 2,
        title: 'Session 2: Mistakes with NULL',
        example: {
            question: 'List the customers who were not referred by customer 5, including customers who were not referred by anyone.',
            broken: "SELECT id, name\nFROM customers\nWHERE referred_by <> 5;",
            fixed: "SELECT id, name\nFROM customers\nWHERE referred_by <> 5 OR referred_by IS NULL;",
            why: 'Comparing a missing value (NULL) with anything gives "unknown", not true, so those rows are silently dropped. NULL has to be tested with IS NULL or IS NOT NULL.'
        }
    },
    {
        number: 3,
        title: 'Session 3: WHERE versus HAVING',
        example: {
            question: 'Show each customer\'s total spending, but only customers whose total spending is over 500.',
            broken: "SELECT customer_id, SUM(total) AS spent\nFROM orders\nWHERE total > 500\nGROUP BY customer_id;",
            fixed: "SELECT customer_id, SUM(total) AS spent\nFROM orders\nGROUP BY customer_id\nHAVING SUM(total) > 500;",
            why: 'WHERE filters individual rows before they are grouped, so this query only adds up the big orders. HAVING filters whole groups after the totals are calculated, which is what the question asks for.'
        }
    }
];

const TASKS = [
    {
        id: 'join-drops-rows',
        session: 1,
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
        id: 'join-never-ordered',
        session: 1,
        title: 'Task 2: Customers who never ordered',
        question: 'List the names of customers who have never placed an order.',
        broken: "SELECT c.name\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nWHERE o.id IS NULL;",
        expected: "SELECT c.name\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.id IS NULL;",
        hints: [
            'The query returns no rows at all. Can a row that survives an inner JOIN ever have a missing order?',
            'You want customers that have no matching order. Which join keeps customers with no match?',
            'Use a LEFT JOIN, then keep the rows where o.id IS NULL.'
        ]
    },
    {
        id: 'null-comparison',
        session: 2,
        title: 'Task 3: Customers who were not referred',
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
        id: 'null-not-in',
        session: 2,
        title: 'Task 4: Customers who referred nobody',
        question: 'List the id and name of customers who have not referred anyone. (Customers refer others through the referred_by column.)',
        broken: "SELECT id, name\nFROM customers\nWHERE id NOT IN (SELECT referred_by FROM customers);",
        expected: "SELECT id, name\nFROM customers\nWHERE id NOT IN (SELECT referred_by FROM customers WHERE referred_by IS NOT NULL);",
        hints: [
            'The query returns no rows. Look at the list inside the parentheses. Could it contain missing values?',
            'NOT IN gives "unknown" for every row if the list contains a NULL. How can you remove the NULLs from the list?',
            'Add WHERE referred_by IS NOT NULL inside the subquery.'
        ]
    },
    {
        id: 'where-vs-having',
        session: 3,
        title: 'Task 5: Big spenders (average)',
        question: 'Show each customer whose average order total is over 100, with that average.',
        broken: "SELECT customer_id, AVG(total) AS avg_total\nFROM orders\nWHERE total > 100\nGROUP BY customer_id;",
        expected: "SELECT customer_id, AVG(total) AS avg_total\nFROM orders\nGROUP BY customer_id\nHAVING AVG(total) > 100;",
        hints: [
            'Does WHERE filter individual orders or whole customers?',
            'You need to filter groups after they are averaged. Which clause does that?',
            'Remove the WHERE and use HAVING AVG(total) > 100.'
        ]
    },
    {
        id: 'having-total',
        session: 3,
        title: 'Task 6: Big spenders (total)',
        question: 'Show each customer whose total spending is over 300, with that total.',
        broken: "SELECT customer_id, SUM(total) AS spent\nFROM orders\nWHERE total > 300\nGROUP BY customer_id;",
        expected: "SELECT customer_id, SUM(total) AS spent\nFROM orders\nGROUP BY customer_id\nHAVING SUM(total) > 300;",
        hints: [
            'Compare your totals with each customer\'s real total spending. Do they match?',
            'WHERE filters single orders before they are added up. Which clause filters after the totals are calculated?',
            'Remove the WHERE and use HAVING SUM(total) > 300.'
        ]
    }
];
