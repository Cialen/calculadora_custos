const form = document.getElementById('cost-form');
const resultDiv = document.getElementById('result');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history-btn');

// Função para carregar histórico do LocalStorage
function loadHistory() {
  const history = JSON.parse(localStorage.getItem('costHistory')) || [];
  return history;
}

// Função para salvar histórico no LocalStorage
function saveHistory(history) {
  localStorage.setItem('costHistory', JSON.stringify(history));
}

// Função para renderizar histórico na tela
function renderHistory() {
  const history = loadHistory();
  historyList.innerHTML = '';

  if (history.length === 0) {
    historyList.innerHTML = '<li>Nenhum cálculo realizado ainda.</li>';
    return;
  }

  history.forEach((entry) => {
    const li = document.createElement('li');
    li.textContent = `${entry.date} - Custo Total: R$ ${entry.total.toFixed(2)} (Qtd: ${entry.quantity})`;
    historyList.appendChild(li);
  });
}

// Evento para limpar histórico
clearHistoryBtn.addEventListener('click', () => {
  localStorage.removeItem('costHistory');
  renderHistory();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Pegando valores
  const fixedCost = parseFloat(document.getElementById('fixed-cost').value);
  const variableCost = parseFloat(document.getElementById('variable-cost').value);
  const quantity = parseInt(document.getElementById('quantity').value);
  const additionalCost = parseFloat(document.getElementById('additional-cost').value);

  // Validação simples (já tem required e min no HTML, mas reforçando)
  if (fixedCost < 0 || variableCost < 0 || quantity < 0 || additionalCost < 0) {
    alert('Por favor, insira valores positivos.');
    return;
  }

  // Cálculo do custo total
  const totalCost = fixedCost + (variableCost * quantity) + additionalCost;

  // Mostrar resultado
  resultDiv.textContent = `Custo Total: R$ ${totalCost.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  // Salvar no histórico com data atual
  const now = new Date();
  const formattedDate = now.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

  const history = loadHistory();

  history.unshift({ 
    date: formattedDate, 
    total: totalCost, 
    quantity: quantity 
  });

  // Limitar histórico a 10 últimos registros
  if (history.length > 10) history.pop();

  saveHistory(history);
  renderHistory();
});

// Renderiza histórico ao carregar a página
renderHistory();
