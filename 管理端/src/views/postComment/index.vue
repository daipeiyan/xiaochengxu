<template>
    <el-card class="main-card" shadow="never">
        <div class="top">
            <!-- 搜索表单 -->
            <el-form :inline="true" :model="form">
                <el-form-item label="帖子内容">
                    <el-input v-model="form.content" placeholder="" clearable style="width: 200px;" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="getTableData">查询</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 表格 -->
        <el-table v-loading="loading" :data="tableData.list" border style="width: 100%" :max-height="maxHeight">
            <el-table-column type="expand">
                <template #default="scope">
                    <el-table stripe border :data="scope.row.sub_comments" style="width: 100%" size="small">
                        <el-table-column prop="content" label="回复内容" align="center">
                        </el-table-column>
                        <el-table-column prop="nickname" label="" align="center">
                            <template #default="scope">
                                {{ scope.row.nickname }} 回复 {{ scope.row.target.nickname }}
                            </template>
                        </el-table-column>
                        <el-table-column prop="created" label="回复时间" align="center">
                        </el-table-column>
                        <el-table-column prop="action" label="操作" align="center" width="80px">
                            <template #default="scope">
                                <el-popconfirm title="确定删除吗?" @confirm="handleDel(scope.row.id)">
                                    <template #reference>
                                        <el-button type="danger" size="small">删除</el-button>
                                    </template>
                                </el-popconfirm>
                            </template>
                        </el-table-column>
                    </el-table>
                </template>
            </el-table-column>
            <el-table-column prop="title" label="帖子内容" align="center">
            </el-table-column>
            <el-table-column prop="nickname" label="评论者昵称" align="center">
            </el-table-column>
            <el-table-column prop="content" label="评论内容" align="center">
            </el-table-column>
            <el-table-column prop="created" label="评论时间" align="center">
            </el-table-column>
            <el-table-column fixed="right" align="center" label="操作" width="200">
                <template #default="scope">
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
</template>
<script setup>
import { reactive, ref, onMounted } from 'vue';
import { details as list, del } from '@/api/postComment';
import { ElMessage } from 'element-plus';
const role = localStorage.getItem('role');
const club_id = JSON.parse(localStorage.getItem('userInfo'))?.club_id;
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
        if (role == 2) {
            form.club_id = club_id;
        };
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
</script>