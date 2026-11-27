<script lang="ts">
	import { tick } from "svelte";
	import { formatResumeSection, type ResumeSection } from "../utils/resume-format";

	export let payload: { iv: string; ciphertext: string; kdf?: { salt: string; iterations: number } };
	export let home: string;

	let sections: ReturnType<typeof formatResumeSection>[] | null = null;
	let field: HTMLInputElement;
	let heading: HTMLHeadingElement;
	let feedback: HTMLDialogElement;
	let feedbackTitle = "";
	let busy = false;

	function decode(value: string) {
		return Uint8Array.from(atob(value), (char) => char.charCodeAt(0));
	}

	async function getKey(code: string) {
		if (payload.kdf) {
			const material = await crypto.subtle.importKey(
				"raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"],
			);
			return crypto.subtle.deriveKey(
				{ name: "PBKDF2", hash: "SHA-256", salt: decode(payload.kdf.salt), iterations: payload.kdf.iterations },
				material, { name: "AES-GCM", length: 256 }, false, ["decrypt"],
			);
		}
		// Older encrypted resumes use a random 16-byte key encoded as base64url.
		if (!/^[A-Za-z0-9_-]{21}[AQgw]$/.test(code)) throw new Error("Invalid code");
		const keyBytes = decode(code.replace(/-/g, "+").replace(/_/g, "/"));
		return crypto.subtle.importKey("raw", keyBytes, "AES-GCM", false, ["decrypt"]);
	}

	function lock() {
		sections = null;
		if (field) field.value = "";
	}

	async function unlock(event: SubmitEvent) {
		event.preventDefault();
		if (busy) return;
		busy = true;
		const code = field.value.trim();
		field.value = "";
		try {
			if (!code) throw new Error("Missing code");
			const key = await getKey(code);
			const plaintext = await crypto.subtle.decrypt(
				{ name: "AES-GCM", iv: decode(payload.iv) }, key, decode(payload.ciphertext),
			);
			const source: ResumeSection[] = JSON.parse(new TextDecoder().decode(plaintext));
			sections = source.map(formatResumeSection);
			await tick();
			heading?.focus();
		} catch {
			feedbackTitle = code ? "访问码错误" : "请输入访问码";
			await tick();
			if (feedback?.isConnected) feedback.showModal();
		} finally {
			busy = false;
		}
	}
</script>

<svelte:window on:pagehide={lock} on:pageshow={(event) => { if (event.persisted) lock(); }} />

<div class="resume" data-pagefind-ignore>
	<div class="card-base p-6 md:p-8 mb-4">
		<h1 bind:this={heading} tabindex="-1" class="resume-title">个人简历</h1>
		{#if sections === null}
			<form action={home} on:submit={unlock} class="mt-6 max-w-sm">
				<label for="resume-code" class="block mb-2 text-75 font-medium">简历访问码</label>
				<input id="resume-code" bind:this={field} type="password" autocomplete="off"
					aria-describedby="resume-help" spellcheck="false"
					class="w-full rounded-lg border border-[var(--line-divider)] bg-[var(--card-bg)] text-90 px-4 py-3" />
				<p id="resume-help" class="mt-2 text-sm text-75">输入收到的访问码。留空或输入有误将返回首页。</p>
				<div class="mt-5 flex items-center gap-4">
					<button type="submit" disabled={busy} class="btn-regular px-5 py-2 rounded-lg">查看简历</button>
					<a href={home} class="text-75 underline">返回首页</a>
				</div>
			</form>
		{/if}
	</div>
	<dialog bind:this={feedback} aria-labelledby="resume-feedback-title"
		aria-describedby="resume-feedback-detail" on:close={() => window.location.replace(home)}
		class="m-auto w-[calc(100%-2rem)] max-w-sm rounded-[var(--radius-large)] border border-[var(--line-divider)] bg-[var(--card-bg)] p-6 shadow-2xl sm:p-8">
		<div class="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-[var(--btn-regular-bg)] text-2xl text-[var(--btn-content)]" aria-hidden="true"><slot /></div>
		<h2 id="resume-feedback-title" class="text-90 text-xl font-bold">{feedbackTitle}</h2>
		<p id="resume-feedback-detail" class="text-75 mt-2 text-sm leading-relaxed">请核对收到的简历访问码，再从首页进入。</p>
		<form method="dialog" class="mt-6">
			<button class="btn-regular w-full rounded-lg px-4 py-2.5 font-medium">确定，返回首页</button>
		</form>
	</dialog>
	{#if sections}
		{#each sections as section}
			<section class="resume-section card-base p-6 md:p-8 mb-4"
				class:activities={section.title === "社会经历"} class:awards={section.title === "获奖荣誉"}>
				<h2>{section.title}</h2>
				<div class="resume-content">
					{#if section.fields}
						{@const photoRows = Math.min(3, section.fields.length)}
						<table class="resume-facts" aria-label={section.title}>
							<colgroup>
								<col class="field-column" />
								<col />
								{#if section.portrait}<col class="photo-column" />{/if}
							</colgroup>
							<tbody>
								{#each section.fields as fact, i}
									<tr>
										<th scope="row">{fact.label}</th>
										<td colspan={section.portrait && i >= photoRows ? 2 : 1}>{@html fact.value}</td>
										{#if section.portrait && i === 0}
											<td class="photo-cell" rowspan={photoRows}>
												<img class="resume-portrait" src={"data:image/jpeg;base64," + section.portrait} alt="简历证件照" />
											</td>
										{/if}
									</tr>
								{/each}
							</tbody>
						</table>
					{:else}
						<div class="resume-copy prose dark:prose-invert">
							{#if section.portrait}
								<img class="resume-portrait inline-portrait" src={"data:image/jpeg;base64," + section.portrait} alt="简历证件照" />
							{/if}
							{@html section.html}
						</div>
					{/if}
				</div>
			</section>
		{/each}
	{/if}
</div>

<style>
	.resume {
		--resume-heading: oklch(.40 .10 var(--hue));
		--resume-ink: oklch(.26 .018 var(--hue));
		--resume-body: oklch(.35 .012 var(--hue));
		--resume-muted: oklch(.46 .04 var(--hue));
		--resume-emphasis: oklch(.49 .14 var(--hue));
		--resume-link: oklch(.43 .15 var(--hue));
		--btn-content: var(--resume-link);
		font-family: "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", Roboto, sans-serif;
	}
	:global(.dark) .resume {
		--resume-heading: oklch(.87 .085 var(--hue));
		--resume-ink: oklch(.95 .014 var(--hue));
		--resume-body: oklch(.87 .016 var(--hue));
		--resume-muted: oklch(.76 .04 var(--hue));
		--resume-emphasis: oklch(.81 .12 var(--hue));
		--resume-link: oklch(.85 .14 var(--hue));
	}
	.resume-title {
		color: var(--resume-ink);
		font-size: clamp(1.8rem, 1.5rem + 1vw, 2.25rem);
		font-weight: 700;
		line-height: 1.35;
	}
	.resume-section h2 {
		color: var(--resume-heading);
		font-size: 1.45rem;
		font-weight: 700;
		letter-spacing: .04em;
	}
	.resume-section.activities { --resume-emphasis: var(--resume-link); }
	.resume :global(a), .resume .btn-regular { color: var(--resume-link); }
	.resume-content {
		margin-top: 1.15rem;
		overflow-wrap: anywhere;
		color: var(--resume-body);
	}
	.resume-portrait {
		width: clamp(3.5rem, 10vw, 5rem);
		max-width: 100%;
		height: auto;
		border-radius: .5rem;
	}
	.inline-portrait { float: right; margin: 0 0 .5rem 1rem; }
	.resume-facts, .resume-copy :global(table) {
		width: 100%;
		border: 1px solid var(--line-color);
		border-radius: .6rem;
		border-collapse: separate;
		border-spacing: 0;
		overflow: hidden;
		color: var(--resume-body);
		font-size: .975rem;
		line-height: 1.55;
	}
	.resume-facts { table-layout: fixed; }
	.field-column { width: clamp(5.5rem, 16vw, 7.5rem); }
	.photo-column { width: clamp(4.5rem, 14vw, 7rem); }
	.resume-facts :is(th, td), .resume-copy :global(table :is(th, td)) {
		padding: .55rem clamp(.5rem, 1.2vw, 1rem);
		text-align: start;
		vertical-align: middle;
	}
	.resume-facts th, .resume-copy :global(thead th) {
		background: var(--btn-regular-bg);
		color: var(--resume-heading);
		font-weight: 600;
	}
	.resume-facts tr + tr > *, .resume-copy :global(tbody tr > *) {
		border-top: 1px solid var(--line-color);
	}
	.resume-facts .photo-cell { padding: .4rem; border-inline-start: 1px solid var(--line-color); }
	.photo-cell img { margin: auto; }
	.awards .resume-copy :global(tr > :last-child) {
		width: 1%;
		white-space: nowrap;
		text-align: end;
		font-variant-numeric: tabular-nums;
	}
	.awards .resume-copy :global(td:last-child) { color: var(--resume-muted); }
	.resume-copy {
		--tw-prose-headings: var(--resume-ink);
		--tw-prose-bold: var(--resume-emphasis);
		--tw-prose-links: var(--resume-link);
		--tw-prose-bullets: var(--resume-emphasis);
		display: flow-root;
		width: 100%;
		max-width: none;
		color: var(--resume-body);
		line-height: 1.85;
	}
	.resume-copy :global(table) { margin: .5rem 0 0; }
	.resume-copy :global(h3) {
		color: var(--resume-ink);
		font-size: 1.125rem;
		font-weight: 700;
		line-height: 1.55;
		margin: 0 0 .65rem;
	}
	.resume-copy :global(* + h3) {
		border-top: 1px solid var(--line-color);
		padding-top: 1.1rem;
		margin-top: 1.35rem;
	}
	.resume-copy :global(p) { margin: .55rem 0; }
	.resume-copy > :global(:first-child) { margin-top: 0; }
	.resume-copy > :global(:last-child) { margin-bottom: 0; }
	.resume-content :global(strong) { color: var(--resume-emphasis); font-weight: 700; }
	.resume-content :global(.resume-label) { color: var(--resume-ink); font-weight: 700; }
	.resume-content :global(.resume-date) {
		display: inline-block;
		color: var(--resume-muted);
		font-size: .94em;
		font-variant-numeric: tabular-nums;
		font-weight: 500;
	}
	dialog::backdrop {
		background: rgb(15 23 42 / 48%);
		backdrop-filter: blur(4px);
	}
	@media (prefers-reduced-motion: no-preference) {
		dialog[open] { animation: appear 150ms ease-out; }
		@keyframes appear {
			from { opacity: 0; transform: translateY(6px); }
			to { opacity: 1; transform: translateY(0); }
		}
	}
</style>
