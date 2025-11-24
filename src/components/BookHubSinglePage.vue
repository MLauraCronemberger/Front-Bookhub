<template>
  <v-app style="background-color: #1a1a2e;">
    <v-main>
      <v-container fluid style="max-width: 1000px; padding: 24px; height: 100%;">
        <!-- Header -->
        <div class="text-center mb-7">
          <div style="font-size: 36px; margin-bottom: 8px;">🌙</div>
          <h1 class="biblioteca-title">BOOKHUB</h1>
          <div class="title-divider"></div>
        </div>

        <!-- Grid Principal: Acervo e Notícias -->
        <v-row class="mb-6" no-gutters>
          <!-- Acervo -->
          <v-col cols="5" style="padding-right: 10px;">
            <div>
              <div class="d-flex justify-space-between align-center mb-4">
                <span class="section-label">ACERVO</span>
                <v-chip
                  small
                  label
                  class="buscas-chip"
                >
                  {{ totalBuscas }} BUSCAS
                </v-chip>
              </div>

              <div>
                <div
                  v-for="(livro, index) in livros"
                  :key="livro.livro_id"
                  class="livro-item"
                  :style="{ borderBottom: index < livros.length - 1 ? '1px solid #2d2d44' : 'none' }"
                >
                  <div class="livro-badge">{{ livro.livro_id }}</div>
                  <span class="livro-titulo">{{ livro.titulo }}</span>
                </div>
              </div>
            </div>
          </v-col>

          <!-- Painel de Notícias -->
          <v-col cols="7" style="padding-left: 10px;">
            <v-card
              elevation="0"
              class="noticias-card"
            >
              <v-card-text style="padding: 20px;">
                <p class="section-label mb-4">ÚLTIMAS NOTÍCIAS</p>
                
                <div
                  v-if="noticias.length === 0"
                  class="text-center py-10"
                  style="color: #666; font-size: 13px;"
                >
                  Nenhuma notícia disponível
                </div>

                <div
                  v-else
                  style="max-height: 320px; overflow-y: auto;"
                >
                  <v-card
                    v-for="(noticia, index) in noticias"
                    :key="index"
                    elevation="0"
                    class="noticia-item mb-3"
                    :style="{
                      borderColor: noticia.categoria === 'Adaptação' ? '#a78bfa' : '#f472b6'
                    }"
                  >
                    <v-card-text style="padding: 14px;">
                      <div class="d-flex justify-space-between align-center mb-2">
                        <v-chip
                          x-small
                          label
                          :color="noticia.categoria === 'Adaptação' ? '#a78bfa' : '#f472b6'"
                          dark
                          style="font-size: 10px; font-weight: 600; letter-spacing: 1px; height: 20px;"
                        >
                          {{ noticia.categoria === 'Adaptação' ? '🎬 ADAPTAÇÃO' : '✍️ AUTOR' }}
                        </v-chip>
                        <span style="color: #666; font-size: 11px;">#{{ noticia.livro_id }}</span>
                      </div>
                      <p class="noticia-tipo">
                        {{ noticia.categoria === 'Adaptação' ? noticia.tipo_adaptacao : noticia.tipo_noticia }}
                      </p>
                      <p class="noticia-subtitulo">{{ noticia.titulo || noticia.autor }}</p>
                      <p class="noticia-descricao">{{ noticia.descricao }}</p>
                    </v-card-text>
                  </v-card>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- Buscar Livro -->
        <v-card elevation="0" class="buscar-card">
          <v-card-text style="padding: 20px;">
            <p class="section-label mb-3">BUSCAR LIVRO</p>
            
            <div class="d-flex" style="gap: 12px;">
              <v-text-field
                v-model="inputId"
                placeholder="ID do livro"
                type="number"
                outlined
                dense
                hide-details
                dark
                class="buscar-input"
                style="flex: 1;"
                @keydown.enter="buscarLivro"
              ></v-text-field>
              
              <v-btn
                height="40"
                class="buscar-btn"
                style="min-width: 120px;"
                @click="buscarLivro"
              >
                Buscar
              </v-btn>
            </div>

            <!-- Detalhes do Livro Selecionado -->
            <div v-if="livroSelecionado" class="mt-6">
              <div class="livro-header mb-5">
                <h2 class="livro-nome">{{ livroSelecionado.dados_livro.titulo }}</h2>
                <span class="livro-genero">{{ livroSelecionado.dados_livro.genero.toUpperCase() }}</span>
              </div>

              <p class="livro-sinopse mb-5">{{ livroSelecionado.dados_livro.sinopse }}</p>

              <div class="d-flex mb-5" style="gap: 12px;">
                <v-card elevation="0" class="info-card text-center" style="flex: 1;">
                  <v-card-text style="padding: 12px;">
                    <p class="info-label">ANO</p>
                    <p class="info-valor" style="color: #f472b6;">
                      {{ livroSelecionado.dados_livro.ano_lancamento }}
                    </p>
                  </v-card-text>
                </v-card>
                
                <v-card elevation="0" class="info-card text-center" style="flex: 1;">
                  <v-card-text style="padding: 12px;">
                    <p class="info-label">IDIOMA</p>
                    <p class="info-valor-small" style="color: #a78bfa;">
                      {{ livroSelecionado.dados_livro.idioma_original }}
                    </p>
                  </v-card-text>
                </v-card>
              </div>

              <!-- Autor -->
              <v-card elevation="0" class="autor-card mb-4">
                <v-card-text style="padding: 16px;">
                  <p class="info-label mb-2">AUTOR</p>
                  <p class="autor-nome">{{ livroSelecionado.dados_autor.nome_autor }}</p>
                  <p class="autor-info">
                    {{ livroSelecionado.dados_autor.nacionalidade }} · {{ livroSelecionado.dados_autor.idade_autor }} anos
                  </p>
                  <div class="mt-3">
                    <v-chip
                      v-for="(obra, i) in livroSelecionado.dados_autor.obras_conhecidas"
                      :key="i"
                      x-small
                      label
                      class="mr-2 mb-2"
                      style="background: #2d2d44; color: #a0a0b4; font-size: 11px;"
                    >
                      {{ obra }}
                    </v-chip>
                  </div>
                </v-card-text>
              </v-card>

              <!-- Cadastro de Adaptações e Notícias -->
              <div class="d-flex" style="gap: 16px;">
                <!-- Cadastrar Adaptação -->
                <v-card elevation="0" class="cadastro-card adaptacao-card" style="flex: 1;">
                  <v-card-text style="padding: 14px;">
                    <p class="cadastro-label mb-3">🎬 CADASTRAR ADAPTAÇÃO</p>
                    
                    <v-text-field
                      v-model="novaAdaptacao.tipo"
                      placeholder="Tipo de adaptação"
                      outlined
                      dense
                      hide-details
                      dark
                      class="cadastro-input mb-2"
                      style="margin-bottom: 8px;"
                    ></v-text-field>

                    <v-textarea
                      v-model="novaAdaptacao.descricao"
                      placeholder="Descrição..."
                      outlined
                      dense
                      hide-details
                      dark
                      rows="3"
                      class="cadastro-input mb-2"
                      style="margin-bottom: 8px;"
                    ></v-textarea>

                    <v-btn
                      block
                      class="cadastro-btn-adaptacao"
                      height="40"
                      @click="adicionarAdaptacao"
                    >
                      Adicionar
                    </v-btn>
                  </v-card-text>
                </v-card>

                <!-- Cadastrar Notícia -->
                <v-card elevation="0" class="cadastro-card noticia-card" style="flex: 1;">
                  <v-card-text style="padding: 14px;">
                    <p class="cadastro-label-noticia mb-3">✍️ CADASTRAR NOTÍCIA DE AUTOR</p>
                    
                    <v-text-field
                      v-model="novaNoticia.tipo"
                      placeholder="Tipo de notícia"
                      outlined
                      dense
                      hide-details
                      dark
                      class="cadastro-input mb-2"
                      style="margin-bottom: 8px;"
                    ></v-text-field>

                    <v-textarea
                      v-model="novaNoticia.descricao"
                      placeholder="Descrição..."
                      outlined
                      dense
                      hide-details
                      dark
                      rows="3"
                      class="cadastro-input mb-2"
                      style="margin-bottom: 8px;"
                    ></v-textarea>

                    <v-btn
                      block
                      class="cadastro-btn-noticia"
                      height="40"
                      @click="adicionarNoticia"
                    >
                      Adicionar
                    </v-btn>
                  </v-card-text>
                </v-card>
              </div>
            </div>
          </v-card-text>
        </v-card>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import BookHubService from '../../service/BookHubService';

export default {
  name: 'BibliotecaMinimalista',
  
  data() {
    return {
      inputId: '',
      livroSelecionado: null,
      totalBuscas: 0,
      livros: [],
      noticias: [],
      novaAdaptacao: {
        tipo: '',
        descricao: ''
      },
      novaNoticia: {
        tipo: '',
        descricao: ''
      },
      loading: false,
      error: null
    };
  },

  mounted() {
    this.carregarDados();
  },

  methods: {
    async carregarDados() {
      this.loading = true;
      try {
        await Promise.all([
          this.carregarLivros(),
          this.carregarNoticias(),
          this.carregarTotalBuscas(),
        ]);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
        this.error = 'Erro ao carregar dados da biblioteca';
      } finally {
        this.loading = false;
      }
    },

    async carregarLivros() {
      try {
        const response = await BookHubService.buscarTodosLivros();
        
        // O endpoint /sync/all-livros retorna diretamente {livro_id, titulo}
        const livrosData = Array.isArray(response.data) ? response.data : [];
        
        this.livros = livrosData.map(livro => ({
          livro_id: livro.livro_id,
          titulo: livro.titulo
        }));
        
        console.log('Livros carregados:', this.livros.length);
      } catch (error) {
        console.error('Erro ao carregar livros:', error);
        throw error;
      }
    },

    async carregarNoticias() {
      try {
        const [adaptacoes, noticiasAutor] = await Promise.all([
          BookHubService.listarAdaptacoes(),
          BookHubService.listarNoticiasAutores()
        ]);

        const adaptacoesData = Array.isArray(adaptacoes.data) ? adaptacoes.data : [];
        const noticiasData = Array.isArray(noticiasAutor.data) ? noticiasAutor.data : [];

        const adaptacoesFormatadas = adaptacoesData.map(item => ({
          ...item,
          categoria: 'Adaptação'
        }));

        const noticiasFormatadas = noticiasData.map(item => ({
          ...item,
          categoria: 'Autor'
        }));

        // Combina e ordena por mais recentes primeiro
        this.noticias = [...adaptacoesFormatadas, ...noticiasFormatadas]
          .sort((a, b) => b.livro_id - a.livro_id);
          
        console.log('Notícias carregadas:', this.noticias.length);
      } catch (error) {
        console.error('Erro ao carregar notícias:', error);
        // Não propaga o erro para não bloquear o carregamento de outros dados
        this.noticias = [];
      }
    },

    async carregarTotalBuscas() {
      try {
        const response = await BookHubService.getContador();
        this.totalBuscas = response.data || 0;
      } catch (error) {
        console.error('Erro ao carregar contador:', error);
        this.totalBuscas = 0;
      }
    },

    async buscarLivro() {
      if (!this.inputId) {
        alert('Por favor, insira um ID válido');
        return;
      }
      
      this.loading = true;
      this.error = null;

      try {
        const response = await BookHubService.buscarInfosSincrona(this.inputId);
        this.livroSelecionado = response.data;
        
        // Atualiza o contador após busca bem-sucedida
        // await this.carregarTotalBuscas();
        
        this.limparFormularios();
      } catch (error) {
        console.error('Erro ao buscar livro:', error);
        
        if (error.response && error.response.status === 404) {
          alert(`Livro com ID ${this.inputId} não encontrado`);
        } else {
          alert('Erro ao buscar informações do livro');
        }
        
        this.livroSelecionado = null;
      } finally {
        this.loading = false;
      }
    },

    async adicionarAdaptacao() {
      if (!this.novaAdaptacao.tipo || !this.novaAdaptacao.descricao) {
        alert('Preencha todos os campos da adaptação');
        return;
      }

      if (!this.livroSelecionado) {
        alert('Selecione um livro primeiro');
        return;
      }

      this.loading = true;

      try {
        const adaptacao = {
          livro_id: this.livroSelecionado.livro_id,
          titulo: this.livroSelecionado.dados_livro.titulo,
          tipo_adaptacao: this.novaAdaptacao.tipo,
          descricao: this.novaAdaptacao.descricao
        };

        await BookHubService.criarAdaptacao(adaptacao);
        
        // Recarrega as notícias para exibir a nova adaptação
        // await this.carregarNoticias();
        
        // Limpa o formulário
        this.novaAdaptacao = { tipo: '', descricao: '' };
        
        alert('Adaptação cadastrada com sucesso!');
      } catch (error) {
        console.error('Erro ao adicionar adaptação:', error);
        alert('Erro ao cadastrar adaptação');
      } finally {
        this.loading = false;
      }
    },

    async adicionarNoticia() {
      if (!this.novaNoticia.tipo || !this.novaNoticia.descricao) {
        alert('Preencha todos os campos da notícia');
        return;
      }

      if (!this.livroSelecionado) {
        alert('Selecione um livro primeiro');
        return;
      }

      this.loading = true;

      try {
        const noticia = {
          livro_id: this.livroSelecionado.livro_id,
          autor: this.livroSelecionado.dados_autor.nome_autor,
          tipo_noticia: this.novaNoticia.tipo,
          descricao: this.novaNoticia.descricao
        };

        await BookHubService.criarNoticiaAutor(noticia);
        
        // Recarrega as notícias para exibir a nova notícia
        // await this.carregarNoticias();
        
        // Limpa o formulário
        this.novaNoticia = { tipo: '', descricao: '' };
        
        alert('Notícia cadastrada com sucesso!');
      } catch (error) {
        console.error('Erro ao adicionar notícia:', error);
        alert('Erro ao cadastrar notícia');
      } finally {
        this.loading = false;
      }
    },

    limparFormularios() {
      this.novaAdaptacao = { tipo: '', descricao: '' };
      this.novaNoticia = { tipo: '', descricao: '' };
    }
  }
};
</script>

<style scoped>
/* Título */
.biblioteca-title {
  color: #eee;
  font-size: 24px;
  font-weight: 300;
  letter-spacing: 4px;
  margin: 0;
}

.title-divider {
  width: 40px;
  height: 2px;
  background: linear-gradient(90deg, #a78bfa, #f472b6);
  margin: 12px auto;
}

/* Labels de seção */
.section-label {
  color: #888;
  font-size: 12px;
  letter-spacing: 2px;
  margin: 0;
  font-family: 'Segoe UI', sans-serif;
}

/* Chip de buscas */
.buscas-chip {
  background: linear-gradient(135deg, #a78bfa, #f472b6) !important;
  color: white !important;
  font-weight: 600;
  font-size: 11px;
  padding: 4px 12px !important;
  height: 24px !important;
}

/* Livros do acervo */
.livro-item {
  display: flex;
  align-items: center;
  padding: 14px 0;
}

.livro-badge {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: linear-gradient(135deg, #a78bfa, #f472b6);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 13px;
  font-weight: 600;
  margin-right: 16px;
  flex-shrink: 0;
}

.livro-titulo {
  color: #c4c4d4;
  font-size: 15px;
  font-weight: 300;
  font-family: 'Segoe UI', sans-serif;
}

/* Card de notícias */
.noticias-card {
  background: #16162a !important;
  border-radius: 16px !important;
  border: 1px solid #2d2d44 !important;
  height: 100%;
}

.noticia-item {
  background: #1a1a2e !important;
  border-radius: 12px !important;
  border: 1px solid;
}

.noticia-tipo {
  color: #e0e0e0;
  font-weight: 500;
  font-size: 13px;
  margin-bottom: 6px;
  margin-top: 0;
}

.noticia-subtitulo {
  color: #a0a0b4;
  font-size: 12px;
  margin-bottom: 6px;
  margin-top: 0;
}

.noticia-descricao {
  color: #888;
  font-size: 11px;
  line-height: 1.5;
  margin: 0;
}

/* Card de busca */
.buscar-card {
  background: #16162a !important;
  border-radius: 16px !important;
  border: 1px solid #2d2d44 !important;
}

.buscar-input >>> .v-input__control {
  background: #1a1a2e !important;
  border-radius: 10px !important;
}

.buscar-input >>> .v-text-field__details {
  display: none;
}

.buscar-input >>> input {
  color: #eee !important;
  font-size: 14px;
}

.buscar-input >>> fieldset {
  border-color: #3d3d54 !important;
}

.buscar-btn {
  background: linear-gradient(135deg, #a78bfa, #f472b6) !important;
  color: white !important;
  font-weight: 500;
  font-size: 14px;
  text-transform: none;
  border-radius: 10px;
  letter-spacing: 0;
}

/* Detalhes do livro */
.livro-header {
  border-left: 3px solid #a78bfa;
  padding-left: 16px;
}

.livro-nome {
  color: #f0f0f0;
  font-size: 20px;
  font-weight: 400;
  margin: 0 0 8px;
  font-family: 'Segoe UI', sans-serif;
}

.livro-genero {
  color: #a78bfa;
  font-size: 12px;
  letter-spacing: 1px;
}

.livro-sinopse {
  color: #a0a0b4;
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
  font-family: 'Segoe UI', sans-serif;
}

/* Cards de info */
.info-card {
  background: #1a1a2e !important;
  border-radius: 10px !important;
}

.info-label {
  color: #666;
  font-size: 10px;
  letter-spacing: 1px;
  margin-bottom: 4px;
  margin-top: 0;
}

.info-valor {
  font-size: 18px;
  font-weight: 300;
  margin: 0;
}

.info-valor-small {
  font-size: 14px;
  font-weight: 300;
  margin: 0;
}

/* Card do autor */
.autor-card {
  background: #1a1a2e !important;
  border-radius: 12px !important;
}

.autor-nome {
  color: #eee;
  font-size: 16px;
  margin: 0 0 4px;
  font-family: 'Segoe UI', sans-serif;
}

.autor-info {
  color: #888;
  font-size: 13px;
  margin: 0;
}

/* Cards de cadastro */
.cadastro-card {
  border-radius: 12px !important;
  background: #1a1a2e !important;
}

.adaptacao-card {
  border: 1px solid #a78bfa !important;
}

.noticia-card {
  border: 1px solid #f472b6 !important;
}

.cadastro-label {
  color: #a78bfa;
  font-size: 11px;
  letter-spacing: 1px;
  margin: 0;
}

.cadastro-label-noticia {
  color: #f472b6;
  font-size: 11px;
  letter-spacing: 1px;
  margin: 0;
}

.cadastro-input >>> .v-input__control {
  background: #16162a !important;
  border-radius: 8px !important;
}

.cadastro-input >>> .v-text-field__details {
  display: none;
}

.cadastro-input >>> input,
.cadastro-input >>> textarea {
  color: #eee !important;
  font-size: 12px;
}

.cadastro-input >>> fieldset {
  border-color: #3d3d54 !important;
}

.cadastro-btn-adaptacao {
  background: #a78bfa !important;
  color: white !important;
  font-weight: 500;
  font-size: 12px;
  text-transform: none;
  border-radius: 8px;
  letter-spacing: 0;
}

.cadastro-btn-noticia {
  background: #f472b6 !important;
  color: white !important;
  font-weight: 500;
  font-size: 12px;
  text-transform: none;
  border-radius: 8px;
  letter-spacing: 0;
}
</style>