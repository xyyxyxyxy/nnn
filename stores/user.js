export const useUserStore = defineStore('user', () => {
  const userInfo = ref({
    username: '默认名称',
    password: '默认密码',
    email: '默认邮箱',
  })
  return {
    userInfo
  }
})
