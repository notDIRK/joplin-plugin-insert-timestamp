import { DEFAULT_FORMAT } from './formatTimestamp';

export interface Messages {
	commandLabel: string;
	sectionLabel: string;
	formatLabel: string;
	formatDescription: string;
}

const en: Messages = {
	commandLabel: 'Insert timestamp',
	sectionLabel: 'Insert Timestamp',
	formatLabel: 'Timestamp format',
	formatDescription: `Tokens: YYYY (year), YY, MM (month), DD (day), HH (hour, 24 h), mm (minute), ss (second). Text in [brackets] is inserted as is. Empty = default ${DEFAULT_FORMAT}.`,
};

const de: Messages = {
	commandLabel: 'Zeitstempel einfügen',
	sectionLabel: 'Zeitstempel einfügen',
	formatLabel: 'Format des Zeitstempels',
	formatDescription: `Platzhalter: YYYY (Jahr), YY, MM (Monat), DD (Tag), HH (Stunde, 24 h), mm (Minute), ss (Sekunde). Text in [eckigen Klammern] wird unverändert eingefügt. Leer = Standard ${DEFAULT_FORMAT}.`,
};

/** Picks the texts for a Joplin locale such as "de_DE"; English is the fallback. */
export function messagesFor(locale: string | undefined): Messages {
	const language = (locale || '').split(/[_-]/)[0].toLowerCase();
	return language === 'de' ? de : en;
}
