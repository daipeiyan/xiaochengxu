<template>
    <el-drawer v-model="showDrawer" :title="type == 1 ? '新增' : '编辑'" size="50%" :destroy-on-close="true"
        @close="handleCancel">
        <el-form ref="ruleFormRef" :model="form" label-width="auto" :rules="rules">

            <el-form-item label="图片" prop="picture">
                <el-upload :class="{ hide: form.picture.length !== 0 }" action="" accept="image/*" :limit="1"
                    :on-exceed="handleExceed" :http-request="handleUpload" :before-upload="beforeUpload"
                    list-type="picture-card" :on-remove="handleRemove" :on-preview="handlePictureCardPreview"
                    :fileList="fileList">
                    <el-icon>
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item label="备注" prop="remark">
                <el-input v-model="form.remark" placeholder="请输入备注" clearable />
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
import { ref, reactive, nextTick } from 'vue';
import { Plus } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { upload } from '@/api/upload.js';
import { add, edit } from '@/api/carousel.js';
const emits = defineEmits(['success']);
const showDrawer = ref(false);
const ruleFormRef = ref();
const loading = ref(false);
const fileList = ref([]);
const type = ref(1);
const form = reactive({
    id: null,
    remark: '',
    picture: [],
});
const rules = reactive({
    picture: [
        {
            required: true,
            message: '请上传图片',
            trigger: 'change',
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
            form.picture = record.picture.split(',').map((item) => {
                return { url: item }
            });
            fileList.value = record.picture.split(',').map((item) => {
                return { url: import.meta.env.VITE_BASE_URL + item }
            });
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
defineExpose({
    openDrawer
});
</script>
<style scoped>
.hide :deep(.el-upload--picture-card) {
    display: none !important;
}
</style>
