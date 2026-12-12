import { renderStamp, DEFAULT_TEMPLATE, StampContext } from '../src/stamp';

// TZ=Europe/Berlin. 13:35:07 UTC = Friday 2026-12-11 14:35:07 CET.
const ctx = (over: Partial<StampContext> = {}): StampContext => ({
	date: new Date('2026-12-11T13:35:07Z'),
	locale: 'de',
	user: 'dirk',
	note: 'Besprechung',
	notebook: 'Arbeit',
	...over,
});

describe('renderStamp: default template', () => {
	test('default template is *** {YYYY-MM-DD HH:mm:ss} ***', () => {
		expect(DEFAULT_TEMPLATE).toBe('*** {YYYY-MM-DD HH:mm:ss} ***');
		expect(renderStamp(DEFAULT_TEMPLATE, ctx())).toBe('*** 2026-12-11 14:35:07 ***');
	});

	test('an empty or blank template falls back to the default', () => {
		expect(renderStamp('', ctx())).toBe('*** 2026-12-11 14:35:07 ***');
		expect(renderStamp('  ', ctx())).toBe('*** 2026-12-11 14:35:07 ***');
	});
});

describe('renderStamp: free text and date placeholders', () => {
	test('text outside braces is kept exactly, even letters that are date tokens', () => {
		expect(renderStamp('Notiz DD MM ss Address', ctx())).toBe('Notiz DD MM ss Address');
	});

	test('a date format in braces is replaced by the formatted date', () => {
		expect(renderStamp('Erstellt am {DD.MM.YYYY} um {HH:mm} Uhr', ctx())).toBe('Erstellt am 11.12.2026 um 14:35 Uhr');
	});

	test('names inside a date placeholder use the locale', () => {
		expect(renderStamp('{dddd, D. MMMM}', ctx())).toBe('Freitag, 11. Dezember');
		expect(renderStamp('{dddd}', ctx({ locale: 'en' }))).toBe('Friday');
	});

	test('{{ and }} insert literal braces', () => {
		expect(renderStamp('{{x}} {YYYY}', ctx())).toBe('{x} 2026');
	});

	test('an unknown placeholder without date tokens stays visible as it was typed', () => {
		expect(renderStamp('{foo} {xyz}', ctx())).toBe('{foo} {xyz}');
	});

	test('an unclosed brace is kept as text', () => {
		expect(renderStamp('a { b', ctx())).toBe('a { b');
	});
});

describe('renderStamp: named placeholders', () => {
	test('user, note title and notebook', () => {
		expect(renderStamp('{user} / {note} / {notebook}', ctx())).toBe('dirk / Besprechung / Arbeit');
	});

	test('names are case-insensitive', () => {
		expect(renderStamp('{User} {NOTE}', ctx())).toBe('dirk Besprechung');
	});

	test('missing values become empty text', () => {
		expect(renderStamp('[{user}|{note}|{notebook}]', ctx({ user: '', note: '', notebook: '' }))).toBe('[||]');
	});

	test('ISO 8601 with offset and Unix time', () => {
		expect(renderStamp('{iso}', ctx())).toBe('2026-12-11T14:35:07+01:00');
		expect(renderStamp('{unix}', ctx())).toBe('1796996107') // checked with: date -ud @1796996107;
	});

	test('{br} is a line break', () => {
		expect(renderStamp('a{br}b', ctx())).toBe('a\nb');
	});

	test('{b}…{/b} is bold and {i}…{/i} is italic (Markdown)', () => {
		expect(renderStamp('{b}{YYYY}{/b} {i}x{/i}', ctx())).toBe('**2026** *x*');
	});
});
