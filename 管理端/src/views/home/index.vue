<template>
    <div>
        <el-row :gutter="10">
            <el-col :span="8">
                <el-card shadow="never">
                    <template #header>
                        <div class="card-header">
                            <span>部门数量</span>
                            <el-tag type="primary">合计</el-tag>
                        </div>
                    </template>
                    <div class="content">
                        <el-statistic title="" :value="outputClub" />
                        <img src="@/assets/1.png" alt="" class="img">
                    </div>
                </el-card>
            </el-col>
            <el-col :span="8">
                <el-card shadow="never">
                    <template #header>
                        <div class="card-header">
                            <span>用户数量</span>
                            <el-tag type="success">合计</el-tag>
                        </div>
                    </template>
                    <div class="content">
                        <el-statistic title="" :value="outputUser" />
                        <img src="@/assets/2.png" alt="" class="img">
                    </div>
                </el-card>
            </el-col>
            <el-col :span="8">
                <el-card shadow="never">
                    <template #header>
                        <div class="card-header">
                            <span>活动数量</span>
                            <el-tag type="danger">合计</el-tag>
                        </div>
                    </template>
                    <div class="content">
                        <el-statistic title="" :value="outputActivity" />
                        <img src="@/assets/4.png" alt="" class="img">
                    </div>
                </el-card>
            </el-col>
        </el-row>

        <el-row :gutter="10" style="margin-top: 12px;margin-bottom: 12px;">
            <el-col :span="12">
                <el-card shadow="never">
                    <template #header>
                        <div class="card-header">
                            <span>活动审核状态统计</span>
                        </div>
                    </template>
                    <div id="chart1" style="width: 100%;height: 300px;"></div>
                </el-card>
            </el-col>
            <el-col :span="12">
                <el-card shadow="never">
                    <template #header>
                        <div class="card-header">
                            <span>活动参与人数TOP10</span>
                        </div>
                    </template>
                    <div id="chart2" style="width: 100%;height: 300px;"></div>
                </el-card>
            </el-col>
        </el-row>
        <el-card shadow="never">
            <template #header>
                <div class="card-header">
                    <span>部门活动数量</span>
                </div>
            </template>
            <div id="chart3" style="width: 100%;height: 340px;padding: 20px;box-sizing: border-box;"></div>
        </el-card>

    </div>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import { useTransition } from '@vueuse/core';
import * as echarts from 'echarts';
import { activityReviewStatus, listNum, topActivityParticipation, listActivity } from '@/api/count';
const sourceUser = ref(0);
const sourceActivity = ref(0);
const sourceClub = ref(0);
const outputUser = useTransition(sourceUser, {
    duration: 1500,
});
const outputActivity = useTransition(sourceActivity, {
    duration: 1500,
});
const outputClub = useTransition(sourceClub, {
    duration: 1500,
});

const chart1Value = ref([]);
const chart2Value = ref([]);
const chart3Value = ref([]);
const initChart1 = () => {
    const chart1 = echarts.init(document.getElementById('chart1'));
    chart1.setOption({
        tooltip: {
            trigger: 'item',
        },
        legend: {
            bottom: '1%',
            left: 'center',
        },
        series: [
            {
                color: ['#5ab1ef', '#b6a2de', '#67e0e3', '#2ec7c9'],
                name: '活动审核状态统计',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#fff',
                    borderWidth: 2,
                },
                label: {
                    show: false,
                    position: 'center',
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: '12',
                        fontWeight: 'bold',
                    },
                },
                labelLine: {
                    show: false,
                },
                data: chart1Value.value,
                animationType: 'scale',
                animationEasing: 'exponentialInOut',
                animationDelay: function () {
                    return Math.random() * 100;
                },
            },
        ],
    });
};
const initChart2 = () => {
    const chart2 = echarts.init(document.getElementById('chart2'));
    chart2.setOption({
        tooltip: {
            trigger: 'item',
        },
        legend: {
            bottom: '1%',
            left: 'center',
        },
        series: [
            {
                color: ['#5ab1ef', '#b6a2de', '#67e0e3', '#2ec7c9'],
                name: '活动参与人数TOP10',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#fff',
                    borderWidth: 2,
                },
                label: {
                    show: false,
                    position: 'center',
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: '12',
                        fontWeight: 'bold',
                    },
                },
                labelLine: {
                    show: false,
                },
                data: chart2Value.value.map(item => {
                    return { name: item.activity_name, value: item.participation_count }
                }),
                animationType: 'scale',
                animationEasing: 'exponentialInOut',
                animationDelay: function () {
                    return Math.random() * 100;
                },
            },
        ],
    });
};
const initChart3 = () => {
    const chart3 = echarts.init(document.getElementById('chart3'));
    chart3.setOption({
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                lineStyle: {
                    width: 1,
                    color: '#019680',
                },
            },
        },
        grid: { left: '1%', right: '1%', top: '2  %', bottom: 0, containLabel: true },
        xAxis: {
            type: 'category',
            data: chart3Value.value.map((item) => item.name),
        },
        yAxis: {
            type: 'value',
        },
        series: [
            {
                data: chart3Value.value.map((item) => item.value),
                type: 'bar',
                barMaxWidth: 80,
            },
        ],
    });
};
onMounted(async () => {
    const { result: res } = await listNum();
    sourceClub.value = res.clubTotal;
    sourceActivity.value = res.activityTotal;
    sourceUser.value = res.userTotal;
    const { result: res1 } = await activityReviewStatus();
    chart1Value.value = res1;
    const { result: res2 } = await topActivityParticipation();
    const { result: res3 } = await listActivity();
    chart2Value.value = res2;
    chart3Value.value = res3;
    initChart1();
    initChart2();
    initChart3()


})
</script>
<style lang="less" scoped>
:deep(.el-card__header) {
    padding: 10px !important;
}

.card-header {
    font-weight: 700;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

:deep(.el-statistic__content) {
    font-size: 24px;

}

.content {
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .img {
        height: 50px;
        width: 50px;
    }
}
</style>