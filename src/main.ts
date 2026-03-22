import { createApp } from 'vue'
import { createBootstrap } from 'bootstrap-vue-next' // 1. Import the plugin
import { BootstrapIconsPlugin } from 'bootstrap-icons-vue'

// 2. Import Bootstrap and BootstrapVueNext CSS
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue-next/dist/bootstrap-vue-next.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)
app.use(createBootstrap()) // 3. Register the plugin
app.use(BootstrapIconsPlugin)
app.mount('#app')