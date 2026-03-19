<template>
    <el-drawer v-model="showDrawer" :title="type == 1 ? '新增' : '编辑'" size="50%" :destroy-on-close="true"
        @close="handleCancel">
        <el-form ref="ruleFormRef" :model="form" label-width="auto" :rules="rules">
            <el-form-item label="活动名称" prop="name">
                <el-input v-model="form.name" placeholder="请输入活动名称" clearable />
            </el-form-item>
            <el-form-item label="活动时间" prop="time">
                <el-date-picker style="width: 100%;" v-model="form.time" type="datetime" placeholder="请选择活动时间"
                    format="YYYY-MM-DD HH:mm" value-format="YYYY-MM-DD HH:mm" />
            </el-form-item>
            <el-form-item label="活动地点" prop="address">
                <el-input v-model="form.address" placeholder="请输入活动地点" clearable />
            </el-form-item>
            <el-form-item label="活动对象" prop="object">
                <el-input v-model="form.object" placeholder="请输入活动对象" clearable />
            </el-form-item>
            <el-form-item label="活动简介" prop="introduce">
                <el-input v-model="form.introduce" :rows="5" type="textarea" placeholder="请输入活动简介" clearable />
            </el-form-item>
            <el-form-item label="举办方" prop="organizer">
                <el-input v-model="form.organizer" placeholder="请输入举办方" clearable />
            </el-form-item>
            <el-form-item label="报名截止时间" prop="deadline">
                <el-date-picker style="width: 100%;" v-model="form.deadline" type="date" placeholder="请选择报名截止时间"
                    format="YYYY-MM-DD" value-format="YYYY-MM-DD" />
            </el-form-item>
            <el-form-item label="报名限制人数" prop="number">
                <el-input v-model.number="form.number" placeholder="请输入报名限制人数" clearable />
            </el-form-item>
               <el-form-item label="活动积分" prop="point">
                <el-input v-model.number="form.point" placeholder="请输入活动积分" clearable />
            </el-form-item>
            <el-form-item label="封面图片" prop="picture">
                <el-upload :class="{ hide: form.picture.length !== 0 }" action="" accept="image/*" :limit="1"
                    :on-exceed="handleExceed" :http-request="handleUpload" :before-upload="beforeUpload"
                    list-type="picture-card" :on-remove="handleRemove" :on-preview="handlePictureCardPreview"
                    :fileList="fileList">
                    <el-icon>
                        <Plus />
                    </el-icon>
                </el-upload>
            </el-form-item>
            <el-form-item label="详情" prop="details">
                <div style="border: 1px solid #dcdfe6;border-radius: 4px;overflow: hidden;">
                    <Toolbar style="border-bottom: 1px solid #dcdfe6" :editor="editorRef" :defaultConfig="toolbarConfig"
                        mode="default" />
                    <Editor style="height: 300px; width: 100%;" v-model="form.details" :defaultConfig="editorConfig"
                        mode="simple" @onCreated="handleCreated" />
                </div>
            </el-form-item>
            <el-form-item label="报名信息">
                <el-button @click="onAdd">添加</el-button>
            </el-form-item>
            <el-form-item label=" " v-if="informationArr.length">
                <div class="table-wrapper">
                    <table>
                        <colgroup>
                            <col />
                            <col />
                            <col style="width: 100px;" />
                        </colgroup>
                        <thead>
                            <tr>
                                <th class="no">标题</th>
                                <th>输入类型</th>
                                <th>操作</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(item, index) in informationArr" :key="index">
                                <td>
                                    <el-input v-model="item.title" placeholder="请输入标题" />
                                </td>
                                <td>
                                    <el-select v-model="item.type" placeholder="请选择类型">
                                        <el-option :key="1" label="输入文字" :value="1" />
                                        <el-option :key="2" label="上传图片" :value="2" />
                                    </el-select>
                                </td>
                                <td> <el-button type="danger" danger size="small"
                                        @click="onDelete(index)">删除</el-button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </el-form-item>
        </el-form>
        <template #footer>
            <div>
                <el-button @click="handleCancel">取消</el-button>
                <el-button type="primary" @click="handleConfirm" :loading="loading">确定</el-button>
            </div>
        </template>
    </el-drawer>
    <el-dialog v-model="dialogVisible">
        <img style="width: 100%;" :src="dialogImageUrl" alt="Preview Image" />
    </el-dialog>
</template>
<script setup>
import { ref, reactive, nextTick, shallowRef, onBeforeUnmount } from 'vue';
import { Plus } from '@element-plus/icons-vue';
import { ElMessage } from 'element-plus';
import { upload } from '@/api/upload.js';
import { add, edit } from '@/api/activity.js';
import { addPrefixToRichText } from '@/tool/index';
// 使用wangeditor
import '@wangeditor/editor/dist/css/style.css'; // 引入 css
import { Editor, Toolbar } from '@wangeditor/editor-for-vue';
const role = localStorage.getItem('role');
const globalUrl = import.meta.env.VITE_BASE_URL;
const userInfo = JSON.parse(localStorage.getItem('userInfo'));
const emits = defineEmits(['success']);
const showDrawer = ref(false);
const ruleFormRef = ref();
const loading = ref(false);
const fileList = ref([]);
const type = ref(1);
const form = reactive({
    id: null,
    time: '',
    address: '',
    name: '',
    object: '',
    introduce: '',
    organizer: '',
    club_id: role == 1 ? null : userInfo.club_id,
    user_id: role == 1 ? null : userInfo.id,
    number: '',
    deadline: '',
    details: '',
    picture: [],
    point:0
});
const rules = reactive({
    name: [
        {
            required: true,
            message: '请输入活动名称',
            trigger: 'change',
        },
    ],
        point: [
        {
            required: true,
            message: '请输入活动积分',
            trigger: 'change',
        },
    ],
    time: [
        {
            required: true,
            message: '请输入活动时间',
            trigger: 'change',
        },
    ],
    address: [
        {
            required: true,
            message: '请输入活动地点',
            trigger: 'change',
        },
    ],

    object: [
        {
            required: true,
            message: '请输入活动对象',
            trigger: 'change',
        },
    ],
    introduce: [
        {
            required: true,
            message: '请输入活动简介',
            trigger: 'change',
        },
    ],
    organizer: [
        {
            required: true,
            message: '请输入举办方',
            trigger: 'change',
        },
    ],
    picture: [
        {
            required: true,
            message: '请上传图片',
            trigger: 'change',
        },
    ],
    deadline: [
        {
            required: true,
            message: '请选择日期',
            trigger: 'change',
        },
    ],
    number: [
        {
            required: true,
            message: '请输入报名限制人数',
            trigger: 'change',
        },
        ,
        { type: 'number', message: '报名限制人数必须是数字' }
    ],
    details: [
        {
            required: true,
            message: '请输入详情',
            trigger: 'change',
            validator: (rule, value, callback) => {
                if (value === '') {
                    callback(new Error('请输入详情'))
                } else {
                    const text = value.replace(/<[^>]*>/g, ''); // 去除HTML标签  
                    if (text.trim() === '') {
                        callback(new Error('请输入详情'))
                    }
                    callback()
                }
            }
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
            form.picture = record.picture.split(',').map((item) => {
                return { url: item }
            });
            fileList.value = record.picture.split(',').map((item) => {
                return { url: import.meta.env.VITE_BASE_URL + item }
            });
            form.details = addPrefixToRichText(record.details);
            informationArr.value = record.information ? JSON.parse(record.information) : [];
        })
    }

};
// 取消
const handleCancel = () => {
    ruleFormRef.value.resetFields();
    fileList.value = [];
    form.picture = [];
    form.id = null;
    showDrawer.value = false;
};
const handleExceed = () => {
    ElMessage.warning('只能上传一张照片');
}
const handleRemove = (file) => {
    form.picture = form.picture.filter((item) => {
        if (file.name) {
            return !item.url.includes(file.name);
        } else {
            return !file.url.includes(item.url);
        };
    });
};
const handleUpload = (file) => {
    let formData = new FormData();
    formData.append("file", file.file);
    upload(formData).then(({ result }) => {
        form.picture.push({ url: result.url });
    });
};
const beforeUpload = (file) => {
    if (!file.type.startsWith('image')) {
        ElMessage.warning('请上传图片');
        return false
    };
};
const dialogImageUrl = ref('')
const dialogVisible = ref(false)
const handlePictureCardPreview = (uploadFile) => {
    dialogImageUrl.value = uploadFile.url
    dialogVisible.value = true
}
// 确定
const handleConfirm = async () => {
    const hasEmptyField = informationArr.value.some(obj =>
        Object.values(obj).some(v => v === '' || v == null)
    );

    await ruleFormRef.value.validate(async (valid) => {

        if (valid) {
            if (hasEmptyField) return ElMessage.error('报名信息每一项必填');
            try {
                loading.value = true;
                const temp = form.picture.map((item) => {
                    return item.url;
                }).join(',');
                const api = type.value == 1 ? add : edit;
                const params = { ...form, picture: temp, information: informationArr.value.length ? JSON.stringify(informationArr.value) : '' };
                if (role == 2) {
                    params.c_status = 2
                }
                await api(params);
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
// wangeditor
// 编辑器实例，必须用 shallowRef
const editorRef = shallowRef();
const toolbarConfig = {}
const editorConfig = { placeholder: '请输入内容...', MENU_CONF: {} };
editorConfig.MENU_CONF['uploadImage'] = {
    server: globalUrl + '/api/upload',
    timeout: 60 * 1000,
    fieldName: 'file',
    headers: {
        Accept: 'application/json',
        Authorization: localStorage.getItem('token'),
    },
    maxFileSize: 10 * 1024 * 1024, // 10M
    onBeforeUpload(file) {
        return file
    },
    onProgress(progress) {
        console.log('onProgress', progress)
    },
    onSuccess(file, res) {
        console.log('onSuccess', file, res)
    },
    onFailed(file, res) {
        // createMessage.error(res.message);
        console.log('onFailed', file, res)
    },
    onError(file, err, res) {
        // createMessage.error(err.message);
        console.error('onError', file, err, res)
    },
    customInsert(res, insertFn) {
        let url = globalUrl + res.result.url
        insertFn(url);
    },
};
const handleCreated = (editor) => {
    editorRef.value = editor // 记录 editor 实例，重要！
}
onBeforeUnmount(() => {
    const editor = editorRef.value
    if (editor == null) return
    editor.destroy()
});
const defaultObj = {
    title: '',
    type: 1,
}
const informationArr = ref([]);
// 添加信息
const onAdd = () => {
    informationArr.value.push(JSON.parse(JSON.stringify(defaultObj)))
};
const onDelete = (index) => {
    informationArr.value.splice(index, 1);
};
</script>
<style scoped>
.hide :deep(.el-upload--picture-card) {
    display: none !important;
}

.table-wrapper {
    border: 1px solid #d9d9d9;
    border-radius: 6px;
    overflow: hidden;
    width: 100%;
    border-bottom: none;
    margin-bottom: 24px;
}

.no {
    border-left: none;
}

table {
    width: 100%;
    border-collapse: collapse;
    table-layout: fixed;
}

th,
td {
    border-left: 1px solid #d9d9d9;
    border-bottom: 1px solid #d9d9d9;
    padding: 6px;
    text-align: center;
}

th {
    background-color: #fafafa;
}
</style>
