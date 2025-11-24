import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// 1. Importar os estilos e funções do Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// 2. Criar a instância do Vuetify
const vuetify = createVuetify({
  components,
  directives,
})

// 3. Criar a aplicação Vue
const app = createApp(App)

// 4. Dizer para a aplicação usar o Vuetify antes de montar
app.use(vuetify)

app.mount('#app')