<template>
  <div class="page">
    <main class="main">
      <h1>Cadastrar Transação</h1>

      <div class="form-card form-center">
        <form>
          <label>Descrição</label>
          <input placeholder="Ex: Supermercado, Transporte..." />

          <label>Valor</label>
          <input type="number" placeholder="Ex: 150.00" />

          <label>Data</label>
          <input type="date" />

          <label>Categoria</label>
          <select>
            <option disabled selected>Selecione</option>
            <option>Alimentação</option>
            <option>Transporte</option>
            <option>Educação</option>
            <option>Outros</option>
          </select>

          <button>Salvar</button>
        </form>
      </div>
    </main>
  </div>
</template>
