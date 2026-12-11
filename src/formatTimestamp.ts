/**
 * Default format. Tokens follow the moment.js convention that Joplin itself
 * uses for its date/time settings: MM = month, mm = minutes.
 */
export const DEFAULT_FORMAT = 'YYYY-MM-DD-HH-mm-ss';

const pad2 = (n: number) => String(n).padStart(2, '0');

const TOKENS: Record<string, (d: Date) => string> = {
	YYYY: d => String(d.getFullYear()),
	YY: d => pad2(d.getFullYear() % 100),
	MM: d => pad2(d.getMonth() + 1),
	DD: d => pad2(d.getDate()),
	HH: d => pad2(d.getHours()),
	mm: d => pad2(d.getMinutes()),
	ss: d => pad2(d.getSeconds()),
};

// Literal text in [brackets] first, then the longest tokens first.
const PATTERN = /\[([^\]]*)\]|YYYY|YY|MM|DD|HH|mm|ss/g;

/**
 * Formats a date in local time. Supported tokens: YYYY YY MM DD HH mm ss;
 * text in [square brackets] is inserted literally; everything else is kept.
 * An empty or blank format falls back to DEFAULT_FORMAT.
 */
export function formatTimestamp(date: Date, format: string = DEFAULT_FORMAT): string {
	const effective = format && format.trim() ? format : DEFAULT_FORMAT;
	return effective.replace(PATTERN, (match: string, literal?: string) =>
		literal !== undefined ? literal : TOKENS[match](date),
	);
}
