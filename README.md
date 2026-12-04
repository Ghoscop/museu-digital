# Museu Interativo da Computação — Frontend

## 1. Sobre o projeto

O **Museu Interativo da Computação** é uma aplicação desenvolvida como parte de um Projeto Integrador, com o objetivo de apresentar a evolução da computação no mundo e no Brasil de maneira interativa e educativa.

A aplicação permite que os visitantes explorem conteúdos sobre diferentes áreas da computação, acompanhem a evolução tecnológica e participem de atividades interativas.

O projeto aborda cinco exposições temáticas:

- Aprendizagem de Máquina;
- IA Generativa;
- Nuvem e Inteligência Artificial;
- Dispositivos Móveis Inteligentes;
- Segurança da Informação e IA.

Link do Backend (API) - https://github.com/matheusaraujo00727/museu-digital-api.git

Além da apresentação dos conteúdos, o aplicativo possui recursos de navegação, histórico de interações e desafios relacionados aos temas das exposições.

## 2. Objetivos

- Apresentar a evolução da computação de forma interativa;
- Disponibilizar conteúdos educativos sobre diferentes áreas da tecnologia;
- Proporcionar uma experiência responsiva e acessível;
- Registrar as interações dos visitantes;
- Integrar o aplicativo a uma API REST para armazenamento dos dados.

## 3. Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| React Native | Desenvolvimento da interface |
| Expo SDK 52 | Ambiente de desenvolvimento e execução |
| TypeScript | Tipagem e organização do código |
| React Navigation | Navegação entre telas |
| AsyncStorage | Armazenamento local, quando utilizado |
| Expo Linear Gradient | Aplicação de gradientes na interface |
| Expo Vector Icons | Utilização de ícones |
| Fetch API | Comunicação com o backend |
| Git e GitHub | Controle de versão e hospedagem do código |

## 4. Estrutura do projeto

O frontend está organizado em componentes, telas e serviços, buscando facilitar a manutenção e a reutilização do código.

Entre as principais áreas estão:

- **Telas:** responsáveis pela apresentação das páginas e funcionalidades do aplicativo.
- **Componentes:** elementos reutilizáveis da interface.
- **Serviços:** responsáveis pela comunicação com a API e pelo registro das interações.
- **Assets:** imagens, ícones e demais recursos visuais utilizados no aplicativo.

## 5. Integração com o backend

O frontend possui integração com uma API REST desenvolvida separadamente utilizando Spring Boot.

A API é responsável por receber e armazenar os eventos de interação dos visitantes no banco de dados PostgreSQL.

Entre os eventos registrados estão:

- Visualização de telas;
- Abertura de exposições;
- Abertura de conteúdos;
- Respostas aos desafios;
- Conclusão de desafios.

Cada interação pode conter informações como identificador da sessão, tipo de evento, tela, data e horário, além de detalhes adicionais.

**Repositório do backend:**  
https://github.com/matheusaraujo00727/museu-digital-api

## 6. Como executar o projeto

### Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- Node.js;
- npm;
- Git;
- Expo Go compatível com o Expo SDK 52, caso a execução seja feita em um dispositivo Android.

### Clonar o repositório

```bash
git clone https://github.com/Ghoscop/museu-digital.git
```

Acesse a pasta do projeto:

```bash
cd museu-digital
```

### Instalar as dependências

```bash
npm install
```

### Executar no navegador

```bash
npx expo start --web
```

### Executar pelo Expo Go

Inicie o servidor:

```bash
npx expo start
```

Com o servidor iniciado, abra o Expo Go no celular e escaneie o QR Code apresentado no terminal ou na página do Expo.

É necessário que o celular e o computador estejam conectados à mesma rede local quando utilizado o modo LAN.

## 7. Configuração da API

Para que o aplicativo consiga registrar as interações, o backend também precisa estar em execução.

A API utiliza, localmente, o endereço:

```text
http://localhost:8080/api/interacoes
```

**Importante:** ao executar pelo Expo Go em um celular físico, o endereço `localhost` representa o próprio celular, e não o computador.

Nesse caso, é necessário configurar o endereço utilizando o IP local do computador na rede Wi-Fi, mantendo a porta `8080`.

Também é necessário garantir que o backend esteja configurado para aceitar conexões da rede local.

## 8. Controle de versão

O projeto utiliza Git para controle de versão e GitHub para hospedagem do código-fonte.

Repositório:

https://github.com/Ghoscop/museu-digital.git

A branch `dev` é utilizada para desenvolvimento e implementação de novas funcionalidades.

## 9. Integrantes

- [Nome completo do integrante 1]
- [Nome completo do integrante 2]
- [Nome completo do integrante 3]

## 10. Considerações finais

O frontend do Museu Interativo da Computação foi desenvolvido para proporcionar uma experiência educativa e interativa, permitindo que os visitantes conheçam diferentes áreas da computação por meio de exposições, conteúdos e desafios.

A integração com o backend possibilita o armazenamento das interações, contribuindo para o acompanhamento da utilização do aplicativo e para futuras melhorias na experiência dos visitantes.
