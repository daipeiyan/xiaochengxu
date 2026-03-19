<template>
    <el-card class="main-card" shadow="never">
        <div class="top">
            <!-- 搜索表单 -->
            <el-form :inline="true" :model="form">
                <el-form-item label="用户名或用户昵称">
                    <el-input v-model="form.content" placeholder="" clearable style="width: 200px;" />
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="getTableData">查询</el-button>
                </el-form-item>
            </el-form>
        </div>

        <!-- 表格 -->
        <el-table v-loading="loading" :data="tableData.list" border style="width: 100%" :max-height="maxHeight">
            <el-table-column prop="content" label="帖子内容" align="center">
            </el-table-column>
            <el-table-column prop="username" label="发布者用户名" align="center">
            </el-table-column>
            <el-table-column prop="nickname" label="发布者昵称名" align="center">
            </el-table-column>
            <el-table-column prop="file" label="文件" align="center" width="200">
                <template #default="scope">
                    <el-image style="width: 100px; height: 100px;z-index: 99999;" :src="preview(scope.row.file)[0]"
                        :preview-src-list="preview(scope.row.file)" :initial-index="0" :preview-teleported="true"
                        :hide-on-click-modal="true" fit="cover" />
                </template>
            </el-table-column>
            <el-table-column prop="love" label="点赞数" align="center">
            </el-table-column>
            <el-table-column prop="comment_num" label="评论数" align="center">
            </el-table-column>
            <el-table-column prop="num" label="浏览量" align="center">
            </el-table-column>
            <el-table-column prop="created" label="发布时间" align="center">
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
import { list, del } from '@/api/post';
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
const preview = (str) => {
    return str.split(',').map((item) => {
        return import.meta.env.VITE_BASE_URL + item
    })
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