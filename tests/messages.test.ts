import { messagesFor } from '../src/messages';

describe('messagesFor', () => {
	test('German locale gives German texts', () => {
		expect(messagesFor('de_DE').commandLabel).toBe('Zeitstempel einfügen');
	});

	test('German without region and other German regions also give German', () => {
		expect(messagesFor('de').commandLabel).toBe('Zeitstempel einfügen');
		expect(messagesFor('de_CH').commandLabel).toBe('Zeitstempel einfügen');
	});

	test('English locale gives English texts', () => {
		expect(messagesFor('en_GB').commandLabel).toBe('Insert timestamp');
	});

	test('unsupported or missing locale falls back to English', () => {
		expect(messagesFor('fr_FR').commandLabel).toBe('Insert timestamp');
		expect(messagesFor('').commandLabel).toBe('Insert timestamp');
		expect(messagesFor(undefined).commandLabel).toBe('Insert timestamp');
	});

	test('German and English define the same keys, none of them empty', () => {
		const en = messagesFor('en_GB');
		const de = messagesFor('de_DE');
		expect(Object.keys(de).sort()).toEqual(Object.keys(en).sort());
		for (const m of [en, de]) {
			for (const value of Object.values(m)) expect(value.trim()).not.toBe('');
		}
	});

	test('the format setting description mentions the default format', () => {
		expect(messagesFor('en_GB').formatDescription).toContain('YYYY-MM-DD-HH-mm-ss');
		expect(messagesFor('de_DE').formatDescription).toContain('YYYY-MM-DD-HH-mm-ss');
	});
});
