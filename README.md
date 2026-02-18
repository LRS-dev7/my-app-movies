# App para salvar filmes

## 📌 Descrição

Aplicação desenvolvida com **Meteor, React e MongoDB** para busca e gerenciamento de filmes utilizando uma API (TMDB).

Atualmente o sistema consome dados da API TMDB e exibe as informações dos filmes requisitados.

Como próximos passos, o projeto incluirá:

- Funcionalidade para salvar filmes vindos da API como favoritos no banco de dados
- Listagem dos filmes salvos como favoritos
- Desfavoritar filmes

O principal objetivo do projeto é aprofundar conhecimentos práticos na stack **JavaScript, Meteor, React e MongoDB**, aplicando conceitos como:

- Consumo de API externa
- Persistência de dados
- Operações CRUD
- Organização de collections
- Métodos e publicações no Meteor

> ⚠️ Projeto em desenvolvimento com foco educacional.

---

## ⚙️ Instrução de instalação

**Para instalação do meteor execute a linha de comando abaixo:**

```bash
npx meteor  
```

Para mais informações acesse: [Meteor](https://docs.meteor.com/about/install.html)

---

## 🔐 Configuração da API (Obrigatório)

### Etapas
- Acesse [TMDB](https://www.themoviedb.org/) para criar conta
- Documentação para gerar API Key em [API Key](https://developer.themoviedb.org/docs/getting-started)
- Renomeie o arquivo `settings.example.json` para `settings.json`
- Agora coloque sua chave no arquivo `settings.json`
```json
{
  "private": {
    "TMDB_API_KEY": "your_api_key_here"
  }
}
```
---

## 🚀 Como Executar o Projeto

- Entre no diretório do projeto
- Execute o comando abaixo para executar o projeto
```bash
meteor run --settings settings.json
```
- Abra localhost:3000
