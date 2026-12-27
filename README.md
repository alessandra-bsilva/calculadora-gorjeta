# 🧾 Calculadora de Gorjetas

Aplicação web interativa desenvolvida para calcular o valor de gorjetas e o total de uma conta de restaurante com base na qualidade do atendimento, praticando manipulação do DOM, eventos em JavaScript e formatação monetária.

🔗 **Acesse o projeto online:** [Clique aqui para visualizar](https://alessandra-bsilva.github.io/calculadora-gorjeta/)

---

## ✨ Funcionalidades

- **Máscara de moeda automática:** Formata o valor digitado em tempo real para o padrão Real Brasileiro (`R$ 0,00`) enquanto o usuário digita.
- **Cálculo por nível de atendimento:** Calcula automaticamente a gorjeta e o valor final conforme a avaliação selecionada:
  - 🤩 **Excelente:** 20% de gorjeta
  - 😊 **Bom:** 10% de gorjeta
  - 😞 **Ruim:** 0% de gorjeta
- **Feedback visual dinâmico:** Atualiza o ícone de reação, o texto de avaliação e recalcula os valores instantaneamente ao trocar a opção no menu.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação semântica da interface.
- **CSS3:** Estilização, layout centralizado e responsividade.
- **JavaScript (ES6+):** Manipulação do DOM (`querySelector`), escuta de eventos (`input`, `change`, `click`), limpeza de strings com Expressões Regulares (`replace`) e formatação numérica (`Intl.NumberFormat`).

---

## 📂 Estrutura do Projeto

```text
calculadora-gorjeta/
├── assets/          # Logo e ícones de reação do atendimento
├── index.html       # Estrutura principal da página
├── style.css        # Estilização e layout
├── script.js        # Lógica de máscara, cálculo e troca visual
└── README.md        # Documentação do projeto
```

---

## 🚀 Como executar localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd calculadora-gorjeta
   ```
3. Abra o arquivo `index.html` no seu navegador ou execute com a extensão **Live Server** no VS Code.

---

## 👩‍💻 Autora

Desenvolvido por **Alessandra Silva** como projeto prático de fixação em JavaScript e construção de portfólio.

- GitHub: [@alessandra-bsilva](https://github.com/alessandra-bsilva)
