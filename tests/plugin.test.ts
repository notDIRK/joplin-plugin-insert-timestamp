import { setupPlugin, COMMAND_NAME, ACCELERATOR, FORMAT_SETTING, SECTION } from '../src/plugin';
import { MenuItemLocation, SettingItemType, ToolbarButtonLocation } from 'api/types';

// Minimal fake of the parts of the Joplin plugin API the plugin uses.
function fakeJoplin(opts: { locale?: string; format?: string; menuThrows?: boolean } = {}) {
	const calls: { name: string; args: any[] }[] = [];
	const commands: Record<string, any> = {};
	let format = opts.format ?? '';
	const record = (name: string) => async (...args: any[]) => { calls.push({ name, args }); };
	const api = {
		settings: {
			registerSection: record('registerSection'),
			registerSettings: record('registerSettings'),
			value: async (key: string) => (key === FORMAT_SETTING ? format : undefined),
			globalValue: async (key: string) => (key === 'locale' ? opts.locale ?? 'en_GB' : undefined),
		},
		commands: {
			register: async (cmd: any) => { commands[cmd.name] = cmd; calls.push({ name: 'register', args: [cmd] }); },
			execute: record('execute'),
		},
		views: {
			toolbarButtons: { create: record('toolbarButtons.create') },
			menuItems: {
				create: async (...args: any[]) => {
					if (opts.menuThrows) throw new Error('menus are not supported on this platform');
					calls.push({ name: 'menuItems.create', args });
				},
			},
		},
	};
	return { api, calls, commands, setFormat: (f: string) => { format = f; } };
}

const fixedNow = () => new Date('2026-12-11T13:35:07Z'); // 14:35:07 in Europe/Berlin

describe('setupPlugin', () => {
	test('registers a command with a localized label and an icon', async () => {
		const f = fakeJoplin({ locale: 'de_DE' });
		await setupPlugin(f.api as any, fixedNow);
		expect(COMMAND_NAME).toBe('insertTimestamp');
		expect(f.commands[COMMAND_NAME].label).toBe('Zeitstempel einfügen');
		expect(f.commands[COMMAND_NAME].iconName).toMatch(/\S/);
	});

	test('adds a button to the editor toolbar', async () => {
		const f = fakeJoplin();
		await setupPlugin(f.api as any, fixedNow);
		const call = f.calls.find(c => c.name === 'toolbarButtons.create');
		expect(call?.args.slice(1)).toEqual([COMMAND_NAME, ToolbarButtonLocation.EditorToolbar]);
	});

	test('adds an Edit menu item with the shortcut Ctrl+Alt+D', async () => {
		const f = fakeJoplin();
		await setupPlugin(f.api as any, fixedNow);
		expect(ACCELERATOR).toBe('Ctrl+Alt+D');
		const call = f.calls.find(c => c.name === 'menuItems.create');
		expect(call?.args.slice(1)).toEqual([COMMAND_NAME, MenuItemLocation.Edit, { accelerator: ACCELERATOR }]);
	});

	test('registers a public string setting for the format, default YYYY-MM-DD-HH-mm-ss', async () => {
		const f = fakeJoplin({ locale: 'en_US' });
		await setupPlugin(f.api as any, fixedNow);
		expect(f.calls.find(c => c.name === 'registerSection')?.args[0]).toBe(SECTION);
		const settings = f.calls.find(c => c.name === 'registerSettings')?.args[0];
		expect(settings[FORMAT_SETTING]).toMatchObject({
			value: 'YYYY-MM-DD-HH-mm-ss',
			type: SettingItemType.String,
			public: true,
			section: SECTION,
			label: 'Timestamp format',
		});
	});

	test('running the command inserts the timestamp at the cursor via insertText', async () => {
		const f = fakeJoplin({ format: 'YYYY-MM-DD-HH-mm-ss' });
		await setupPlugin(f.api as any, fixedNow);
		await f.commands[COMMAND_NAME].execute();
		const exec = f.calls.filter(c => c.name === 'execute');
		expect(exec).toEqual([{ name: 'execute', args: ['insertText', '2026-12-11-14-35-07'] }]);
	});

	test('the command uses the format setting as it is at the time of the click', async () => {
		const f = fakeJoplin({ format: 'YYYY-MM-DD-HH-mm-ss' });
		await setupPlugin(f.api as any, fixedNow);
		f.setFormat('YYYYMMDD');
		await f.commands[COMMAND_NAME].execute();
		expect(f.calls.filter(c => c.name === 'execute')[0].args).toEqual(['insertText', '20261211']);
	});

	test('an empty format setting falls back to the default', async () => {
		const f = fakeJoplin({ format: '' });
		await setupPlugin(f.api as any, fixedNow);
		await f.commands[COMMAND_NAME].execute();
		expect(f.calls.filter(c => c.name === 'execute')[0].args).toEqual(['insertText', '2026-12-11-14-35-07']);
	});

	test('if menus are unsupported (e.g. mobile), command and toolbar button still work', async () => {
		const f = fakeJoplin({ menuThrows: true });
		await expect(setupPlugin(f.api as any, fixedNow)).resolves.toBeUndefined();
		expect(f.commands[COMMAND_NAME]).toBeDefined();
		expect(f.calls.some(c => c.name === 'toolbarButtons.create')).toBe(true);
	});
});
