<script setup lang="ts">
import { Link, router } from '@inertiajs/vue3'
import AppLayout from '../../layouts/AppLayout.vue'
import type { Book } from '../../types'

defineProps<{
  books: Book[]
}>()

function destroy(book: Book) {
  if (confirm(`Deseja realmente excluir o livro "${book.title}"?`)) {
    router.delete(`/books/${book.slug}`)
  }
}
</script>

<template>
  <div class="page">
    <div class="page-header">
      <div>
        <h1>Acervo</h1>
        <p class="page-subtitle">
          {{ books.length }} {{ books.length === 1 ? 'livro' : 'livros' }} na biblioteca
        </p>
      </div>

      <Link href="/books/new" class="btn"> + Novo livro </Link>
    </div>

    <div v-if="books.length === 0" class="empty">
      Nenhum livro cadastrado ainda. Que tal adicionar o primeiro?
    </div>

    <div v-else class="book-grid">
      <article v-for="book in books" :key="book.id" class="book-card">
        <Link :href="`/books/${book.slug}`" class="book-cover">
          <img
            v-if="book.coverPath"
            :src="`/uploads/${book.coverPath}`"
            :alt="`Capa de ${book.title}`"
          />
          <div v-else class="book-cover-fallback">
            <span>{{ book.title.charAt(0) }}</span>
          </div>
        </Link>

        <div class="book-info">
          <h3>
            <Link :href="`/books/${book.slug}`">{{ book.title }}</Link>
          </h3>
          <p class="book-meta">
            {{ book.author?.name ?? 'Autor desconhecido' }}
            <template v-if="book.publicationYear"> · {{ book.publicationYear }}</template>
          </p>
          <div class="book-tags">
            <span v-if="book.isPublished" class="badge success">Publicado</span>
            <span v-else class="badge warning">Rascunho</span>
            <span class="tag">{{ book.category?.name ?? 'Sem categoria' }}</span>
          </div>
        </div>

        <div class="actions book-actions">
          <Link :href="`/books/${book.slug}`" class="btn btn-secondary btn-small"> Ver </Link>
          <Link :href="`/books/${book.slug}/edit`" class="btn btn-secondary btn-small">
            Editar
          </Link>
          <button class="btn btn-danger btn-small" @click="destroy(book)">Excluir</button>
        </div>
      </article>
    </div>
  </div>
</template>
