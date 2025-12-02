# NASA APOD Viewer

Projeto web simples para consumir a API **NASA APOD (Astronomy Picture of the Day)** e exibir, em uma página, a imagem ou vídeo do dia, com título, data e descrição.

## 🌌 Objetivo

- Consumir a API pública da NASA (APOD) usando JavaScript.
- Exibir dinamicamente o conteúdo retornado (imagem/vídeo, título, data e explicação).
- Servir a página por meio de um backend em PHP (`nasa.php`).

## 🧱 Estrutura do Projeto

- `index.html`  
  Página principal com a estrutura HTML que contém os elementos onde os dados da NASA serão exibidos (título, data, descrição e área de mídia).

- `app.js`  
  Script responsável por:
  - Fazer a requisição `fetch` para a rota da API APOD da NASA.  
  - Tratar a resposta em JSON.  
  - Preencher os elementos da página (`#titulo`, `#data`, `#description`, `#multimedia`) com os dados retornados.  
  - Exibir imagem ou vídeo dependendo do campo `media_type`.  
  - Exibir um alerta informando que o usuário está vendo informações da data atual. [file:51]

- `nasa.php`  
  Arquivo PHP usado como ponto de entrada no servidor (por exemplo, Apache/XAMPP), normalmente carregando o `index.html` e os scripts necessários. [file:52]

## 🔑 Funcionamento da API

No `app.js`, é definida uma constante com a **chave de API da NASA** e construída a rota:

const Nasa_API = 'SUA_CHAVE_AQUI';
const rota = https://api.nasa.gov/planetary/apod?api_key=${Nasa_API};

Em seguida:

- A página adiciona um listener no evento `load` da janela (`window.addEventListener("load", obterdados);`).
- A função `obterdados()` chama `fetch(rota)`, converte a resposta para JSON e passa o resultado para `mostrardados(resultado)`.
- A função `mostrardados` desestrutura o objeto retornado (`date, explanation, media_type, title, url`) e atualiza o DOM:
  - `#titulo` recebe o `title`.
  - `#data` recebe o `date`.
  - `#description` recebe a `explanation`.
  - `#multimedia` exibe:
    - Um `<iframe>` quando `media_type == 'video'`.
    - Uma `<img>` quando for imagem. [file:51]

## ▶️ Como Executar

1. Instale um servidor local com suporte a PHP (por exemplo, XAMPP, WampServer ou similar).
2. Coloque os arquivos `index.html`, `app.js` e `nasa.php` em uma pasta dentro do diretório do servidor (por exemplo, `htdocs/nasa-apod`).
3. Abra o `app.js` e troque a constante `Nasa_API` por uma chave válida obtida no site da NASA:
   - https://api.nasa.gov
4. Inicie o servidor e acesse no navegador:
   - `http://localhost/nasa-apod/nasa.php`
5. Aguarde o carregamento: a página exibirá a imagem ou vídeo astronômico do dia com título, data e explicação.

## 🚀 Possíveis Melhorias

- Permitir escolher uma data específica para buscar a APOD daquele dia (`&date=YYYY-MM-DD` na URL).
- Tratar erros de rede ou de chave inválida, exibindo mensagem amigável.
- Estilizar a página com CSS para uma experiência mais imersiva.
- Internacionalizar a interface (ex.: alternar entre português e inglês).

## 📄 Aviso

A chave da NASA é pessoal e possui limites de uso.  
Não compartilhe em repositórios públicos sem antes protegê-la (por exemplo, usando variáveis de ambiente ou backend intermediário).
