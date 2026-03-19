<template>
    <el-drawer v-model="showDrawer" :title="type == 1 ? '新增' : '编辑'" size="50%" :destroy-on-close="true"
        @close="handleCancel">
        <el-form ref="ruleFormRef" :model="form" label-width="auto" :rules="rules">
            <el-form-item label="部门名称" prop="name">
                <el-input :disabled="role == 2" v-model="form.name" placeholder="请输入标题" clearable />
            </el-form-item>
            <el-form-item label="所属学院" prop="college_category_id">
                <el-select v-model="form.college_category_id" placeholder="请选择分类" style="width:100%" clearable>
                    <el-option v-for="item in options" :label="item.name" :value="item.id" />
                </el-select>
            </el-form-item>
            <el-form-item label="介绍" prop="introduce">
                <div style="border: 1px solid #dcdfe6;border-radius: 4px;overflow: hidden;">
                    <Toolbar style="border-bottom: 1px solid #dcdfe6" :editor="editorRef" :defaultConfig="toolbarConfig"
                        mode="default" />
                    <Editor style="height: 300px; width: 100%;" v-model="form.introduce" :defaultConfig="editorConfig"
                        mode="simple" @onCreated="handleCreated" />
                </div>
            </el-form-item>
            <el-form-item label="部门logo" prop="picture">
                <el-upload :class="{ hide: form.picture.length == 1 }" action="" accept="image/*" :limit="5"
                    :on-exceed="handleExceed" :http-request="handleUpload" :before-upload="beforeUpload"
                    list-type="picture-card" :on-remove="handleRemove" :on-preview="handlePictureCardPreview"
                    :fileList="fileList">
                    <el-icon>
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
        </el-form>
        <template #footer>
            <div>
                <el-button @click="handleCancel">取消</el-button>
                <el-button type="primary" @click="handleConfirm" :loading="loading">确定</el-button>
            </div>
        </template>
    </el-drawer>
    <el-dialog v-model="dialogVisible">
        <img style="width: 100%;" :src="dialogImageUrl" alt="Preview Image" />
    </el-dialog>
</template>
<script setup>
import { ref, reactive, nextTick, onBeforeUnmount, shallowRef, onMounted } from 'vue';
import { Plus } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { upload } from '@/api/upload.js';
import { add, edit } from '@/api/club.js';
import { list as collegeList } from '@/api/collegeCategory';
import { addPrefixToRichText, delRichText } from '@/tool/index';
// 使用wangeditor
import '@wangeditor/editor/dist/css/style.css'; // 引入 css
import { Editor, Toolbar } from '@wangeditor/editor-for-vue';
const role = localStorage.getItem('role');
const globalUrl = import.meta.env.VITE_BASE_URL;
const emits = defineEmits(['success']);
const showDrawer = ref(false);
const ruleFormRef = ref();
const loading = ref(false);
const fileList = ref([]);
const type = ref(1);
const form = reactive({
    id: null,
    name: '',
    college_category_id: '',
    introduce: '',
    picture: [],
});
const rules = reactive({
    name: [
        {
            required: true,
            message: '请输入标题',
            trigger: 'change',
        },
    ],
    college_category_id: [
        {
            required: true,
            message: '请选择所属学院',
            trigger: 'change',
        },
    ],
    introduce: [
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
    picture: [
        {
            required: true,
            message: '请上传部门logo',
            trigger: 'change',
        },
    ],
});
const options = ref([]);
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
            form.picture = record.picture.split(',').map((item) => {
                return { url: item }
            });
            fileList.value = record.picture.split(',').map((item) => {
                return { url: import.meta.env.VITE_BASE_URL + item }
            });
            form.introduce = addPrefixToRichText(record.introduce);
        })
    }

};
// 取消
const handleCancel = () => {
    ruleFormRef.value.resetFields();
    fileList.value = [];
    form.picture = [];
    form.id = null;
    showDrawer.value = false;
};
const handleExceed = () => {
    ElMessage.warning('只能上传一张照片');
}
const handleRemove = (file) => {
    form.picture = form.picture.filter((item) => {
        if (file.name) {
            return !item.url.includes(file.name);
        } else {
            return !file.url.includes(item.url);
        };
    });
};
const handleUpload = (file) => {
    let formData = new FormData();
    formData.append("file", file.file);
    upload(formData).then(({ result }) => {
        form.picture.push({ url: result.url });
    });
};
const beforeUpload = (file) => {
    if (!file.type.startsWith('image')) {
        ElMessage.warning('请上传图片');
        return false
    };
};
const dialogImageUrl = ref('')
const dialogVisible = ref(false)
const handlePictureCardPreview = (uploadFile) => {
    dialogImageUrl.value = uploadFile.url
    dialogVisible.value = true
}
// 确定
const handleConfirm = async () => {
    await ruleFormRef.value.validate(async (valid) => {
        if (valid) {
            try {
                loading.value = true;
                form.introduce = delRichText(form.introduce);
                const temp = form.picture.map((item) => {
                    return item.url;
                }).join(',');
                const api = type.value == 1 ? add : edit;
                await api({ ...form, picture: temp });
                ElMessage.success(type.value == 1 ? '新增成功' : '编辑成功');
                handleCancel();
                emits('success');
            } finally {
                loading.value = false;
            }
        }
    });
};
onMounted(async () => {
    const { result } = await collegeList();
    options.value = result;
})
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
<style scoped>
.hide :deep(.el-upload--picture-card) {
    display: none !important;
}
</style>
