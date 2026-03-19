<template>
    <el-card class="main-card" shadow="never">
        <div class="top">
            <!-- 搜索表单 -->
            <el-form :inline="true" :model="form">
                <el-form-item label="关键词">
                    <el-input v-model="form.content" placeholder="" clearable style="width: 200px;" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="getTableData">查询</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 表格 -->
        <el-table v-loading="loading" :data="tableData.list" border style="width: 100%" :max-height="maxHeight">
            <el-table-column prop="user_name" align="center" label="反馈者姓名" />
            <el-table-column prop="user_mobile" align="center" label="反馈者电话" />
            <el-table-column prop="content" align="center" label="反馈内容" />
            <el-table-column prop="reply" align="center" label="回复内容" />
            <el-table-column prop="created" align="center" label="回复时间" />
            <el-table-column prop="created" align="center" label="添加时间" />
            <el-table-column fixed="right" align="center" label="操作" width="200">
                <template #default="scope">
                    <el-button v-if="scope.row.reply == null" type="primary" size="small"
                        @click="openDialog(scope.row)">回复</el-button>
                    <el-popconfirm title="确定删除吗?" @confirm="handleDel(scope.row.id)">
                        <template #reference>
                            <el-button type="danger" size="small">删除</el-button>
                        </template>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页 -->
        <el-pagination class="pagination" :background="true" :small="true" v-model:current-page="form.page"
            v-model:page-size="form.pageSize" :page-sizes="[10, 20, 30, 50]" layout="total,prev, pager, next, sizes, "
            :total="tableData.total" @size-change="getTableData" @current-change="getTableData" />
    </el-card>
    <!-- 回复弹框 -->
    <el-dialog v-model="dialogVisible" title="回复" width="50%">
        <div>
            <el-input v-model="reply" placeholder="请输入回复内容" clearable />
        </div>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" @click="confirmReply">
                    确定
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>
<script setup>
import { reactive, ref, onMounted } from 'vue';
import { list, del, edit } from '@/api/feedback';
import { ElMessage } from 'element-plus';
const maxHeight = window.innerHeight - 50 - 24 - 24 - 50 - 40;
const loading = ref(false);
const form = reactive({
    content: '',
    page: 1,
    pageSize: 10,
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
onMounted(() => {
    getTableData();
});

const dialogVisible = ref();
const reply = ref('');
const record = ref();
const openDialog = (value) => {
    record.value = value;
    dialogVisible.value = true;
};
const confirmReply = async () => {
    await edit({ reply: reply.value, id: record.value.id });
    dialogVisible.value = false;
    reply.value = '';
    getTableData();
}
</script>