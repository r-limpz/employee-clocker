import { createApp } from 'vue'
import App from './App.vue'
import router from './router' 

const app = createApp(App)
app.use(router) // This links your index.ts routes
app.mount('#app')