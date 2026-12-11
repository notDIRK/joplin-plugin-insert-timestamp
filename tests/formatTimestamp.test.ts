import { formatTimestamp, DEFAULT_FORMAT } from '../src/formatTimestamp';

// Tests run with TZ=Europe/Berlin (see "test" script in package.json), so
// daylight-saving transitions are deterministic. Instants are given in UTC.
const utc = (iso: string) => new Date(iso);

describe('formatTimestamp with the default format', () => {
	test('the time zone of the test run is Europe/Berlin', () => {
		// Guard: if TZ is not applied, the DST tests below would be meaningless.
		expect(Intl.DateTimeFormat().resolvedOptions().timeZone).toBe('Europe/Berlin');
	});

	test('default format is YYYY-MM-DD-HH-mm-ss', () => {
		expect(DEFAULT_FORMAT).toBe('YYYY-MM-DD-HH-mm-ss');
	});

	test('formats the example from the specification', () => {
		// 13:35:07 UTC = 14:35:07 CET
		expect(formatTimestamp(utc('2026-12-11T13:35:07Z'))).toBe('2026-12-11-14-35-07');
	});
});

describe('formatTimestamp edge cases (default format, Europe/Berlin)', () => {
	test('pads single-digit month, day, hour, minute and second with zeros', () => {
		// 2026-01-02 03:04:05 CET
		expect(formatTimestamp(utc('2026-01-02T02:04:05Z'))).toBe('2026-01-02-03-04-05');
	});

	test('midnight is 00-00-00 of the new day, not 24-00-00 of the old one', () => {
		expect(formatTimestamp(utc('2026-06-14T22:00:00Z'))).toBe('2026-06-15-00-00-00');
	});

	test('last second of the year', () => {
		expect(formatTimestamp(utc('2026-12-31T22:59:59Z'))).toBe('2026-12-31-23-59-59');
	});

	test('first second of the new year', () => {
		expect(formatTimestamp(utc('2026-12-31T23:00:00Z'))).toBe('2027-01-01-00-00-00');
	});

	test('start of summer time: 01:59:59 CET is followed by 03:00:00 CEST', () => {
		expect(formatTimestamp(utc('2026-03-29T00:59:59Z'))).toBe('2026-03-29-01-59-59');
		expect(formatTimestamp(utc('2026-03-29T01:00:00Z'))).toBe('2026-03-29-03-00-00');
	});

	test('end of summer time: local 02:30 occurs twice and is shown as wall-clock time both times', () => {
		expect(formatTimestamp(utc('2026-10-25T00:30:00Z'))).toBe('2026-10-25-02-30-00'); // CEST
		expect(formatTimestamp(utc('2026-10-25T01:30:00Z'))).toBe('2026-10-25-02-30-00'); // CET
	});
});

describe('formatTimestamp with custom formats', () => {
	const t = utc('2026-01-02T02:04:05Z'); // 2026-01-02 03:04:05 CET

	test('compact format without separators', () => {
		expect(formatTimestamp(t, 'YYYYMMDD_HHmmss')).toBe('20260102_030405');
	});

	test('a token may appear more than once', () => {
		expect(formatTimestamp(t, 'HH:mm HH:mm')).toBe('03:04 03:04');
	});

	test('YY is the two-digit year', () => {
		expect(formatTimestamp(t, 'YY-MM-DD')).toBe('26-01-02');
	});

	test('text in square brackets is inserted literally', () => {
		expect(formatTimestamp(t, '[Log] YYYY-MM-DD [at] HH:mm')).toBe('Log 2026-01-02 at 03:04');
	});

	test('characters that are not tokens are kept as they are', () => {
		expect(formatTimestamp(t, 'YYYY/MM/DD T')).toBe('2026/01/02 T');
	});

	test('an empty or blank format falls back to the default', () => {
		expect(formatTimestamp(t, '')).toBe('2026-01-02-03-04-05');
		expect(formatTimestamp(t, '   ')).toBe('2026-01-02-03-04-05');
	});
});
