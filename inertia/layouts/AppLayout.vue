<script setup lang="ts">
import { Link, usePage } from '@inertiajs/vue3'
import { computed } from 'vue'

const page = usePage<any>()

const flash = computed(() => page.props.flash ?? {})

function isActive(href: string) {
  return page.url.startsWith(href)
}
</script>

<template>
  <div class="app">
    <header class="topbar">
      <div class="container topbar-content">
        <Link href="/books" class="brand">
          Biblioteca<span class="brand-accent">Virtual</span>
        </Link>

        <nav class="menu">
          <Link href="/books" :class="{ active: isActive('/books') }"> Livros </Link>
          <Link href="/authors" :class="{ active: isActive('/authors') }"> Autores </Link>
          <Link href="/categories" :class="{ active: isActive('/categories') }"> Categorias </Link>
          <Link href="/books/new" class="btn btn-small"> + Novo livro </Link>
        </nav>
      </div>
    </header>

    <main class="container main">
      <div v-if="flash.success" class="alert success">
        {{ flash.success }}
      </div>

      <div v-if="flash.error" class="alert error">
        {{ flash.error }}
      </div>

      <slot />
    </main>

    <footer class="footer">
      <div class="container">Biblioteca Virtual · AdonisJS · Vue · Inertia</div>
    </footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600;700&display=swap');

:root {
  color-scheme: dark;

  --bg: #0b0e13;
  --bg-soft: #0f141b;
  --surface: #141a23;
  --surface-2: #1a222d;
  --surface-3: #212b38;
  --border: #2a3542;
  --border-soft: #1e2833;

  --text: #e9eef4;
  --text-soft: #c2ccd7;
  --muted: #8d99a8;

  --accent: #d8a552;
  --accent-strong: #f0be6a;
  --accent-soft: rgba(216, 165, 82, 0.14);

  --danger: #e5484d;
  --danger-soft: rgba(229, 72, 77, 0.12);
  --success: #55b685;
  --success-soft: rgba(85, 182, 133, 0.12);
  --warning: #e2b33c;
  --warning-soft: rgba(226, 179, 60, 0.12);

  --radius: 14px;
  --shadow: 0 12px 32px rgba(0, 0, 0, 0.38);
  --font-serif: 'Fraunces', Georgia, 'Times New Roman', serif;
  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;

  /* Exemplo: tema esmeralda em vez de dourado */
  --accent: #4ec9a4;
  --accent-strong: #6fe0bc;
  --accent-soft: rgba(78, 201, 164, 0.14);

  --bg: #07090c;
  --surface: #10151c;
}

* {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  min-height: 100vh;
}

body {
  font-family: var(--font-sans);
  color: var(--text);
  background:
    radial-gradient(1100px 480px at 85% -10%, rgba(216, 165, 82, 0.07), transparent 60%),
    radial-gradient(900px 420px at 8% -12%, rgba(96, 125, 255, 0.05), transparent 60%), var(--bg);
  -webkit-font-smoothing: antialiased;
}

::selection {
  background: rgba(216, 165, 82, 0.32);
}

::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}
::-webkit-scrollbar-track {
  background: transparent;
}
::-webkit-scrollbar-thumb {
  background: var(--surface-3);
  border-radius: 8px;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--border);
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 4px;
}

a {
  color: var(--accent);
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}

h1,
h2,
h3 {
  font-family: var(--font-serif);
  color: var(--text);
  letter-spacing: 0.01em;
}

/* Neutraliza hrs com estilo inline claro das páginas antigas */
hr {
  border: 0 !important;
  border-top: 1px solid var(--border-soft) !important;
  margin: 26px 0 !important;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.container {
  width: min(1160px, 92%);
  margin: 0 auto;
}

/* ---------- Topbar ---------- */

.topbar {
  position: sticky;
  top: 0;
  z-index: 40;
  backdrop-filter: blur(14px);
  background: rgba(11, 14, 19, 0.82);
  border-bottom: 1px solid var(--border-soft);
}

.topbar-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 14px 0;
  flex-wrap: wrap;
}

.brand {
  font-family: var(--font-serif);
  font-size: 21px;
  font-weight: 600;
  color: var(--text);
  letter-spacing: 0.02em;
}
.brand:hover {
  text-decoration: none;
}
.brand-accent {
  color: var(--accent);
  font-style: italic;
  font-weight: 500;
  margin-left: 7px;
}

.menu {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.menu a:not(.btn) {
  color: var(--muted);
  font-size: 14px;
  font-weight: 500;
  padding: 8px 13px;
  border-radius: 9px;
  transition:
    color 0.15s ease,
    background 0.15s ease;
}
.menu a:not(.btn):hover {
  color: var(--text);
  background: var(--surface-2);
  text-decoration: none;
}
.menu a:not(.btn).active {
  color: var(--accent);
  background: var(--accent-soft);
}

/* ---------- Main / Footer ---------- */

.main {
  flex: 1;
  padding: 34px 0;
}

.footer {
  margin-top: 44px;
  padding: 20px 0;
  border-top: 1px solid var(--border-soft);
  color: var(--muted);
  font-size: 12.5px;
  background: linear-gradient(180deg, var(--surface), var(--bg-soft));
}

/* ---------- Cartão de página ---------- */

.page {
  background: linear-gradient(180deg, var(--surface), var(--bg-soft));
  border: 1px solid var(--border-soft);
  border-radius: var(--radius);
  padding: 30px;
  box-shadow: var(--shadow);
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  flex-wrap: wrap;
  margin-bottom: 26px;
}

.page-header h1 {
  margin: 0;
  font-size: 31px;
  font-weight: 600;
}

.page-subtitle {
  margin: 6px 0 0;
  color: var(--muted);
  font-size: 14px;
}

.section-title {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
}

/* ---------- Botões ---------- */

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: 10px;
  padding: 10px 17px;
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.01em;
  cursor: pointer;
  text-decoration: none;
  background: linear-gradient(180deg, var(--accent-strong), var(--accent));
  color: #221708;
  box-shadow: 0 6px 18px rgba(216, 165, 82, 0.16);
  transition:
    transform 0.16s ease,
    filter 0.16s ease,
    background 0.16s ease,
    color 0.16s ease,
    border-color 0.16s ease;
}
.btn:hover {
  filter: brightness(1.07);
  transform: translateY(-1px);
  text-decoration: none;
}
.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
}

.btn-secondary {
  background: var(--surface-2);
  color: var(--text-soft);
  border-color: var(--border);
  box-shadow: none;
}
.btn-secondary:hover {
  background: var(--surface-3);
  color: var(--text);
}

.btn-danger {
  background: var(--danger-soft);
  color: #ff9b9e;
  border-color: rgba(229, 72, 77, 0.35);
  box-shadow: none;
}
.btn-danger:hover {
  background: rgba(229, 72, 77, 0.22);
  color: #ffc2c4;
}

.btn-small {
  padding: 7px 12px;
  font-size: 12.5px;
  border-radius: 8px;
}

.actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

/* ---------- Tabelas ---------- */

.table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 14px;
  background: var(--surface);
  border: 1px solid var(--border-soft);
  border-radius: 12px;
  overflow: hidden;
}

.table th {
  text-align: left;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  background: var(--surface-2);
  padding: 12px 15px;
  border-bottom: 1px solid var(--border);
}

.table td {
  padding: 13px 15px;
  border-bottom: 1px solid var(--border-soft);
  color: var(--text-soft);
}

.table tbody tr {
  transition: background 0.14s ease;
}
.table tbody tr:hover {
  background: rgba(216, 165, 82, 0.045);
}
.table tbody tr:last-child td {
  border-bottom: 0;
}

/* ---------- Formulários ---------- */

.form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 720px;
}

.field label {
  display: block;
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--muted);
}

.field label:has(input[type='checkbox']) {
  display: flex;
  align-items: center;
  gap: 10px;
  text-transform: none;
  letter-spacing: 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-soft);
}

.field input,
.field textarea,
.field select {
  width: 100%;
  background: var(--bg-soft);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 11px 13px;
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: 1.5;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.field input:focus,
.field textarea:focus,
.field select:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.field input::placeholder,
.field textarea::placeholder {
  color: #5c6875;
}

.field textarea {
  min-height: 150px;
  resize: vertical;
}

.field select option {
  background: var(--surface);
  color: var(--text);
}

.field input[type='checkbox'] {
  width: auto;
  accent-color: var(--accent);
}

.field input[type='file'] {
  padding: 9px;
  background: var(--surface-2);
}

.field input[type='file']::file-selector-button {
  margin-right: 12px;
  padding: 8px 13px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface-3);
  color: var(--text-soft);
  font-family: var(--font-sans);
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease;
}
.field input[type='file']::file-selector-button:hover {
  background: var(--border);
}

.field-error {
  margin-top: 7px;
  color: #ff9b9e;
  font-size: 12.5px;
}

/* ---------- Alerts / Badges / Tags ---------- */

.alert {
  border: 1px solid;
  border-radius: 10px;
  padding: 12px 16px;
  margin-bottom: 20px;
  font-size: 14px;
}
.alert.success {
  background: var(--success-soft);
  border-color: rgba(85, 182, 133, 0.35);
  color: #a4dfc0;
}
.alert.error {
  background: var(--danger-soft);
  border-color: rgba(229, 72, 77, 0.35);
  color: #ffb1b3;
}

.badge {
  display: inline-flex;
  align-items: center;
  border: 1px solid;
  border-radius: 999px;
  padding: 4px 11px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.03em;
}
.badge.success {
  background: var(--success-soft);
  border-color: rgba(85, 182, 133, 0.3);
  color: #a4dfc0;
}
.badge.warning {
  background: var(--warning-soft);
  border-color: rgba(226, 179, 60, 0.3);
  color: #ecc77a;
}

.tag {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--border-soft);
  background: var(--surface-3);
  color: var(--text-soft);
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 11.5px;
}

/* ---------- Detalhe ---------- */

.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
  margin-bottom: 26px;
}

.detail-item {
  background: var(--surface-2);
  border: 1px solid var(--border-soft);
  border-radius: 12px;
  padding: 14px 16px;
  color: var(--text-soft);
  font-size: 14px;
}

.detail-item strong {
  display: block;
  margin-bottom: 6px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.detail-item a {
  color: var(--accent);
}

.description-block {
  color: var(--text-soft);
  line-height: 1.75;
  white-space: pre-line;
}

.empty {
  border: 1px dashed var(--border);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.015);
  color: var(--muted);
  padding: 30px;
  text-align: center;
}

.preview {
  margin-top: 10px;
  max-width: 180px;
  border: 1px solid var(--border);
  border-radius: 10px;
  object-fit: cover;
  box-shadow: var(--shadow);
}

/* ---------- Perfil (autor) ---------- */

.profile-header {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.profile-header .actions {
  margin-left: auto;
}

.profile-info h1 {
  margin: 0;
  font-size: 30px;
}

.avatar {
  width: 86px;
  height: 86px;
  flex: none;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--border);
  background: var(--surface-3);
  box-shadow: var(--shadow);
}
.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.avatar span {
  font-family: var(--font-serif);
  font-size: 34px;
  color: var(--accent);
}

/* ---------- Grade de livros ---------- */

.book-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
  gap: 20px;
}

.book-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: var(--surface-2);
  border: 1px solid var(--border-soft);
  border-radius: 14px;
  padding: 14px;
  transition:
    transform 0.18s ease,
    border-color 0.18s ease,
    box-shadow 0.18s ease;
}
.book-card:hover {
  transform: translateY(-3px);
  border-color: var(--border);
  box-shadow: var(--shadow);
}

.book-cover {
  display: block;
  aspect-ratio: 2 / 3;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--border);
  background: var(--surface-3);
}
.book-cover:hover {
  text-decoration: none;
}
.book-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.book-cover-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(120px 160px at 50% 35%, rgba(216, 165, 82, 0.12), transparent 70%),
    linear-gradient(160deg, var(--surface-3), var(--surface-2));
}
.book-cover-fallback span {
  font-family: var(--font-serif);
  font-size: 58px;
  color: var(--accent);
  opacity: 0.9;
}

.book-info h3 {
  margin: 0 0 4px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.35;
}
.book-info h3 a {
  color: var(--text);
}
.book-info h3 a:hover {
  color: var(--accent);
  text-decoration: none;
}

.book-meta {
  margin: 0 0 10px;
  color: var(--muted);
  font-size: 13px;
}

.book-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.book-actions {
  margin-top: auto;
}

/* ---------- Link "voltar" ---------- */

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 20px;
  color: var(--muted);
  font-size: 13.5px;
}
.back-link:hover {
  color: var(--accent);
  text-decoration: none;
}

/* ---------- Avatar de categoria (quadrado arredondado) ---------- */

.avatar-category {
  border-radius: 24px;
  background:
    radial-gradient(60px 80px at 50% 30%, rgba(216, 165, 82, 0.14), transparent 70%),
    linear-gradient(160deg, var(--surface-3), var(--surface-2));
}
.avatar-category span {
  font-size: 38px;
}

/* ---------- Hero do livro ---------- */

.book-hero {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 34px;
  align-items: start;
}

@media (max-width: 760px) {
  .book-hero {
    grid-template-columns: 1fr;
  }
  .hero-cover {
    max-width: 250px;
  }
}

.hero-cover {
  aspect-ratio: 2 / 3;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--border);
  background: var(--surface-3);
  box-shadow: var(--shadow);
}
.hero-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.hero-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.hero-body h1 {
  margin: 0 0 10px;
  font-size: 38px;
  line-height: 1.15;
  font-weight: 600;
}

.hero-author {
  margin: 0 0 22px;
  color: var(--muted);
  font-size: 15px;
}
.hero-author a {
  color: var(--accent);
  font-weight: 600;
}

.hero-actions {
  margin-bottom: 26px;
}

.hero-meta {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 14px 20px;
  margin: 0;
  padding-top: 20px;
  border-top: 1px solid var(--border-soft);
}

.hero-meta dt {
  margin-bottom: 4px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
}

.hero-meta dd {
  margin: 0;
  color: var(--text-soft);
  font-size: 14px;
  overflow-wrap: anywhere;
}
</style>
