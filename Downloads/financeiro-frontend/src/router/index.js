import { createRouter, createWebHistory } from 'vue-router'

import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import Cadastro from '../views/Cadastro.vue'
import Transacoes from '../views/Transacoes.vue'
import Relatorio from '../views/Relatorio.vue'

const routes = [
  { path: '/', component: Login },
  { path: '/dashboard', component: Dashboard },
  { path: '/cadastro', component: Cadastro },
  { path: '/transacoes', component: Transacoes },
  { path: '/relatorio', component: Relatorio }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
