import { createRouter, createWebHashHistory } from 'vue-router';
const router = createRouter({
    history: createWebHashHistory(),
    routes: [
        {
            path: '/',
            redirect: '/login'
        },
        {
            path: '/login',
            name: 'login',
            component: () => import('@/views/login/index.vue')
        },
        {
            path: '/layout',
            name: 'layout',
            component: () => import('@/layout/index.vue'),
            children: [
                {
                    path: '/home',
                    name: 'home',
                    component: () => import('@/views/home/index.vue'),
                    meta: { title: '首页' }
                },
                {
                    path: '/user',
                    name: 'user',
                    component: () => import('@/views/user/index.vue'),
                    meta: { title: '用户管理' }
                },
                {
                    path: '/carousel',
                    name: 'carousel',
                    component: () => import('@/views/carousel/index.vue'),
                    meta: { title: '轮播图管理' }
                },
                {
                    path: '/announcement',
                    name: 'announcement',
                    component: () => import('@/views/announcement/index.vue'),
                    meta: { title: '公告管理' }
                },
                {
                    path: '/college/category',
                    name: 'collegeCategory',
                    component: () => import('@/views/collegeCategory/index.vue'),
                    meta: { title: '学院管理' }
                },
                {
                    path: '/club',
                    name: 'club',
                    component: () => import('@/views/club/index.vue'),
                    meta: { title: '部门管理' }
                },
                {
                    path: '/activity',
                    name: 'activity',
                    component: () => import('@/views/activity/index.vue'),
                    meta: { title: '活动管理' }
                },
                {
                    path: '/news',
                    name: 'news',
                    component: () => import('@/views/news/index.vue'),
                    meta: { title: '动态管理' }
                },
                {
                    path: '/feedback',
                    name: 'feedback',
                    component: () => import('@/views/feedback/index.vue'),
                    meta: { title: '反馈管理' }
                },
                {
                    path: '/post',
                    name: 'post',
                    component: () => import('@/views/post/index.vue'),
                    meta: { title: '帖子管理' }
                },
                {
                    path: '/postComment',
                    name: 'postComment',
                    component: () => import('@/views/postComment/index.vue'),
                    meta: { title: '帖子评论管理' }
                }
            ]
        },
    ]
})

export default router;