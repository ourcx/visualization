<script setup>
import HorizontalBar from './components/HorizontalBar.vue'
import RadarBar from './components/RadarBar.vue'
import Relation from './components/Relation.vue'
import TotalData from './components/TotalData.vue'
import MapChart from './components/MapChart.vue'
import VerticalBar from './components/VerticalBar.vue'
import RadiueBar from './components/RadiueBar.vue'
import WordCloud from './components/WordCloud.vue'
import { onMounted, ref } from 'vue'
import { getVisualization } from './api/visualiztion'



const { data } = ref()
const loadData = async () => {
  const res = await getVisualization()
  data.value = res.data
  console.log(res.data)
  //这里就有数据了
}

onMounted(() => {
  setInterval(loadData(), 5000)
  // 定时加载数据
})

</script>

<template>
  <div class="bg-[url('assets/img/bg.jpg')] bg-cover bg-center bg-screen text-white p-5 flex overflow-hidden">
    <div class="flex-1 mr-5 bg-opacity-50 bg-slate-800 p-3 flex flex-col">
      <HorizontalBar class="h-1/3 box-border pb-4" />
      <RadarBar class="h-1/3 box-border pb-4" />
      <Relation class="h-1/3" />
    </div>
    <div class="w-1/2 mr-5 flex flex-col">
      <TotalData class="bg-opacity-50 bg-slate-800 p-3" />
      <MapChart class="bg-opacity-50 bg-slate-800 p-3 mt-4 flex-1" />
    </div>
    <div class="flex-1 bg-opacity-50 bg-slate-800 p-3 flex flex-col">
      <VerticalBar class="h-1/3 box-border pb-4" />
      <RadiueBar class="h-1/3 box-border pb-4" />
      <WordCloud class="h-1/3 box-border" />
    </div>
  </div>
</template>

<style scoped lang="scss"></style>