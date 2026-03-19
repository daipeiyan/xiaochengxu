<template>
    <el-container>
        <el-aside style="width: auto;">
            <el-menu :default-active="path" class="el-menu-vertical-demo" unique-opened :collapse="isCollapse"
                @select="handleSelect" background-color="#3AA6B9" active-text-color="#ffd04b" text-color="#fff">
                <div class="logo-box" style="">
                    <img alt="" src="@/assets/logo-1.png" class="logo">
                    <div v-if="!isCollapse" class="name">活动管理系统</div>
                </div>
                <el-menu-item index="/home">
                    <el-icon>
                        <House />
                    </el-icon>
                    <template #title>首页</template>
                </el-menu-item>
                <el-menu-item index="/college/category" v-if="role == 1">
                    <el-icon>
                        <Menu />
                    </el-icon>
                    <template #title>学院管理</template>
                </el-menu-item>
                <el-menu-item index="/user" v-if="role == 1">
                    <el-icon>
                        <User />
                    </el-icon>
                    <template #title>用户管理</template>
                </el-menu-item>
                <el-menu-item index="/announcement" v-if="role == 1">
                    <el-icon>
                        <Help />
                    </el-icon>
                    <template #title>公告管理</template>
                </el-menu-item>
                <el-menu-item index="/carousel" v-if="role == 1">
                    <el-icon>
                        <Help />
                    </el-icon>
                    <template #title>轮播图管理</template>
                </el-menu-item>

                <el-menu-item index="/club">
                    <el-icon>
                        <Bicycle />
                    </el-icon>
                    <template #title>部门管理</template>
                </el-menu-item>
                <el-menu-item index="/activity">
                    <el-icon>
                        <Guide />
                    </el-icon>
                    <template #title>活动管理</template>
                </el-menu-item>
                <el-menu-item index="/news">
                    <el-icon>
                        <Orange />
                    </el-icon>
                    <template #title>动态管理</template>
                </el-menu-item>
                <el-menu-item index="/feedback" v-if="role == 1">
                    <el-icon>
                        <Phone />
                    </el-icon>
                    <template #title>反馈管理</template>
                </el-menu-item>
                <el-menu-item index="/post" v-if="role == 1">
                    <el-icon>
                        <Sunset />
                    </el-icon>
                    <template #title>圈子管理</template>
                </el-menu-item>
                <el-menu-item index="/postComment" v-if="role == 1">
                    <el-icon>
                        <PartlyCloudy />
                    </el-icon>
                    <template #title>圈子评论管理</template>
                </el-menu-item>
            </el-menu>
        </el-aside>
        <el-container>
            <el-header style="height: 50px;border-bottom: 1px solid #dcdfe6;">
                <div class="top">
                    <div style="cursor: pointer;">
                        <el-icon :size="18" @click="handleCollapse">
                            <Expand v-if="isCollapse" />
                            <Fold v-else />
                        </el-icon>
                    </div>
                    <div class="top-right">
                        <el-dropdown>
                            <span class="box">
                                <el-icon :size="18">
                                    <UserFilled />
                                </el-icon>
                                {{ username }}
                                <el-icon><arrow-down /></el-icon>
                            </span>
                            <template #dropdown>
                                <el-dropdown-menu>
                                    <el-dropdown-item @click="openDialog">修改密码</el-dropdown-item>
                                    <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
                                </el-dropdown-menu>
                            </template>
                        </el-dropdown>
                    </div>
                </div>
            </el-header>
            <el-main class="main" :style="{ height: maxHeight }">
                <router-view />
            </el-main>
        </el-container>
    </el-container>
    <!-- 修改密码弹窗 -->
    <el-dialog v-model="dialogVisible" title="修改密码" width="400">
        <el-input v-model="password" placeholder="请输入密码" clearable style="width: 100%;" type="password" show-password />
        <el-input v-model="confirmPassword" placeholder="确认密码" clearable style="width: 100%;margin-top: 10px;"
            type="password" show-password />
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="closeDialog">取消</el-button>
                <el-button type="primary" @click="handleConfirm">
                    确定
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from "element-plus";
import { edit } from '@/api/admin';
import { edit as userEdit } from '@/api/user.js';
const username = JSON.parse(localStorage.getItem('userInfo')).username;
const role = localStorage.getItem('role');
const route = useRoute();
const router = useRouter();
const isCollapse = ref(false);
const path = route.path;
const handleCollapse = () => {
    isCollapse.value = !isCollapse.value;
};
const handleSelect = (key) => {
    if (route.path != key) {
        router.push(key)
    }
};
const logout = () => {
    localStorage.clear();
    router.replace('/login')
};
const dialogVisible = ref(false);
const password = ref('');
const confirmPassword = ref('');
// 打开弹窗
const openDialog = (id) => {
    dialogVisible.value = true;
};
// 关闭弹窗
const closeDialog = () => {
    dialogVisible.value = false;
    password.value = '';
    confirmPassword.value = '';
};
const handleConfirm = async () => {
    console.log(password.value, confirmPassword.value);
    if (!password.value) {
        return
    };
    if (password.value != confirmPassword.value) {
        ElMessage.error('两次密码不一致');
        return
    };
    const role = localStorage.getItem('role');
    const api = role == 1 ? edit : userEdit;
    await api({ id: JSON.parse(localStorage.getItem('userInfo')).id, password: password.value });
    closeDialog();
    ElMessage.success('修改成功,请重新登录');


};
const maxHeight = (window.innerHeight - 50 - 24) + 'px';
</script>
<style scoped lang="less">
.main {
    padding: 12px;
    overflow: auto;
}

.logo-box {
    display: flex;
    align-items: center;
    justify-content: center;
    padding-top: 10px;

    .logo {
        width: 38px;
        height: 38px;

    }

    .name {
        font-weight: bold;
        font-size: 18px;
    }
}

.el-menu-vertical-demo {
    height: 100vh;
    overflow: auto;
}

.el-menu-vertical-demo:not(.el-menu--collapse) {
    width: 200px;
    min-height: 400px;
}

// 
.top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 50px;

    .box {
        display: flex;
        align-items: center;
        gap: 2px;
    }

    .top-right:hover {
        cursor: pointer;
    }
}

.el-dropdown,
.el-dropdown * {
    outline: none;
}
</style>