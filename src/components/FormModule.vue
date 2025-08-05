<template>
  <el-form :inline="true" :model="form" class="demo-form-inline">
    <el-form-item label="姓名">
      <el-input v-model="form.name" placeholder="请输入姓名" />
    </el-form-item>
    <el-form-item label="地址">
      <el-input v-model="form.address" placeholder="请输入地址" />
    </el-form-item>
    <el-form-item>
      <el-button type="primary" @click="onSearch">搜索</el-button>
      <el-button @click="onReset">重置</el-button>
    </el-form-item>
  </el-form>
</template>

<script>
export default {
  name: "FormModule",
  data() {
    return {
      form: {
        name: "",
        address: "",
      },
    };
  },
  methods: {
    onSearch() {
      this.$message.success("搜索: " + JSON.stringify(this.form));
    },
    onReset() {
      this.form.name = "";
      this.form.address = "";
    },
  },
};
</script>
