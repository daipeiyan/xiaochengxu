<template>
    <el-dialog v-model="showDialog" title="拒绝原因/备注" width="40%">
        <el-input v-model="content" placeholder="请输入" clearable />
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="showDialog = false">取消</el-button>
                <el-button type="primary" @click="confirmClubAdmin">
                    确定
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>

<script setup>
import { ref } from 'vue';
import { edit } from '@/api/activity.js';
import { edit as applyEdit } from '@/api/apply';
const emits = defineEmits(['success']);
const content = ref();
const showDialog = ref(false);
const record = ref();
const type = ref(1);
// 确定 设置部门管理员
const confirmClubAdmin = async () => {
    const role = localStorage.getItem('role');
    const params = { id: record.value.id };
    // 主席管理员拒绝活动
    if (role == 2 && type.value == 1) {
        params.c_status = 3;
        params.c_reason = content.value;
    }
    // 系统管理员拒绝活动
    if (role == 1 && type.value == 1) {
        params.s_status = 3;
        params.s_reason = content.value;
    };
    // 报名拒绝
    if (type.value == 2) {
        params.status = 3;
        params.reason = content.value;
    }
    const api = type.value == 1 ? edit : applyEdit;
    await api(params);
    showDialog.value = false;
    content.value = null;
    emits('success');
};
// type 1 活动 2 报名
const openDialog = async (current, num = 1) => {
    showDialog.value = true;
    record.value = current;
    type.value = num;

}
defineExpose({
    openDialog
});
</script>

<style lang="less" scoped></style>