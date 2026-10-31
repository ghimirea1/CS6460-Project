// broken: the flawed query pre-loaded into the text area so the user can see what's wrong.
// expected: the correct SQL solution used behind the scenes to grade the user's answer.
// hints: a ladder of helpful clues that unlock progressively as the user makes incorrect attempts.

const TASKS = [
    {
        id: 'join-drops-rows',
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