import type Joplin from 'api/Joplin';
import { MenuItemLocation, SettingItemType, ToolbarButtonLocation } from 'api/types';
import { DEFAULT_FORMAT, formatTimestamp } from './formatTimestamp';
import { messagesFor } from './messages';

export const COMMAND_NAME = 'insertTimestamp';
// Not taken by Joplin's default keymap (Ctrl+Alt+T is "setTags"). Users can
// change it under Tools > Options > Keyboard Shortcuts.
export const ACCELERATOR = 'Ctrl+Alt+D';
export const SECTION = 'insertTimestamp';
export const FORMAT_SETTING = 'insertTimestamp.format';

type PluginApi = Pick<Joplin, 'settings' | 'commands' | 'views'>;

export async function setupPlugin(joplin: PluginApi, now: () => Date = () => new Date()): Promise<void> {
	const t = messagesFor(await joplin.settings.globalValue('locale'));

	await joplin.settings.registerSection(SECTION, {
		label: t.sectionLabel,
		iconName: 'fas fa-clock',
	});
	await joplin.settings.registerSettings({
		[FORMAT_SETTING]: {
			value: DEFAULT_FORMAT,
			type: SettingItemType.String,
			public: true,
			section: SECTION,
			label: t.formatLabel,
			description: t.formatDescription,
		},
	});

	await joplin.commands.register({
		name: COMMAND_NAME,
		label: t.commandLabel,
		iconName: 'fas fa-clock',
		execute: async () => {
			const format = await joplin.settings.value(FORMAT_SETTING);
			await joplin.commands.execute('insertText', formatTimestamp(now(), format));
		},
	});

	await joplin.views.toolbarButtons.create('insertTimestampToolbarButton', COMMAND_NAME, ToolbarButtonLocation.EditorToolbar);

	try {
		// Menus exist only on desktop; on mobile the command is reached via the toolbar.
		await joplin.views.menuItems.create('insertTimestampMenuItem', COMMAND_NAME, MenuItemLocation.Edit, { accelerator: ACCELERATOR });
	} catch (error) {
		console.info('insert-timestamp: menu item not created:', error);
	}
}
