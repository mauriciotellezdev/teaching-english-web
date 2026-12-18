const LABELS: Record<string, string> = {
	english: 'English',
	word: 'Word',
	phrase: 'Phrase',
	spanish: 'Spanish',
	meaning: 'Meaning',
	pronunciation: 'Pronunciation',
	guide: 'Guide',
	partOfSpeech: 'Part of speech',
	relatedWords: 'Related words',
	etymology: 'Etymology',
	title: 'Title',
	explanation: 'Explanation',
	question: 'Question',
	answer: 'Answer',
	note: 'Note',
};

function displayValue(value: unknown): string {
	if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return String(value);
	if (Array.isArray(value)) return value.map(displayValue).join(', ');
	if (value && typeof value === 'object') return JSON.stringify(value);
	return '';
}

export function LessonEntries({ entries }: { entries: unknown[] }) {
	return (
		<ul className="space-y-3">
			{entries.map((entry, index) => (
				<li key={index} className="text-base leading-7">
					{entry && typeof entry === 'object' && !Array.isArray(entry) ? (
						<div className="space-y-1">
							{Object.entries(entry).map(([key, value]) => (
								<p key={key}>
									<strong>{LABELS[key] ?? key.replace(/([A-Z])/g, ' $1').replace(/^./, (first) => first.toUpperCase())}:</strong>{' '}
									{displayValue(value)}
								</p>
							))}
						</div>
					) : displayValue(entry)}
				</li>
			))}
		</ul>
	);
}
