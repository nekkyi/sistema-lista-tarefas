const api = 'http://localhost:3000/tarefas';

async function carregar() {
  const res = await fetch(api);
  const tarefas = await res.json();

  const lista = document.getElementById('lista');
  lista.innerHTML = '';

  let soma = 0;

  tarefas.forEach(t => {
    soma += t.custo;

    const tr = document.createElement('tr');
    if (t.custo >= 1000) tr.classList.add('caro');

    tr.innerHTML = `
    <td>${t.nome}</td>
    <td>R$ ${t.custo.toFixed(2)}</td>
    <td>${t.data_limite.split('-').reverse().join('/')}</td>
    <td>
        <button onclick="editar(${t.id}, '${t.nome}', ${t.custo}, '${t.data_limite}')">✏️</button>
        <button onclick="mover(${t.id}, 'subir')">⬆️</button>
        <button onclick="mover(${t.id}, 'descer')">⬇️</button>
        <button onclick="excluir(${t.id})">🗑️</button>
    </td>
    `;

    lista.appendChild(tr);
  });

  document.getElementById('total').innerText =
    `Total: R$ ${soma.toFixed(2)}`;
}

document.getElementById('form').onsubmit = async e => {
  e.preventDefault();

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const dataSelecionada = new Date(data.value);

  if (dataSelecionada < hoje) {
    alert('A data limite não pode ser no passado.');
    return;
  }

  await fetch(api, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nome: nome.value,
      custo: Number(custo.value),
      data_limite: data.value
    })
  });

  e.target.reset();
  carregar();
};

async function excluir(id) {
  if (confirm('Deseja excluir esta tarefa?')) {
    await fetch(`${api}/${id}`, { method: 'DELETE' });
    carregar();
  }
}

async function mover(id, direcao) {
  await fetch(`${api}/${id}/mover/${direcao}`, { method: 'PUT' });
  carregar();
}

async function editar(id, nomeAtual, custoAtual, dataAtual) {
  const nome = prompt('Novo nome da tarefa:', nomeAtual);
  if (!nome) return alert('Nome é obrigatório');

  const custo = prompt('Novo custo:', custoAtual);
  if (custo === null || custo === '' || Number(custo) < 0)
    return alert('Custo inválido');

  const data = prompt('Nova data limite (AAAA-MM-DD):', dataAtual);
  if (!data) return alert('Data é obrigatória');

   const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const dataSelecionada = new Date(data);
    if (dataSelecionada < hoje) {
    return alert('A data limite não pode ser no passado.');
    }


  const res = await fetch(`${api}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nome,
      custo: Number(custo),
      data_limite: data
    })
  });

  if (!res.ok) {
    alert('Erro ao editar. Verifique se o nome já existe.');
    return;
  }

  carregar();
}

carregar();