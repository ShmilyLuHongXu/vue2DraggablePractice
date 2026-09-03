<template>
  <el-container class="app-layout">
    <el-header class="app-header" height="60px">
      <span class="app-header__title">Vue2 练习</span>
      <el-menu
        :default-active="activeMenu"
        mode="horizontal"
        router
        class="app-header__menu"
      >
        <el-menu-item index="/draggable">模块拖拽</el-menu-item>
        <el-menu-item index="/form">典当表单</el-menu-item>
        <el-menu-item index="/pawn-info">典当信息</el-menu-item>
      </el-menu>
    </el-header>
    <el-main class="app-main">
      <router-view />
    </el-main>
  </el-container>
</template>

<script>
export default {
  name: "App",
  computed: {
    activeMenu() {
      return this.$route.path;
    },
  },
};
</script>

<style>
html,
body,
#app {
  height: 100%;
  margin: 0;
}

.app-layout {
  height: 100%;
}

.app-header {
  display: flex;
  align-items: center;
  padding: 0 24px;
  background: #fff;
  border-bottom: 1px solid #e6e6e6;
  box-sizing: border-box;
}

.app-header__title {
  font-size: 18px;
  font-weight: 500;
  color: #303133;
  margin-right: 40px;
  white-space: nowrap;
}

.app-header__menu {
  flex: 1;
  border-bottom: none;
}

.app-header__menu.el-menu--horizontal > .el-menu-item {
  height: 60px;
  line-height: 60px;
}

.app-main {
  padding: 0;
  height: calc(100% - 60px);
  overflow: auto;
  background: #f0f2f5;
}
</style>
