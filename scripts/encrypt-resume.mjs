import { createCipheriv, pbkdf2Sync, randomBytes } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const project = dirname(fileURLToPath(new URL("../package.json", import.meta.url)));
const privateDir = project + "-private";
const source = join(privateDir, "resume.md");
const keyFile = join(privateDir, "access-code.txt");
const output = join(project, "src", "resume.encrypted.json");

async function createIfMissing(file, content) {
	try {
		await writeFile(file, content, { flag: "wx", mode: 0o600 });
	} catch (error) {
		if (error.code !== "EEXIST") throw error;
	}
}

await mkdir(privateDir, { recursive: true, mode: 0o700 });
await createIfMissing(source, [
	"## 教育经历", "教育背景与学习经历，待补充。",
	"## 项目经历", "参与的项目、承担的工作与成果，待补充。",
	"## 社会经历", "实习、社会实践与其他参与经历，待补充。",
].join("\n\n") + "\n");
await createIfMissing(keyFile, randomBytes(16).toString("base64url") + "\n");
const code = (await readFile(keyFile, "utf8")).trim();
if (!code || /[\r\n]/.test(code)) {
	throw new Error("请在 access-code.txt 中填写一行访问码，再重新运行。");
}
const markdown = (await readFile(source, "utf8")).trim();
if (!markdown.startsWith("## ")) throw new Error("请以 ## 板块名称 开始简历。");
const sections = [];
for (const section of markdown.split(/^## /m).slice(1)) {
	const [title, ...lines] = section.trim().split(/\r?\n/);
	const photo = "![证件照](portrait.jpg)";
	const entry = { title, text: lines.filter((line) => line !== photo).join("\n").trim() };
	if (lines.includes(photo)) {
		entry.portrait = await readFile(join(privateDir, "portrait.jpg"), "base64");
	}
	sections.push(entry);
}

const iv = randomBytes(12);
const salt = randomBytes(16);
const iterations = 600_000;
const key = pbkdf2Sync(code, salt, iterations, 32, "sha256");
const cipher = createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([
	cipher.update(JSON.stringify(sections), "utf8"), cipher.final(), cipher.getAuthTag(),
]);
const payload = {
	kdf: { salt: salt.toString("base64"), iterations },
	iv: iv.toString("base64"),
	ciphertext: encrypted.toString("base64"),
};
const temporary = output + "." + randomBytes(8).toString("hex") + ".tmp";
await writeFile(temporary, JSON.stringify(payload) + "\n");
await rename(temporary, output);
console.log("已加密简历。原稿与访问码保存在", privateDir);
