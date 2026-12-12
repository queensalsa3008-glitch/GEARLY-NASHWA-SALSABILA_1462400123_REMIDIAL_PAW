
<script lang="ts">
  import MenuCard from "#lib/MenuCard.svelte";

  let { data } = $props();

  let kataKunci = $state("");
  let kategoriDipilih = $state("Semua");

  const menuTersaring = $derived(
    data.menu.filter((item) => {
      const cocokNama = item.nama
        .toLowerCase()
        .includes(kataKunci.trim().toLowerCase());

      const cocokKategori =
        kategoriDipilih === "Semua" ||
        item.kategori === kategoriDipilih;

      return cocokNama && cocokKategori;
    })
  );
</script>

<div class="page-head">
  <div>
    <h1>Katalog Menu</h1>
    <p class="subtitle">
      Pilihan sajian kafe yang diperbarui langsung dari dapur.
    </p>
  </div>

  <span
    class="status-pill"
    class:online={data.dariApi}
    class:offline={!data.dariApi}
  >
    {data.dariApi
      ? "Terhubung ke API"
      : "Mode Offline (Data Cadangan)"}
  </span>
</div>

<div class="filter-bar">
  <input
    type="text"
    bind:value={kataKunci}
    placeholder="Cari nama menu..."
  />

  <select bind:value={kategoriDipilih}>
    <option value="Semua">Semua Kategori</option>
    <option value="Kopi">Kopi</option>
    <option value="Non-Kopi">Non-Kopi</option>
    <option value="Makanan">Makanan</option>
  </select>
</div>

<p class="meta">
  Menampilkan <strong>{menuTersaring.length}</strong> menu
</p>

{#if menuTersaring.length === 0}
  <div class="empty-state">
    <p>Tidak ada menu yang cocok dengan pencarianmu.</p>
  </div>
{:else}
  <div class="grid-menu">
    {#each menuTersaring as menu (menu.id)}
      <MenuCard {menu} />
    {/each}
  </div>
{/if}

<style>
  .page-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    margin-bottom: 28px;
    flex-wrap: wrap;
  }

  .page-head h1 {
    color: #4b2e22;
    font-size: 30px;
    margin: 0 0 8px;
  }

  .subtitle {
    color: #777;
    margin: 0;
  }

  .status-pill {
    padding: 9px 15px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 600;
  }

  .online {
    background: #e3f4e8;
    color: #24743c;
  }

  .offline {
    background: #fff0d9;
    color: #946019;
  }

  .filter-bar {
    display: flex;
    gap: 12px;
    margin-bottom: 18px;
    flex-wrap: wrap;
  }

  .filter-bar input,
  .filter-bar select {
    padding: 12px 14px;
    border: 1px solid #ddd0c5;
    border-radius: 8px;
    background: white;
    font-size: 14px;
  }

  .filter-bar input {
    flex: 1;
    min-width: 220px;
  }

  .filter-bar select {
    min-width: 180px;
    color: #4b2e22;
  }

  .filter-bar input:focus,
  .filter-bar select:focus {
    outline: 2px solid #b98b65;
    border-color: #b98b65;
  }

  .meta {
    color: #777;
    font-size: 14px;
    margin-bottom: 18px;
  }

  .meta strong {
    color: #4b2e22;
  }

  .grid-menu {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 20px;
  }

  .empty-state {
    padding: 35px 20px;
    text-align: center;
    background: #fff;
    border: 1px solid #eee2d8;
    border-radius: 12px;
    color: #777;
  }

  @media (max-width: 600px) {
    .page-head {
      align-items: flex-start;
    }

    .page-head h1 {
      font-size: 25px;
    }

    .filter-bar {
      flex-direction: column;
    }

    .filter-bar input,
    .filter-bar select {
      width: 100%;
      box-sizing: border-box;
    }
  }
</style>
