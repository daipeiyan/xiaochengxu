<template>
    <el-drawer v-model="showDrawer" :title="type == 1 ? '新增' : '编辑'" size="50%" :destroy-on-close="true"
        @close="handleCancel">
        <el-form ref="ruleFormRef" :model="form" label-width="auto" :rules="rules">
            <el-form-item label="公告名称" prop="name">
                <el-input v-model="form.name" placeholder="请输入标题" clearable />
            </el-form-item>
            <el-form-item label="公告详情" prop="details">
                <div style="border: 1px solid #dcdfe6;border-radius: 4px;overflow: hidden;">
                    <Toolbar style="border-bottom: 1px solid #dcdfe6" :editor="editorRef" :defaultConfig="toolbarConfig"
                        mode="default" />
                    <Editor style="height: 300px; width: 100%;" v-model="form.details" :defaultConfig="editorConfig"
                        mode="simple" @onCreated="handleCreated" />
                </div>
            </el-form-item>
        </el-form>
        <template #footer>
            <div>
                <el-button @click="handleCancel">取消</el-button>
                <el-button type="primary" @click="handleConfirm" :loading="loading">确定</el-button>
            </div>
        </template>
    </el-drawer>
</template>
<script setup>
import { ref, reactive, nextTick, onBeforeUnmount, shallowRef } from 'vue';
import { ElMessage } from 'element-plus';
import { upload } from '@/api/upload.js';
import { add, edit } from '@/api/announcement.js';
import { addPrefixToRichText, delRichText } from '@/tool/index';
// 使用wangeditor
import '@wangeditor/editor/dist/css/style.css'; // 引入 css
import { Editor, Toolbar } from '@wangeditor/editor-for-vue';
const globalUrl = import.meta.env.VITE_BASE_URL;
const emits = defineEmits(['success']);
const showDrawer = ref(false);
const ruleFormRef = ref();
const loading = ref(false);
const type = ref(1);
const form = reactive({
    id: null,
    name: '',
    details: '',
});
const rules = reactive({
    name: [
        {
            required: true,
            message: '请输入标题',
            trigger: 'change',
        },
    ],

    details: [
        {
            required: true,
            message: '请输入详情',
            trigger: 'change',
            validator: (rule, value, callback) => {
                if (value === '') {
                    callback(new Error('请输入详情'))
                } else {
                    const text = value.replace(/<[^>]*>/g, ''); // 去除HTML标签  
                    if (text.trim() === '') {
                        callback(new Error('请输入详情'))
                    }
                    callback()
                }
            }
        },
    ],
});
// 打开抽屉
const openDrawer = (num, record) => {
    showDrawer.value = true;
    type.value = num;
    if (num != 1) {
        nextTick(() => {
            Object.keys(form).forEach(key => {
                if (record.hasOwnProperty(key)) {
                    form[key] = record[key];
                };
            });
            form.details = addPrefixToRichText(record.details);
        })
    }

};
// 取消
const handleCancel = () => {
    ruleFormRef.value.resetFields();
    form.id = null;
    showDrawer.value = false;
};
// 确定
const handleConfirm = async () => {
    await ruleFormRef.value.validate(async (valid) => {
        if (valid) {
            try {
                loading.value = true;
                form.details = delRichText(form.details);
                const api = type.value == 1 ? add : edit;
                await api(form);
                ElMessage.success(type.value == 1 ? '新增成功' : '编辑成功');
                handleCancel();
                emits('success');
            } finally {
                loading.value = false;
            }
        }
    });
};
defineExpose({
    openDrawer
});
// wangeditor
// 编辑器实例，必须用 shallowRef
const editorRef = shallowRef();
const toolbarConfig = {}
const editorConfig = { placeholder: '请输入内容...', MENU_CONF: {} };
editorConfig.MENU_CONF['uploadImage'] = {
    server: globalUrl + '/api/upload',
    timeout: 60 * 1000,
    fieldName: 'file',
    headers: {
        Accept: 'application/json',
        Authorization: localStorage.getItem('token'),
    },
    maxFileSize: 10 * 1024 * 1024, // 10M
    onBeforeUpload(file) {
        return file
    },
    onProgress(progress) {
        console.log('onProgress', progress)
    },
    onSuccess(file, res) {
        console.log('onSuccess', file, res)
    },
    onFailed(file, res) {
        // createMessage.error(res.message);
        console.log('onFailed', file, res)
    },
    onError(file, err, res) {
        // createMessage.error(err.message);
        console.error('onError', file, err, res)
    },
    customInsert(res, insertFn) {
        let url = globalUrl + res.result.url
        insertFn(url);
    },
};
const handleCreated = (editor) => {
    editorRef.value = editor // 记录 editor 实例，重要！
}
onBeforeUnmount(() => {
    const editor = editorRef.value
    if (editor == null) return
    editor.destroy()
});
</script>
