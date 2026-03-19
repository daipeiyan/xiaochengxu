<template>
    <el-card class="main-card" shadow="never">
        <div class="top">
            <!-- 搜索表单 -->
            <el-form :inline="true" :model="form">
                <el-form-item label="活动名称">
                    <el-input v-model="form.content" placeholder="" clearable style="width: 200px;" />
                </el-form-item>
                <el-form-item label="社团" prop="club_id" v-if="role == 1">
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
                    <div>{{ scope.row.club_name ? scope.row.club_name : '学校' }}</div>
                </template>
            </el-table-column>
            <el-table-column prop="name" align="center" label="活动名称" width="120" />
            <el-table-column prop="time" align="center" label="活动时间" width="120" />
            <el-table-column prop="address" align="center" label="活动地点" width="120" />
            <el-table-column prop="object" align="center" label="活动对象" width="120" />
            <el-table-column prop="introduce" align="center" label="活动简介" width="120" />
            <el-table-column prop="details" align="center" label="活动详情" width="120">
                <template #default="scope">
                    <el-button type="success" size="small" @click="openDialog(scope.row.details)">查看详情</el-button>
                </template>
            </el-table-column>
            <el-table-column prop="organizer" align="center" label="举办方" width="120" />
            <el-table-column prop="deadline" align="center" label="报名截止时间" width="120" />
            <el-table-column prop="number" align="center" label="报名限制人数" width="120" />
            <el-table-column prop="picture" align="center" label="封面图片" width="100">
                <template #default="scope">
                    <el-image style="width: 60px; height: 60px;z-index: 99999;" :src="preview(scope.row.picture)[0]"
                        :preview-src-list="preview(scope.row.picture)" :initial-index="0" :preview-teleported="true"
                        :hide-on-click-modal="true" fit="cover" />
                </template>
            </el-table-column>
            <el-table-column prop="created" align="center" label="添加时间" width="120" />
            <el-table-column prop="updated" align="center" label="更新时间" width="120" />
            <el-table-column label="主席管理员审核" width="150">
                <template #default="scope">
                    <el-tag v-if="scope.row.c_status == 1" type="primary">审核中</el-tag>
                    <el-tag v-if="scope.row.c_status == 2" type="success">审核通过</el-tag>
                    <el-tag v-if="scope.row.c_status == 3" type="danger">审核拒绝</el-tag>
                    <div v-if="scope.row.c_reason">原因/备注：{{ scope.row.c_reason }}</div>
                    <div v-if="scope.row.c_status == 1 && role == 2">
                        <el-button type="primary" size="small" @click="onPass(scope.row)">通过</el-button>
                        <el-button type="danger" size="small" @click="onOpenDialog(scope.row)">拒绝</el-button>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="系统管理员审核" width="150">
                <template #default="scope">
                    <div v-if="scope.row.c_status == 2">
                        <el-tag v-if="scope.row.s_status == 1" type="primary">审核中</el-tag>
                        <el-tag v-if="scope.row.s_status == 2" type="success">审核通过</el-tag>
                        <el-tag v-if="scope.row.s_status == 3" type="danger">审核拒绝</el-tag>
                        <div v-if="scope.row.s_reason">原因/备注：{{ scope.row.s_reason }}</div>
                        <div v-if="role == 1 && scope.row.s_status == 1">
                            <el-button type="primary" size="small" @click="onPass(scope.row)">通过</el-button>
                            <el-button type="danger" size="small" @click="onOpenDialog(scope.row)">拒绝</el-button>
                        </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column fixed="right" align="center" label="操作" width="220">
                <template #default="scope">
                    <el-button v-if="scope.row.s_status == 2" type="success" size="small"
                        @click="handleOpenApply(scope.row)">报名列表</el-button>
                    <el-button v-if="scope.row.s_status == 3 || scope.row.c_status == 3" type="primary" size="small"
                        @click="onCheck(scope.row)">重新提交审核</el-button>
                    <el-button type="primary" size="small" @click="handleOpen(2, scope.row)">编辑</el-button>
                    <el-popconfirm v-if="role != 3" title="确定删除吗?" @confirm="handleDel(scope.row.id)">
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
    <RejectDialog ref="rejectDialogRef" @success="getTableData"></RejectDialog>
    <ApplyListDrawer ref="applyListDrawerRef"></ApplyListDrawer>
    <!-- 详情弹框 -->
    <el-dialog v-model="dialogVisible" title="详情" width="50%">
        <div v-html="currentValue" class="details"></div>
    </el-dialog>
</template>
<script setup>
import { reactive, ref, onMounted } from 'vue';
import Drawer from './drawer.vue';
import { list, del, edit } from '@/api/activity';
import { ElMessage } from 'element-plus';
import { list as clubList } from '@/api/club';
import { addPrefixToRichText } from '@/tool/index';
import RejectDialog from './RejectDialog.vue';
import ApplyListDrawer from './ApplyListDrawer.vue';
const role = localStorage.getItem('role');
const userInfo = JSON.parse(localStorage.getItem('userInfo'));
const drawer = ref(null);
const maxHeight = window.innerHeight - 50 - 24 - 24 - 50 - 40;
const loading = ref(false);
const form = reactive({
    content: '',
    page: 1,
    pageSize: 10,
    user_id: role == 3 ? userInfo.id : null,//普通管理员查询自己发布的活动
    club_id: role == 2 ? userInfo.club_id : null,//主席管理员查询该部门的活动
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

// 通过
const onPass = async (record) => {
    loading.value = true;
    const params = { id: record.id }
    if (role == 2) {
        params.c_status = 2;
    } else {
        params.s_status = 2;
    }
    await edit(params);
    getTableData();
}

// 拒绝
const rejectDialogRef = ref(null);
const onOpenDialog = (record) => {
    rejectDialogRef.value.openDialog(record);
};
const applyListDrawerRef = ref(null);
// 打开报名列表抽屉
const handleOpenApply = (record) => {
    applyListDrawerRef.value.openDrawer(record);
};
// 重新提交审核
const onCheck = async (record) => {
    loading.value = true;
    await edit({ id: record.id, c_status: 1, c_reason: '', s_status: 1, s_reason: '', })
    getTableData();
}
</script>
