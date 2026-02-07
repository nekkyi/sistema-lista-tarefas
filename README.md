
# 📋 Sistema de Lista de Tarefas

Aplicação web desenvolvida como projeto prático para avaliação técnica, com o objetivo de implementar um sistema simples de **cadastro e gerenciamento de tarefas**, seguindo rigorosamente a especificação proposta.

O foco principal do projeto é o **funcionamento correto**, organização do código e atendimento aos requisitos funcionais, e não a estética da interface.


## 🚀 Funcionalidades

* Listagem de tarefas ordenadas pela ordem de apresentação
* Inclusão de novas tarefas
* Edição de tarefas existentes
* Exclusão de tarefas com confirmação
* Reordenação das tarefas (subir e descer)
* Destaque visual para tarefas com custo maior ou igual a R$ 1.000,00
* Exibição do somatório total dos custos das tarefas
* Persistência de dados em banco de dados


## 🗃️ Estrutura da Base de Dados

Tabela: **tarefas**

Campos:

* **id**: identificador da tarefa (chave primária, auto incremento)
* **nome**: nome da tarefa (obrigatório e único)
* **custo**: valor monetário da tarefa (valor maior ou igual a zero)
* **data_limite**: data limite da tarefa (formato DD/MM/AAAA)
* **ordem**: número que define a ordem de apresentação das tarefas


## 🛠️ Tecnologias Utilizadas

### Front-end

* HTML5
* CSS3
* JavaScript (Vanilla)

### Back-end

* Node.js
* Express

### Banco de Dados

* SQLite


## 📂 Estrutura do Projeto

lista-tarefas-web/
│
├── backend/
│   ├── database.db
│   ├── db.js
│   ├── routes.js
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── package.json
└── README.md
```

## ▶️ Como Executar o Projeto Localmente

### 1. Clonar o repositório

```bash
git clone <URL_DO_REPOSITORIO>
```

### 2. Instalar as dependências

Na raiz do projeto:

```bash
npm install
```

### 3. Iniciar o servidor

```bash
node backend/server.js
```

O backend será iniciado em:

```
http://localhost:3000
```

### 4. Executar o Front-end

Abra o arquivo `frontend/index.html` diretamente no navegador **ou** utilize a extensão **Live Server** do VS Code.

---

## 🔎 Regras de Negócio Implementadas

* Não é permitido cadastrar duas tarefas com o mesmo nome
* O custo da tarefa deve ser maior ou igual a zero
* A data limite deve ser uma data válida
* A ordem de apresentação é controlada pela aplicação
* A primeira tarefa não pode subir e a última não pode descer


## 📝 Observações

* O projeto foi desenvolvido seguindo estritamente o enunciado proposto
* Não foram implementadas funcionalidades extras além das especificadas
* As validações de usabilidade foram realizadas no front-end


## 👩‍💻 Autora

Gabriela de Souza Petersen
Estudante de Ciência da Computação

