<template>
    <el-card class="main-card" shadow="never">
        <div class="top">
            <!-- 搜索表单 -->
            <el-form :inline="true" :model="form">
                <el-form-item v-if="role == 1" label="部门名称">
                    <el-input v-model="form.content" placeholder="" clearable style="width: 200px;" />
                </el-form-item>
                <el-form-item v-if="role == 1" label="所属学院" prop="college_category_id">
                    <el-select v-model="form.college_category_id" placeholder="请选择分类" style="width:200px" clearable>
                        <el-option v-for="item in options" :label="item.name" :value="item.id" />
                    </el-select>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="getTableData">查询</el-button>
                </el-form-item>
            </el-form>
            <el-button v-if="role == 1" type="primary" @click="handleOpen(1)">添加</el-button>
        </div>

        <!-- 表格 -->
        <el-table v-loading="loading" :data="tableData.list" border style="width: 100%" :max-height="maxHeight">
            <el-table-column prop="name" align="center" label="部门名称" />
            <el-table-column prop="details" align="center" label="部门介绍">
                <template #default="scope">
                    <el-button type="success" size="small" @click="openDialog(scope.row.introduce)">查看详情</el-button>
                </template>
            </el-table-column>
            <el-table-column prop="college_category_name" align="center" label="所属学院" />
            <el-table-column prop="picture" align="center" label="部门logo" width="120px">
                <template #default="scope">
                    <el-image style="width: 100px; height: 100px;z-index: 99999;" :src="preview(scope.row.picture)[0]"
                        :preview-src-list="preview(scope.row.picture)" :initial-index="0" :preview-teleported="true"
                        :hide-on-click-modal="true" fit="cover" />
                </template>
            </el-table-column>
            <el-table-column prop="user_name" align="center" label="主席管理员">
                <template #default="scope">
                    <div class="name">
                        <div>{{ findUser(scope.row.c_user_id) }}</div>
                        <el-tooltip v-if="role == 1" class="box-item" effect="dark" content="设置主席管理员"
                            placement="top-start">
                            <el-icon @click="openClubAdminDialog(scope.row, 1)">
                                <Edit />
                            </el-icon>
                        </el-tooltip>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="user_name" align="center" label="普通管理员">
                <template #default="scope">
                    <div class="name">
                        <div>{{ findUser(scope.row.g_user_id) }}</div>
                        <el-tooltip v-if="role == 1" class="box-item" effect="dark" content="设置普通管理员"
                            placement="top-start">
                            <el-icon @click="openClubAdminDialog(scope.row, 2)">
                                <Edit />
                            </el-icon>
                        </el-tooltip>
                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="created" align="center" label="添加时间" />
            <el-table-column prop="updated" align="center" label="更新时间" />
            <el-table-column fixed="right" align="center" label="操作" width="159">
                <template #default="scope">
                    <el-button type="primary" size="small" @click="handleOpen(2, scope.row)">编辑</el-button>
                    <el-popconfirm v-if="role == 1" title="确定删除吗?" @confirm="handleDel(scope.row.id)">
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
    <SetPresident ref="setPresidentDialog" @success="getTableData"></SetPresident>
    <SetOrdinary ref="setOrdinaryDialog" @success="getTableData"></SetOrdinary>
    <!-- 详情弹框 -->
    <el-dialog v-model="dialogVisible" title="详情" width="50%">
        <div v-html="currentValue" class="details"></div>
    </el-dialog>
</template>
<script setup>
import { reactive, ref, onMounted } from 'vue';
import Drawer from './drawer.vue';
import { list, del } from '@/api/club';
import { ElMessage } from 'element-plus';
import { addPrefixToRichText } from '@/tool/index';
import { list as collegeList } from '@/api/collegeCategory';
import { list as userList } from '@/api/user';
import SetPresident from './SetPresident.vue';
import SetOrdinary from './SetOrdinary.vue';
const role = localStorage.getItem('role');
const userInfo = JSON.parse(localStorage.getItem('userInfo'));
const drawer = ref(null);
const maxHeight = window.innerHeight - 50 - 24 - 24 - 50 - 40;
const loading = ref(false);
const form = reactive({
    content: '',
    college_category_id: '',
    page: 1,
    pageSize: 10,
    id: role == 1 ? null : userInfo.club_id,//主席管理员查询该部门的活动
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
const options = ref([]);
const allUser = ref([]);

// 打开抽屉 type 为1 新增 2 编辑
const handleOpen = (type, record = {}) => {
    drawer.value.openDrawer(type, record);
};
// 删除
const handleDel = async (id) => {
    await del({ id });
    ElMessage.success('删除成功');
    getTableData();
}
const findUser = (user_id) => {
    if (!user_id) return null;

    // 统一处理成字符串数组
    const ids = String(user_id).split(',').filter(Boolean);

    // 遍历 allUser.value，找出匹配的用户
    const names = allUser.value
        .filter(item => ids.includes(String(item.id)))
        .map(item => item.name);

    // 返回拼接好的名字
    return names.join(', ');
};

onMounted(async () => {
    loading.value = true;
    const { result: res } = await userList();
    allUser.value = res;
    const { result } = await collegeList();
    options.value = result;
    getTableData();
});
const dialogVisible = ref();
const currentValue = ref();
// 查看详情
const openDialog = (value) => {
    currentValue.value = addPrefixToRichText(value);
    dialogVisible.value = true
};

const setPresidentDialog = ref(null);
const setOrdinaryDialog = ref(null);
// 打开设置管理员弹窗
const openClubAdminDialog = async (record, num) => {
    if (num == 1) setPresidentDialog.value.openDialog(record)
    if (num == 2) setOrdinaryDialog.value.openDialog(record)
};
</script>
<style lang="less">
.details {
    width: 100%;
}

[alt] {
    width: 100%;
}

.name {
    display: flex;
    align-items: center;
    gap: 2px;
}
</style>
