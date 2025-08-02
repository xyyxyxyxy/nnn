<!-- pages/index.vue -->
<script setup>
// 服务端预取数据（SSR）
// 代码中自动适配本地/线上环境
const baseURL = process.dev
    ? 'http://localhost:3000'
    : `https://${process.env.VERCEL_URL}`

const { data: posts } = await useFetch(`${baseURL}/api/posts`)
// const { data: posts } = await useFetch('/api/posts')
</script>

<template>
    <div>
        <h1>最新文章</h1>
        <ul>
            <li v-for="post in posts" :key="post.id">
                {{ post.title }}
            </li>
        </ul>
    </div>
</template>
