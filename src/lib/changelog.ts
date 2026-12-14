export type ChangelogEntry = { id: string; lines: string[] };

// Newest first. Add an entry per release; the feed card shows CHANGELOG[0] once per id.
export const CHANGELOG: ChangelogEntry[] = [
	{
		id: 'v1.10.4',
		lines: ['Library updates under the hood; nothing changes in how Loki works.']
	},
	{
		id: 'v1.10.3',
		lines: ['Library updates under the hood; nothing changes in how Loki works.']
	},
	{
		id: 'v1.10.2',
		lines: ['Library and security updates under the hood; nothing changes in how Loki works.']
	},
	{
		id: 'v1.10.1',
		lines: ['The Advent theme now switches on earlier: November 22 instead of December 1.']
	},
	{
		id: 'v1.10.0',
		lines: [
			'You can now send the admins feedback — find it on your profile.',
			"After every update, this card tells you what's new."
		]
	}
];
