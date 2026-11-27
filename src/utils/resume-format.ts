import MarkdownIt from "markdown-it";

export interface ResumeSection {
	title: string;
	text: string;
	portrait?: string;
}

// Only the separately encrypted portrait should load an image when the résumé opens.
const markdown = new MarkdownIt({ html: false, breaks: true }).disable("image");
const datePattern = /\b(?:19|20)\d{2}(?:[./]\d{1,2})?\s*[-–—~～]\s*(?:(?:19|20)\d{2}(?:[./]\d{1,2})?|至今)|\b(?:19|20)\d{2}[./]\d{1,2}\b/g;

markdown.renderer.rules.text = (tokens, index, _options, env) => {
	let text = markdown.utils.escapeHtml(tokens[index].content);
	const previous = tokens[index - 1]?.type;
	if (!previous || previous === "softbreak" || previous === "hardbreak") {
		text = text.replace(/^[\p{Script=Han}]{2,12}[：:]/u, '<b class="resume-label">$&</b>');
	}
	if (env?.highlightDates === false) return text;
	return text.replace(datePattern, '<span class="resume-date">$&</span>');
};

function readProfileFields(text: string) {
	const fields = [];
	for (const line of text.split(/\r?\n/).filter((line) => line.trim())) {
		const pair = line.trim().match(/^([\p{Script=Han}]{1,12})(?:　+|[：:]\s*)(.+)$/u);
		if (!pair) return null; // A free-form profile still renders as ordinary Markdown.
		const [, label, value] = pair;
		fields.push({
			label,
			value: markdown.renderInline(value.trim(), { highlightDates: label !== "出生年月" }),
		});
	}
	return fields.length ? fields : null;
}

export function formatResumeSection({ title, text, portrait }: ResumeSection) {
	const fields = title === "个人信息" ? readProfileFields(text) : null;
	return { title, portrait, fields, html: fields ? "" : markdown.render(text) };
}
