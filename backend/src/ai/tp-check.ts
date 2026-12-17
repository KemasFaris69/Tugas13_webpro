
import {
    normalizePriority,
    parseAiPriority,
} from './ai.utils';

console.log('=== NORMALIZE PRIORITY TEST ===');

console.log(normalizePriority('high'));
console.log(normalizePriority(' High '));
console.log(normalizePriority('URGENT!!!'));
console.log(normalizePriority(null));
console.log(normalizePriority(5));

const wrap = (content: string) => ({
    choices: [
        {
            message: { content },
        },
    ],
});

console.log('\n=== PARSE AI PRIORITY TEST ===');

console.log(
    parseAiPriority(
        wrap('{"priority":"high","reason":"Deadline besok."}'),
    ),
);

console.log(
    parseAiPriority(
        wrap('{"priority":"URGENT","reason":"   Penting   "}'),
    ),
);

console.log(
    parseAiPriority(
        wrap('{"priority":"low"}'),
    ),
);

console.log('\n=== ERROR HANDLING TEST ===');

const invalidResponses = [
    wrap('Ini bukan JSON'),
    {},
];

for (const response of invalidResponses) {
    try {
        parseAiPriority(response);
    } catch (error: unknown) {
        console.log(
            'ERROR:',
            error instanceof Error
                ? error.message
                : String(error),
        );
    }
}
