// result-set checker: compares the learner output to the expected output
// ignores column names and row order, compares values only (numbers rounded)

function row_to_text (row) {
    const cleaned = row.map (function (value) {
        if (typeof value === 'number') {
            return (Math.round (value * 10000) / 10000);
        }

        return value;
    });

    return JSON.stringify (cleaned);
}

function compare_results (learner, expected) {
    const learner_rows = learner.values.map (row_to_text);
    const expected_rows = expected.values.map (row_to_text);

    const extra = learner_rows.slice ();
    const missing = [];

    for (const row of expected_rows) {
        const position = extra.indexOf (row);
        if (position === -1) {
            missing.push (row);
        } else {
            extra.splice (position, 1);
        }
    }

    const column_mismatch = learner.values.length > 0 && learner.columns.length !== expected.columns.length;

    return {
        ok: !column_mismatch && missing.length === 0 && extra.length === 0,
        learner_count: learner_rows.length,
        expected_count: expected_rows.length,
        column_mismatch: column_mismatch,
        missing: missing,
        extra: extra
    };
}

function describe_comparison (c) {
    if (c.ok) {
        return 'Correct! Your query returns exactly the expected rows.';
    }

    if (c.column_mismatch) {
        return 'Your query returns a different number of columns than the question asks for.';
    }

    let message = 'Your query returned ' + c.learner_count + ' rows; ' + c.expected_count + ' were expected.';

    if (c.missing.length > 0) {
        message += ' ' + c.missing.length + ' expected row(s) are missing.';
    }

    if (c.extra.length > 0) {
        message += ' ' + c.extra.length + ' row(s) in your result should not be there.';
    }

    return message;
}