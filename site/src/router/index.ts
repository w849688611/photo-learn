import { createRouter, createWebHashHistory } from 'vue-router'
import LibraryPage from '../pages/LibraryPage.vue'
import DetailPage from '../pages/DetailPage.vue'
import PracticePage from '../pages/PracticePage.vue'

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'library', component: LibraryPage },
    { path: '/item/:id', name: 'detail', component: DetailPage, props: true },
    { path: '/practice/:id', name: 'practice', component: PracticePage, props: true },
  ],
})
