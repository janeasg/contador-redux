# ⚛️ Projeto React com Vite

Este projeto é uma aplicação simples criada com **React** utilizando o **Vite**, com o objetivo de demonstrar o funcionamento básico de componentes, estado (`useState`) e interação com o usuário.

---

## 🚀 Funcionalidades

* 🔢 Contador interativo
* ⚡ Atualização em tempo real (Hot Module Replacement - HMR)
* 🖼️ Uso de imagens (React, Vite e imagem personalizada)
* 🌐 Links para documentação oficial

---

## 🛠️ Tecnologias utilizadas

* ⚛️ React
* ⚡ Vite
* 🟨 JavaScript (ES6+)
* 🎨 CSS

---

## 📸 Interface do projeto

A aplicação possui:

* Uma seção principal com imagens (React, Vite e uma imagem base)
* Um título "Get started"
* Um botão contador que aumenta o valor ao clicar
* Seções com links para documentação e redes sociais

---

## 🧠 Como funciona o contador

O contador é controlado pelo hook `useState`:

```jsx
const [count, setCount] = useState(0);
```

Ao clicar no botão:

```jsx
onClick={() => setCount((count) => count + 1)}
```

O valor é incrementado automaticamente.

---

## 📂 Estrutura do projeto

```
src/
 ├── assets/
 │   ├── react.svg
 │   ├── vite.svg
 │   └── hero.png
 ├── App.jsx
 ├── App.css
 └── main.jsx
```

---

## ▶️ Como executar o projeto

1. Clone o repositório:

```
git clone https://github.com/seu-usuario/seu-repositorio.git
```

2. Acesse a pasta:

```
cd seu-repositorio
```

3. Instale as dependências:

```
npm install
```

4. Execute o projeto:

```
npm run dev
```

5. Abra no navegador:

```
http://localhost:5173/
```

---

## 🎯 Objetivo do projeto

Este projeto foi desenvolvido para praticar:

* Criação de projetos com Vite
* Uso do React e hooks (`useState`)
* Manipulação de eventos
* Estrutura de componentes
* Importação de imagens no React

---

## 💡 Melhorias futuras

* 🎨 Melhorar o design com Tailwind CSS
* ➕ Adicionar mais interações
* 📱 Tornar responsivo
* 🔢 Criar novos componentes

---

## 👩‍💻 Autora

Jane Guimarães
Estudante de Desenvolvimento Web 🚀

---

## 📌 Observação

Este projeto é ideal para iniciantes que estão começando no React e desejam entender como funciona um contador interativo com Vite.

---
