<template>
  <el-table :data="tableData" style="width: 500px">
    <el-table-column prop="date" label="日期" width="120" />
    <el-table-column prop="name" label="姓名" width="120" />
    <el-table-column prop="address" label="地址" />
  </el-table>
</template>

<script>
export default {
  name: "TableModule",
  data() {
    return {
      tableData: [
        { date: "2023-01-01", name: "张三", address: "北京" },
        { date: "2023-01-02", name: "李四", address: "上海" },
        { date: "2023-01-03", name: "王五", address: "广州" },
      ],
    };
  },
};
</script>
