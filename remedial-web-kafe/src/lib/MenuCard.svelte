
<script lang="ts">
  import type { Menu } from "#lib/api.ts";

  let { menu }: { menu: Menu } = $props();
</script>

<article class="menu-card">
  <div class="card-header">
    <span class="kategori">{menu.kategori}</span>

    <span
      class="status"
      class:habis={menu.stok === 0}
      class:tersedia={menu.stok > 0}
    >
      {menu.stok > 0 ? "Tersedia" : "Habis"}
    </span>
  </div>

  <div class="card-content">
    <h3>{menu.nama}</h3>

    <p class="harga">
      Rp {menu.harga.toLocaleString("id-ID")}
    </p>

    <div class="stok-info">
      <span>Stok tersedia</span>
      <strong>{menu.stok}</strong>
    </div>
  </div>
</article>

<style>
  .menu-card {
    background: #ffffff;
    border: 1px solid #eadfd4;
    border-radius: 0px;
    padding: 22px;
    box-shadow: 0 4px 12px rgba(75, 46, 34, 0.07);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    display: flex;
    flex-direction: column;
    gap: 22px;
    min-width: 0;
  }

  .menu-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(75, 46, 34, 0.13);
  }

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }

  .kategori {
    background: #f5eee7;
    color: #76513c;
    padding: 7px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
  }

  .status {
    padding: 7px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
  }

  .tersedia {
    background: #e5f5e9;
    color: #26733b;
  }

  .habis {
    background: #fde8e6;
    color: #bd3830;
  }

  .card-content h3 {
    color: #4b2e22;
    font-size: 21px;
    margin: 0 0 12px;
  }

  .harga {
    color: #986b45;
    font-size: 19px;
    font-weight: 700;
    margin: 0;
  }

  .stok-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #eee5dd;
    padding-top: 14px;
    margin-top: 18px;
    color: #777;
    font-size: 14px;
  }

  .stok-info strong {
    color: #4b2e22;
    font-size: 16px;
  }
</style>
