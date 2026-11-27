<script lang="ts">
import I18nKey from "@i18n/i18nKey";
import { i18n } from "@i18n/translation";
import Icon from "@iconify/svelte";
import { url } from "@utils/url-utils";
import type { SearchResult } from "@/global";

export let articles: { url: string; title: string; description: string; body?: string }[] = [];
const dev = import.meta.env.DEV;
let keyword = "";
let result: (SearchResult & { highlighted?: boolean })[] = [];
let message = "";
let panel: HTMLDivElement;
let request = 0;

function searchArticles(query: string): SearchResult[] {
	const matches = articles.flatMap((post) => {
		const titleMatch = post.title.toLowerCase().includes(query);
		const descriptionMatch = post.description.toLowerCase().includes(query);
		const body = post.body ?? "";
		const at = body.toLowerCase().indexOf(query);
		if (!titleMatch && !descriptionMatch && at < 0) return [];
		const excerpt = at >= 0 && !titleMatch && !descriptionMatch
			? body.slice(Math.max(0, at - 20), at + query.length + 55).trim()
			: post.description;
		return [{ url: post.url, meta: { title: post.title }, excerpt, titleMatch }];
	});
	return matches.sort((a, b) => Number(b.titleMatch) - Number(a.titleMatch));
}

async function searchIndex(term: string): Promise<SearchResult[]> {
	const moduleUrl = url("/pagefind/pagefind.js");
	const pagefind = await import(/* @vite-ignore */ moduleUrl);
	await pagefind.options({ excerptLength: 20 });
	const response = await pagefind.search(term);
	const hits: SearchResult[] = await Promise.all(
		response.results.map((entry: { data(): Promise<SearchResult> }) => entry.data()),
	);
	const words = term.split(/\s+/);
	return hits.filter((hit) => {
		const text = `${hit.meta.title} ${hit.content ?? ""}`.replace(/\u200b/g, "").toLowerCase();
		return words.every((word) => text.includes(word));
	});
}

function resetSearch() {
	request++;
	keyword = "";
	result = [];
	message = "";
	panel.classList.add("float-panel-closed");
}

function togglePanel() {
	if (panel.classList.contains("float-panel-closed")) {
		panel.classList.remove("float-panel-closed");
		panel.querySelector("input")?.focus();
	} else {
		resetSearch();
	}
}

async function search(value: string, desktop: boolean) {
	const current = ++request;
	keyword = value;
	result = [];
	message = "";
	const term = value.trim().toLowerCase();
	if (desktop) panel.classList.toggle("float-panel-closed", !term);
	if (!term) return;
	const direct = searchArticles(term);
	result = direct;
	message = direct.length ? "" : "正在搜索…";
	try {
		const indexed = dev ? [] : await searchIndex(term);
		if (current !== request) return;
		const urls = new Set(direct.map((item) => item.url));
		result = [...direct, ...indexed.filter((item) => !urls.has(item.url))
			.map((item) => ({ ...item, highlighted: true }))];
		message = result.length ? "" : "没有找到相关文章";
	} catch {
		if (current === request && !direct.length) message = "全文搜索暂时不可用，请稍后重试。";
	}
}
</script>

<!-- search bar for desktop view -->
<div id="search-bar" class="hidden lg:flex transition-all items-center h-11 mr-2 rounded-lg
      bg-black/[0.04] hover:bg-black/[0.06] focus-within:bg-black/[0.06]
      dark:bg-white/5 dark:hover:bg-white/10 dark:focus-within:bg-white/10
">
    <Icon icon="material-symbols:search" class="absolute text-[1.25rem] pointer-events-none ml-3 transition my-auto text-black/30 dark:text-white/30"></Icon>
    <input placeholder="{i18n(I18nKey.search)}" value={keyword} on:input={(e) => search(e.currentTarget.value, true)} on:focus={() => search(keyword, true)}
           class="transition-all pl-10 text-sm bg-transparent outline-0
         h-full w-40 active:w-60 focus:w-60 text-black/50 dark:text-white/50"
    >
</div>

<!-- toggle btn for phone/tablet view -->
<button on:click={togglePanel} aria-label="搜索文章" id="search-switch"
        class="btn-plain scale-animation lg:!hidden rounded-lg w-11 h-11 active:scale-90">
    <Icon icon="material-symbols:search" class="text-[1.25rem]"></Icon>
</button>

<!-- search panel -->
<div bind:this={panel} id="search-panel" class="float-panel float-panel-closed search-panel absolute md:w-[30rem]
top-20 left-4 md:left-[unset] right-4 shadow-2xl rounded-2xl p-2">

    <!-- search bar inside panel for phone/tablet -->
    <div id="search-bar-inside" class="flex relative lg:hidden transition-all items-center h-11 rounded-xl
      bg-black/[0.04] hover:bg-black/[0.06] focus-within:bg-black/[0.06]
      dark:bg-white/5 dark:hover:bg-white/10 dark:focus-within:bg-white/10
  ">
        <Icon icon="material-symbols:search" class="absolute text-[1.25rem] pointer-events-none ml-3 transition my-auto text-black/30 dark:text-white/30"></Icon>
        <input placeholder="{i18n(I18nKey.search)}" value={keyword} on:input={(e) => search(e.currentTarget.value, false)}
               class="pl-10 absolute inset-0 text-sm bg-transparent outline-0
               focus:w-60 text-black/50 dark:text-white/50"
        >
    </div>

    <!-- search results -->
    {#if message}
        <p role="status" class="px-3 py-2 text-sm text-75">{message}</p>
    {/if}
    {#each result as item}
        <a href={item.url} data-search-result on:click={() => setTimeout(resetSearch, 0)}
           class="transition first-of-type:mt-2 lg:first-of-type:mt-0 group block
       rounded-xl text-lg px-3 py-2 hover:bg-[var(--btn-plain-bg-hover)] active:bg-[var(--btn-plain-bg-active)]">
            <div class="transition text-90 inline-flex font-bold group-hover:text-[var(--primary)]">
                {item.meta.title}<Icon icon="fa6-solid:chevron-right" class="transition text-[0.75rem] translate-x-1 my-auto text-[var(--primary)]"></Icon>
            </div>
            <div class="transition text-sm text-50">
                {#if item.highlighted}{@html item.excerpt}{:else}{item.excerpt}{/if}
            </div>
        </a>
    {/each}
</div>

<style>
  input:focus {
    outline: 0;
  }
  .search-panel {
    max-height: calc(100vh - 100px);
    overflow-y: auto;
  }
</style>
