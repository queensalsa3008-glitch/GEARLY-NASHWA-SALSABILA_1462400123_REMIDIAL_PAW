
<script lang="ts">
  import type { Snippet } from "svelte";
  import { sesi } from "#lib/auth.svelte.ts";

  let { children }: { children: Snippet } = $props();
</script>

<header class="navbar">
  <div class="nav-inner">
    <a href="/" class="brand">
      <span class="dot"></span>
      Kafe Kampus
    </a>

    <nav class="nav-links">
      <a href="/">Beranda</a>
      <a href="/menu">Katalog Menu</a>
      <a href="/admin/menu">Admin</a>

      {#if !sesi.token}
        <a href="/login" class="nav-cta">Masuk</a>
      {/if}
    </nav>
  </div>
</header>

<main class="container">
  {@render children()}
</main>

<style>
  :global(*) {
    box-sizing: border-box;
  }

  :global(body) {
    margin: 0;
    background: #faf7f2;
    color: #38251b;
    font-family: Arial, sans-serif;
  }

  :global(a) {
    color: inherit;
    text-decoration: none;
  }

  .navbar {
    background: #fff;
    border-bottom: 1px solid #eee5dc;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .nav-inner {
    max-width: 1150px;
    margin: auto;
    padding: 17px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #493326;
    font-size: 21px;
    font-weight: 750;
  }

  .dot {
    width: 13px;
    height: 13px;
    background: #986b4c;
    border-radius: 50%;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 28px;
    font-size: 14px;
    font-weight: 600;
    color: #746256;
  }

  .nav-links a:hover {
    color: #986b4c;
  }

  .nav-links .nav-cta {
    background: #704b35;
    color: white;
    padding: 10px 20px;
    border-radius: 8px;
  }

  .nav-links .nav-cta:hover {
    background: #563824;
    color: white;
  }

  .container {
    max-width: 1150px;
    width: calc(100% - 40px);
    margin: 0 auto;
    min-height: 80vh;
    padding: 25px 0 45px;
  }

  :global(button) {
    cursor: pointer;
    border: none;
    border-radius: 8px;
    padding: 10px 17px;
    background: #704b35;
    color: white;
    font-weight: 600;
  }

  :global(button:hover) {
    background: #563824;
  }

  :global(input),
  :global(select),
  :global(textarea) {
    font-family: inherit;
    padding: 11px 13px;
    border: 1px solid #e5d9cd;
    border-radius: 8px;
    background: white;
    color: #38251b;
    outline: none;
  }

  :global(input:focus),
  :global(select:focus),
  :global(textarea:focus) {
    border-color: #986b4c;
    box-shadow: 0 0 0 3px rgba(152, 107, 76, 0.12);
  }

  :global(table) {
    width: 100%;
    border-collapse: collapse;
    background: white;
    border-radius: 12px;
    overflow: hidden;
  }

  :global(th) {
    background: #f1e8df;
    color: #493326;
    font-weight: 700;
    text-align: left;
  }

  :global(th),
  :global(td) {
    padding: 13px 15px;
    border-bottom: 1px solid #eee5dc;
  }

  :global(tr:last-child td) {
    border-bottom: none;
  }

  @media (max-width: 600px) {
    .nav-inner {
      flex-direction: column;
      align-items: flex-start;
    }

    .nav-links {
      flex-wrap: wrap;
      gap: 15px;
    }

    .container {
      width: calc(100% - 28px);
    }
  }
</style>