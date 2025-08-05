<template>
  <el-tree :data="data" :props="defaultProps" />
</template>

<script>
export default {
  name: "TreeModule",
  data() {
    return {
      data: [
        {
          label: "一级 1",
          children: [{ label: "二级 1-1" }, { label: "二级 1-2" }],
        },
        {
          label: "一级 2",
          children: [{ label: "二级 2-1" }, { label: "二级 2-2" }],
        },
      ],
      defaultProps: {
        children: "children",
        label: "label",
      },
    };
  },
};
</script>
