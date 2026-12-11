// Form A is the pre-test and Form B is the post-test. They are matched pairs
// item 1 is a join bug, item 2 is a NULL bug, item 3 is a WHERE-versus-HAVING bug
// each item has two parts: repair the broken query, then say which kind of bug it was

const BUG_OPTIONS = [
    'A join is removing rows that have no match',
    'A NULL is being compared with = or !=',
    'WHERE is filtering rows when HAVING is needed',
    'The query is missing DISTINCT'
];

const FORMS = {
    A: {
        title: 'Form A (pre-test)',
        items: [
            {
                id: 'A1',
                question: 'List every customer with the date of their most recent order. Customers with no orders should still appear (with an empty date).',
                broken: "SELECT c.name, MAX(o.order_date) AS last_order\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nGROUP BY c.name;",
                expected: "SELECT c.name, MAX(o.order_date) AS last_order\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.name;",
                correct_option: 0
            },
            {
                id: 'A2',
                question: 'List the id and name of customers who were referred by another customer.',
                broken: "SELECT id, name\nFROM customers\nWHERE referred_by != NULL;",
                expected: "SELECT id, name\nFROM customers\nWHERE referred_by IS NOT NULL;",
                correct_option: 1
            },
            {
                id: 'A3',
                question: 'Show each customer whose average order total is under 100, with that average.',
                broken: "SELECT customer_id, AVG(total) AS avg_total\nFROM orders\nWHERE total < 100\nGROUP BY customer_id;",
                expected: "SELECT customer_id, AVG(total) AS avg_total\nFROM orders\nGROUP BY customer_id\nHAVING AVG(total) < 100;",
                correct_option: 2
            }
        ]
    },
    B: {
        title: 'Form B (post-test)',
        items: [
            {
                id: 'B1',
                question: 'List every customer with the total of their largest order. Customers with no orders should still appear (with an empty value).',
                broken: "SELECT c.name, MAX(o.total) AS biggest_order\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nGROUP BY c.name;",
                expected: "SELECT c.name, MAX(o.total) AS biggest_order\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.name;",
                correct_option: 0
            },
            {
                id: 'B2',
                question: 'How many customers were not referred by another customer?',
                broken: "SELECT COUNT(*) AS not_referred\nFROM customers\nWHERE referred_by = NULL;",
                expected: "SELECT COUNT(*) AS not_referred\nFROM customers\nWHERE referred_by IS NULL;",
                correct_option: 1
            },
            {
                id: 'B3',
                question: 'Show each customer whose average order total is over 200, with that average.',
                broken: "SELECT customer_id, AVG(total) AS avg_total\nFROM orders\nWHERE total > 200\nGROUP BY customer_id;",
                expected: "SELECT customer_id, AVG(total) AS avg_total\nFROM orders\nGROUP BY customer_id\nHAVING AVG(total) > 200;",
                correct_option: 2
            }
        ]
    }
};
