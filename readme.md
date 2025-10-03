# Giroscópio Game 🎮

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

**Status do Projeto: ✔️ Concluído ✔️**

---

### Tabela de Conteúdos
* [📖 Sobre o Projeto](#-sobre-o-projeto)
* [✨ Funcionalidades](#-funcionalidades)
* [🛠️ Tecnologias Utilizadas](#️-tecnologias-utilizadas)
* [🚀 Como Executar o Projeto](#-como-executar-o-projeto)
* [📁 Estrutura de Arquivos](#-estrutura-de-arquivos)
* [✍️ Autor](#️-autor)

---

### 📖 Sobre o Projeto

Este projeto é um jogo mobile interativo desenvolvido para aprofundar os conhecimentos em **desenvolvimento com React Native e Expo**. O aplicativo utiliza o acelerômetro do dispositivo para controlar um jogador na tela, com o objetivo de coletar orbes que aparecem em posições aleatórias.

O foco foi aplicar conceitos importantes como a manipulação de sensores do hardware (`expo-sensors`), navegação entre telas com `expo-router`, gerenciamento de estado em tempo real (posição, placar, tempo) e a criação de uma interface de usuário responsiva e esteticamente agradável.

---

### ✨ Funcionalidades

- **Controle por Movimento:** O jogador é controlado pela inclinação do celular, utilizando os dados do acelerômetro.
- **Interface Neon Moderna:** Design com tema escuro e elementos brilhantes que criam um efeito "glow" para uma experiência visual imersiva.
- **Modos de Dificuldade:** O jogador pode escolher entre os modos "Fácil" e "Difícil", que alteram a velocidade, o tempo inicial e as regras do jogo.
- **Dificuldade Progressiva:** Conforme o jogador pontua, o jogo se torna mais desafiador, diminuindo o tamanho do alvo.
- **Sistema de Placar e Tempo:** Acompanhamento de pontos e um timer regressivo que adiciona segundos bônus a cada acerto.
- **Navegação Completa:** Telas de Início, Jogo e Fim de Jogo, com navegação gerenciada pelo `expo-router`.
- **Efeitos Visuais:** Uso de gradientes com `expo-linear-gradient` e sombras para criar uma interface rica e com maior profundidade.

---

### 🛠️ Tecnologias Utilizadas

O projeto foi construído com as seguintes ferramentas e bibliotecas:

| Ferramenta | Descrição |
|-----------|-----------|
| **React Native** | Framework para criar aplicativos nativos usando React. |
| **Expo** | Plataforma que acelera e simplifica o desenvolvimento em React Native. |
| **TypeScript** | Superset do JavaScript que adiciona tipagem estática ao projeto. |
| **Expo Router** | Sistema de roteamento baseado em arquivos para navegação entre telas. |
| **`expo-sensors`** | Módulo para acessar sensores do dispositivo, como o acelerômetro. |
| **`expo-linear-gradient`**| Para criar efeitos de gradiente nos botões. |
| **Flexbox** | Utilizado para criar layouts flexíveis e responsivos. |
| **StyleSheet API** | Usada para criar estilos otimizados e organizados. |


---

### 🚀 Como Executar o Projeto

Para rodar este projeto em seu ambiente local, siga os passos abaixo.

**Pré-requisitos:**
* **Node.js** instalado.
* **Git** instalado.
* **Expo Go** instalado no seu smartphone (Android ou iOS).

**Passos:**
1. Clone o repositório:
    ```bash
    git clone [https://github.com/Thimo08/giroscopio.git]
    ```
2. Navegue até a pasta do projeto:
    ```bash
    cd giroscopio-novo
    ```
3. Instale as dependências:
    ```bash
    npm install
    ```
4. Inicie o servidor do Expo (limpando o cache para garantir que tudo funcione bem):
    ```bash
    npx expo start --clear
    ```
5. Abra o aplicativo **Expo Go** no seu celular e escaneie o QR Code que apareceu no terminal.

---

### 📁 Estrutura de Arquivos

O código-fonte está organizado utilizando a estrutura do Expo Router:

```
giroscopio-novo/
├── assets/ 
│   └── ...            # Contém imagens e fontes do projeto
├── app/
│   ├── _layout.tsx    # Layout principal da navegação
│   ├── index.tsx      # Tela Inicial (Menu)
│   ├── game.tsx       # Tela principal do Jogo
│   └── gameover.tsx   # Tela de Fim de Jogo
└── ...                # Arquivos de configuração (package.json, app.json, etc.)
```

---

### ✍️ Autor

Feito por **Thimotio Jeronimo**.