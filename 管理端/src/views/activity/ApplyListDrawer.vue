<template>
    <el-drawer v-model="showDrawer" :title="title" size="90%" :destroy-on-close="true" @close="handleCancel">
        <!-- 表格 -->
        <el-table v-loading="loading" :data="tableData.list" border style="width: 100%" :max-height="maxHeight">
            <el-table-column prop="user_name" align="center" label="报名者姓名" width="100" />
            <el-table-column prop="user_mobile" align="center" label="报名者电话" width="100" />
            <el-table-column prop="created" align="center" label="报名时间" width="200" />
            <el-table-column prop="information" label="报名信息">
                <template #default="scope">
                    <div v-for="(item, index) in JSON.parse(scope.row.information)" :key="index"
                        style="display: flex;align-items: flex-start;">
                        <span>{{ item.title }}：</span>
                        <span v-if="item.type == 1">{{ item.value }}</span>
             
                        <el-image v-else style="width: 50px; height: 50px;z-index: 99999;"
                            :src="preview(item.value)" :preview-src-list="preview(item.value)"
                            :initial-index="0" :preview-teleported="true" :hide-on-click-modal="true" fit="cover" />
                    </div>
                </template>
            </el-table-column>
            <el-table-column align="center" label="报名审核" width="150">
                <template #default="scope">
                    <el-tag v-if="scope.row.status == 2" type="success">审核通过</el-tag>
                    <el-tag v-if="scope.row.status == 3" type="danger">审核拒绝</el-tag>
                    <div v-if="scope.row.reason">原因/备注：{{ scope.row.reason }}</div>
                    <div v-if="scope.row.status == 1">
                        <el-button type="primary" size="small" @click="onPass(scope.row, 'status')">通过</el-button>
                        <el-button type="danger" size="small" @click="onOpenDialog(scope.row)">拒绝</el-button>
                    </div>
                </template>
            </el-table-column>
            <el-table-column align="center" label="积分审核" width="150">
                <template #default="scope">
                    <el-tag v-if="scope.row.join == 2" type="success">+{{ scope.row.point || 0 }}分</el-tag>
                    <el-tag v-if="scope.row.join == 3" type="danger">审核拒绝</el-tag>
                    <div v-if="scope.row.status == 2 && scope.row.join == 1 && role == 2">
                        <el-button type="primary" size="small" @click="onPass(scope.row, 'join')">加分</el-button>
                        <el-button type="danger" size="small" @click="onOpenDialog(scope.row)">不加分</el-button>
                    </div>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页 -->
        <el-pagination class="pagination" :background="true" :small="true" v-model:current-page="form.page"
            v-model:page-size="form.pageSize" :page-sizes="[10, 20, 30, 50]" layout="total,prev, pager, next, sizes, "
            :total="tableData.total" @size-change="getTableData" @current-change="getTableData" />

    </el-drawer>
    <RejectDialog ref="rejectDialogRef" @success="getTableData"></RejectDialog>
</template>
<script setup>
import { reactive, ref } from 'vue';
import { list, del, edit } from '@/api/apply';
import { ElMessage } from 'element-plus';
import RejectDialog from './RejectDialog.vue';
const role = localStorage.getItem('role');
const maxHeight = window.innerHeight - 50 - 24 - 24 - 50 - 40;
const loading = ref(false);
const form = reactive({
    page: 1,
    pageSize: 10,
    activity_id: 0

});
const tableData = reactive({
    list: [],
    total: 0
});
const getTableData = async () => {
    try {
        loading.value = true;
        const { result, total } = await list(form);
        tableData.list = result;
        tableData.total = total;
    } finally {
        loading.value = false;
    }
};
// 删除
const handleDel = async (id) => {
    await del({ id });
    ElMessage.success('删除成功');
    getTableData();
};
const showDrawer = ref(false);
const title = ref('');
// 打开抽屉
const openDrawer = (record) => {
    title.value = record.name
    form.activity_id = record.id
    showDrawer.value = true;
    getTableData();
};
// 取消
const handleCancel = () => {
    showDrawer.value = false;
};
defineExpose({
    openDrawer
});
// 通过
const onPass = async (record, key) => {
    loading.value = true;
    const params = { id: record.id, [key]: 2 }
    await edit(params);
    getTableData();
}
// 拒绝
const rejectDialogRef = ref(null);
const onOpenDialog = (record) => {
    rejectDialogRef.value.openDialog(record, 2);
};
const preview = (str) => {
    return str.map((item) => {
        return import.meta.env.VITE_BASE_URL + item
    })
};
</script>
