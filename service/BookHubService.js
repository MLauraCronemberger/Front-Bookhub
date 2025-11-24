import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080"
});

class BookHubService {
  // GET /sync/all-livros
  buscarTodosLivros() {
    return api.get("/sync/all-livros");
  }

  // GET /sync/infos-livro/{livro_id}
  buscarInfosSincrona(livro_id) {
    return api.get(`/sync/infos-livro/${livro_id}`);
  }

    criarAdaptacao(novaAdaptacao) {
    return api.post("/async/nova-adaptacao", novaAdaptacao);
  }

  // GET /async/todas-adaptacoes-registradas
  listarAdaptacoes() {
    return api.get("/async/todas-adaptacoes-registradas");
  }

  // POST /async/nova-noticia-autor
  criarNoticiaAutor(novaNoticia) {
    return api.post("/async/nova-noticia-autor", novaNoticia);
  }

  // GET /async/todas-noticias-registradas
  listarNoticiasAutores() {
    return api.get("/async/todas-noticias-registradas");
  }

  // GET /async/contador
  getContador() {
    return api.get("/async/contador");
  }

}

export default new BookHubService();