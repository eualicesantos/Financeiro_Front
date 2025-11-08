<template>
  <div>
    <h1>Dashboard</h1>

    <div class="card">
      <p><strong>Total de Entradas:</strong> R$ 1.200,00</p>
      <p><strong>Total de Saídas:</strong> R$ 800,00</p>
      <p><strong>Saldo:</strong> R$ 400,00</p>
    </div>

    <div class="card">
      <h3>Atalhos</h3>
      <ul class="atalhos-lista">
        <li><router-link to="/cadastro">Cadastrar Transação</router-link></li>
        <li><router-link to="/transacoes">Ver Transações</router-link></li>
        <li><router-link to="/relatorio">Relatório</router-link></li>
      </ul>
    </div>
  </div>
</template>
