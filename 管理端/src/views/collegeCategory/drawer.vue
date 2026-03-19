<template>
    <el-drawer v-model="showDrawer" :title="type == 1 ? '新增' : '编辑'" size="50%" :destroy-on-close="true"
        @close="handleCancel">
        <el-form ref="ruleFormRef" :model="form" label-width="auto" :rules="rules">
            <el-form-item label="名称" prop="name">
                <el-input v-model="form.name" placeholder="请输入名称" clearable />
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
import { ref, reactive, nextTick } from 'vue';
import { ElMessage } from 'element-plus';
import { add, edit } from '@/api/collegeCategory.js';
const emits = defineEmits(['success']);
const showDrawer = ref(false);
const ruleFormRef = ref();
const loading = ref(false);
const type = ref(1);
const form = reactive({
    id: null,
    name: '',
});
const rules = reactive({
    name: [
        {
            required: true,
            message: '请输入名称',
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
</script>
