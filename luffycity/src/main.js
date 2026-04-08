import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// 把自己定义的global.css 引入
import './assets/css/global.css'
// 导入自定义配置
import settings from './assets/js/settings'
Vue.prototype.$settings = settings;

// axios的配置
import axios from 'axios'
Vue.prototype.$axios = axios;

// vue-core-video-player播放器
import VueCoreVideoPlayer from 'vue-core-video-player'
// Vue.use(VueCoreVideoPlayer)
Vue.use(VueCoreVideoPlayer, {
  lang: 'zh-CN'
})

// elementui的配置
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
Vue.use(ElementUI);



// vue-cookies的配置
import cookies from 'vue-cookies'
Vue.prototype.$cookies = cookies;


Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
