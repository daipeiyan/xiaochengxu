import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router';
import './style.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
//去除谷歌浏览器的scroll、wheel等事件警告
(function () {
    if (typeof EventTarget !== "undefined") {
        let func = EventTarget.prototype.addEventListener;
        EventTarget.prototype.addEventListener = function (type, fn, capture) {
            this.func = func;
            if (typeof capture !== "boolean") {
                capture = capture || {};
                capture.passive = false;
            }
            this.func(type, fn, capture);
        };
    }
}());
router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token');
    if (!token && to.name != 'login') {
        next({ path: '/login' })
    } else if (token && to.name === 'login') {
        next({ path: '/home' })

    } else {
        next()
    }
});
const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
app.config.globalProperties.$message = ElMessage
app.config.globalProperties.$URL = import.meta.env.VITE_BASE_URL;
app.use(ElementPlus, {
    locale: zhCn,
}).use(router)
app.mount('#app')
