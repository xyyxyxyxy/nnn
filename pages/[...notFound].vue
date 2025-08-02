<template>
  <div class="[...notFound]">[...notFound]</div>
</template>

<script setup lang='ts'>
import { ref, reactive, toRefs, onBeforeMount, onMounted, computed } from 'vue'
definePageMeta({
  title: '404找不到咯',
  meta: [
    { name: 'description', content: '不知道' }
  ]
});
</script>
<style lang="scss" scoped></style>