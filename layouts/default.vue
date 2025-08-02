<template>
  <div>
    <header class="header">
      <h1>我的网站</h1>
    </header>
    <slot />
  </div>
</template>

<style scoped lang="scss">
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  background-color: #333;
  color: white;
}
</style>
