import { createApp } from 'vue'
import '@hackbuild/ui/styles.css'
import '@hackbuild/ui/shop.css'
import './site.css'
import App from './App.vue'
import { followLook } from './look'
import { router } from './router'

followLook()

createApp(App).use(router).mount('#app')
