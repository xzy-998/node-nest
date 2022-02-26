import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import '@/assets/all.css'

// 用于设置 rem 基准值
import 'amfe-flexible'

// js文件配置版rem适配解决方案
// import '@/utils/flexible'

Vue.use(ElementUI);
// 注册使用 Vant 组件库
Vue.use(Vant)
Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
