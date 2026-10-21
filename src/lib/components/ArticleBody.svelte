<script lang="ts">
  import { marked } from "marked";
  import { onMount } from "svelte";
  import { t } from "svelte-i18n";
  import Container from "./subComponents/Container.svelte";
  let { article } = $props();

  onMount(() => {
    const anchors = document.querySelectorAll(".markdown-body a");
    anchors.forEach((anchor) => {
      if (anchor.getAttribute("href")?.startsWith("#")) return;
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
    });
  });
  const formattedDate = new Intl.DateTimeFormat($t("reg"), {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(article.publish_date));
</script>

<svelte:head>
  <link rel="stylesheet" href="/github-markdown.css" />
</svelte:head>

<Container id="">
  <h1 class="border-b-0 text-xl sm:text-3xl font-bold">{article.title}</h1>
  <p class="text-sm sm:text-lg">{article.desc}</p>
  <div class="flex flex-wrap gap-2 items-center justify-center my-4">
    {#each article.tags as tag}
      <button
        class="badge badge-lg cursor-pointer transition-colors duration-200
              border border-neutral-content px-3 py-2 rounded-md text-sm font-medium
              "
      >
        #{tag.name}
      </button>
    {/each}
  </div>
</Container>
<div class="markdown-body info" dir="auto">
  {@html marked(article.content)}
</div>
<hr />
<footer class="text-center p-4">{$t("blog.release")} {formattedDate}</footer>

<style>
  .info {
    box-sizing: border-box;
    min-width: 200px;
    max-width: 980px;
    margin: 0 auto;
    padding-right: 45px;
    padding-left: 45px;
    padding-bottom: 45px;
  }
</style>
