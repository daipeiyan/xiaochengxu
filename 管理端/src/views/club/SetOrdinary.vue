<template>
    <el-dialog v-model="showDialog" title="设置普通管理员" width="40%">
        <el-select v-model="user_id" placeholder="请选择" style="width:100%" clearable filterable multiple>
            <el-option v-for="item in optionsSelUserList" :label="`${item.name}/${item.username}`" :value="item.id" />
        </el-select>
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
import { edit, list } from '@/api/club.js';
import { list as userList } from '@/api/user';
const emits = defineEmits(['success']);
const user_id = ref();
const optionsSelUserList = ref([]);
const showDialog = ref(false);
const record = ref();
// 确定 设置部门管理员
const confirmClubAdmin = async () => {
    const params = { id: record.value.id, g_user_id: user_id.value.join(',') };
    await edit(params);
    showDialog.value = false;
    user_id.value = null;
    emits('success');
};
const openDialog = async (current) => {
    showDialog.value = true;
    record.value = current;

    const { result: UserRes } = await userList();
    const { result: clubRes } = await list();
    const havePosition = [];//没有职位的用户
    clubRes.forEach(item => {
        if (item.c_user_id) havePosition.push(String(item.c_user_id));
        if (item.g_user_id) {
            havePosition.push(...item.g_user_id.split(','))
        }
    });
    const currentIds = current.g_user_id ? current.g_user_id.split(',') : [];
    const temp = currentIds.length ? havePosition.filter(item => !currentIds.includes(item)) : havePosition;
    optionsSelUserList.value = UserRes.filter(item => !temp.includes(String(item.id)));
    user_id.value = currentIds.map(Number);

}
defineExpose({
    openDialog
});
</script>

<style lang="less" scoped></style>