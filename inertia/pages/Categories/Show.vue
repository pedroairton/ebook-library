<script setup lang="ts">
import { Link, router } from '@inertiajs/vue3'
import AppLayout from '../../layouts/AppLayout.vue'
import type { Category } from '../../types'

const props = defineProps<{
  category: Category
}>()

const booksCount = props.category.books?.length ?? 0

function destroy(category: Category) {
  if (confirm(`Deseja realmente excluir a categoria "${category.name}"?`)) {
    router.delete(`/categories/${category.slug}`)
  }
}
</script>

<template>
  <div class="page">
    <Link href="/categories" class="back-link"> ← Voltar às categorias </Link>

    <div class="profile-header">
      <div class="avatar avatar-category">
        <span>{{ props.category.name.charAt(0) }}</span>
      </div>

      <div class="profile-info">
        <h1>{{ props.category.name }}</h1>
        <p class="page-subtitle">
          {{ booksCount }} {{ booksCount === 1 ? 'livro' : 'livros' }} nesta categoria
        </p>
      </div>

      <div class="actions">
        <Link :href="`/categories/${props.category.slug}/edit`" class="btn"> Editar </Link>
        <button class="btn btn-danger" @click="destroy(props.category)">Excluir</button>
      </div>
    </div>

    <div v-if="props.category.description" class="description-block">
      {{ props.category.description }}
    </div>
    <div v-else class="empty">Esta categoria ainda não possui descrição.</div>

    <hr />

    <div class="page-header">
      <h2 class="section-title">Livros desta categoria</h2>
    </div>

    <div v-if="booksCount === 0" class="empty">Nenhum livro cadastrado nesta categoria.</div>

    <table v-else class="table">
      <thead>
        <tr>
          <th>Título</th>
          <th>Status</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="book in props.category.books" :key="book.id">
          <td>{{ book.title }}</td>
          <td>
            <span v-if="book.isPublished" class="badge success">Publicado</span>
            <span v-else class="badge warning">Rascunho</span>
          </td>
          <td>
            <Link :href="`/books/${book.slug}`" class="btn btn-secondary btn-small">
              Ver livro
            </Link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
