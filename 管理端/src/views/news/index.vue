<template>
    <el-card class="main-card" shadow="never">
        <div class="top">
            <!-- 搜索表单 -->
            <el-form :inline="true" :model="form">
                <el-form-item label="关键词">
                    <el-input v-model="form.content" placeholder="" clearable style="width: 200px;" />
                </el-form-item>
                <el-form-item v-if="role == 1" label="社团" prop="club_id">
                    <el-select v-model="form.club_id" placeholder="请选择社团" style="width:200px" clearable>
                        <el-option v-for="item in options" :label="item.name" :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="getTableData">查询</el-button>
                </el-form-item>
            </el-form>
            <el-button type="primary" @click="handleOpen(1)">添加</el-button>
        </div>

        <!-- 表格 -->
        <el-table v-loading="loading" :data="tableData.list" border style="width: 100%" :max-height="maxHeight">
            <el-table-column prop="status" align="center" label="发布者" width="120px">
                <template #default="scope">
                    <div>{{ scope.row.club_name ? scope.row.club_name : '校团委' }}</div>
                </template>
            </el-table-column>
            <el-table-column prop="name" align="center" label="动态名称" />
            <el-table-column prop="details" align="center" label="动态详情">
                <template #default="scope">
                    <el-button type="success" size="small" @click="openDialog(scope.row.details)">查看详情</el-button>
                </template>
            </el-table-column>
            <el-table-column prop="picture" align="center" label="动态封面" width="120px">
                <template #default="scope">
                    <el-image style="width: 60px; height: 60px;z-index: 99999;" :src="preview(scope.row.picture)[0]"
                        :preview-src-list="preview(scope.row.picture)" :initial-index="0" :preview-teleported="true"
                        :hide-on-click-modal="true" fit="cover" />
                </template>
            </el-table-column>
            <el-table-column prop="created" align="center" label="添加时间" />
            <el-table-column prop="updated" align="center" label="更新时间" />
            <el-table-column fixed="right" align="center" label="操作" width="159">
                <template #default="scope">
                    <el-button type="primary" size="small" @click="handleOpen(2, scope.row)">编辑</el-button>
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
    <Drawer ref="drawer" @success="getTableData"></Drawer>
    <!-- 详情弹框 -->
    <el-dialog v-model="dialogVisible" title="详情" width="50%">
        <div v-html="currentValue" class="details"></div>
    </el-dialog>
</template>
<script setup>
import { reactive, ref, onMounted } from 'vue';
import Drawer from './drawer.vue';
import { list, del } from '@/api/news';
import { ElMessage } from 'element-plus';
import { addPrefixToRichText } from '@/tool/index';
import { list as clubList } from '@/api/club';
const role = localStorage.getItem('role');
const club_id = JSON.parse(localStorage.getItem('userInfo'))?.club_id;
const drawer = ref(null);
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
// 打开抽屉 type 为1 新增 2 编辑
const handleOpen = (type, record = {}) => {
    drawer.value.openDrawer(type, record);
};
// 删除
const handleDel = async (id) => {
    await del({ id });
    ElMessage.success('删除成功');
    getTableData();
};
const options = ref([]);
onMounted(async () => {
    getTableData();
    const { result } = await clubList();
    options.value = result;
});
const dialogVisible = ref();
const currentValue = ref();
const openDialog = (value) => {
    currentValue.value = addPrefixToRichText(value);
    dialogVisible.value = true
};
</script>
