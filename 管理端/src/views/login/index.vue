<template>
    <div class="back">
        <div class="login-box">
            <h3>活动管理系统登录</h3>
            <el-form ref="ruleFormRef" :model="form" label-width="0" :rules="rules">
                <el-form-item label="" prop="username">
                    <el-input v-model="form.username" placeholder="用户名" :prefix-icon="User" clearable />
                </el-form-item>
                <el-form-item label="" prop="password">
                    <el-input type="password" show-password v-model="form.password" placeholder="密码" :prefix-icon="Lock"
                        clearable />
                </el-form-item>
                <el-form-item prop="code">
                    <div style="display: flex;gap: 6px;">
                        <el-input :prefix-icon="Unlock" v-model="form.code" placeholder="请输入验证码"
                            style="width: auto;"></el-input>
                        <div style="height: 32px;border-radius: 4px;cursor: pointer;background: #fff;" v-html="codeUrl"
                            @click="getCodeUrl">
                        </div>
                    </div>
                </el-form-item>
                <el-form-item>
                    <el-radio-group v-model="form.role">
                        <el-radio value="1">系统管理员</el-radio>
                        <el-radio value="2">主席管理员</el-radio>
                        <el-radio value="3">普通管理员</el-radio>
                    </el-radio-group>
                </el-form-item>
                <el-form-item>
                    <el-button style="width: 100%;" type="primary" @click="onSubmit" :loading="loading">登录</el-button>
                </el-form-item>
            </el-form>
        </div>
        <div class="img-box">
            <img src="@/assets/login.png" alt="">
        </div>
    </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue';
import { User, Lock, Unlock } from '@element-plus/icons-vue';
import { login, presidentLogin, generalLogin } from '@/api/admin';
import { code as getCode } from '@/api/code';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';
const router = useRouter();
const ruleFormRef = ref();
const loading = ref(false);
const form = reactive({
    username: '',
    password: '',
    code: '',
    role: '1',
});
const codeUrl = ref();
const verificationCode = ref();
const rules = reactive({
    username: [{
        required: true,
        message: '请输入用户名',
        trigger: 'change',
    },],
    password: [{
        required: true,
        message: '请输入密码',
        trigger: 'change',
    },],
    code: [{
        required: true,
        message: '请输入验证码',
        trigger: 'change',
    },],
});

const onSubmit = async () => {
    await ruleFormRef.value.validate(async (valid) => {
        if (valid) {
            try {
                if (form.code != verificationCode.value) {
                    ElMessage.error('验证码错误');
                    return;
                };
                loading.value = true;
                const api = form.role == 1 ? login : form.role == 2 ? presidentLogin : generalLogin;
                const { result } = await api(form);
                ElMessage.success('登录成功');
                localStorage.setItem('token', result.token);
                localStorage.setItem('userInfo', JSON.stringify(result.userInfo));
                localStorage.setItem('role', form.role);
                router.replace('/home');
            } finally {
                loading.value = false;
            }
        }
    })
};
const getCodeUrl = async () => {
    const { result } = await getCode();
    codeUrl.value = result.url;
    verificationCode.value = result.code;
};
onMounted(() => {
    getCodeUrl();
})
</script>
<style lang="less" scoped>
.el-form-item {
    margin: 24px 0;
}


.back {
    width: 100%;
    height: 100%;
    background-image: url('@/assets/back.svg');
    background-size: 100% 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    position: relative;



    .login-box {
        padding: 30px 30px;
        width: 440px;
        height: auto;
        background: rgba(244, 235, 235, 0.25);
        box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
        backdrop-filter: blur(4px);
        -webkit-backdrop-filter: blur(4px);
        border-radius: 10px;

        h3 {
            text-align: center;
            margin-bottom: 20px;
        }
    }

    .img-box {
        img {
            width: 400px;
        }
    }
}
</style>