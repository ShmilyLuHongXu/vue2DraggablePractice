<template>
  <div class="pawn-form-page">
    <el-card class="pawn-form-page__card" shadow="never">
      <form-module />
    </el-card>
  </div>
</template>

<script>
import FormModule from "@/components/FormModule.vue";

export default {
  name: "PawnFormPage",
  components: {
    FormModule,
  },
};
</script>

<style scoped>
.pawn-form-page {
  padding: 24px;
  box-sizing: border-box;
}

.pawn-form-page__card {
  max-width: 1200px;
  margin: 0 auto;
}

.pawn-form-page__card >>> .el-card__body {
  padding: 20px 24px 12px;
}
</style>
