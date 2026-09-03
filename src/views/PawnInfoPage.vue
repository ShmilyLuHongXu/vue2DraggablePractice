<template>
  <div class="pawn-info-page">
    <el-card class="pawn-info-page__card" shadow="never">
      <pawn-info-form />
    </el-card>
  </div>
</template>

<script>
import PawnInfoForm from "@/components/PawnInfoForm.vue";

export default {
  name: "PawnInfoPage",
  components: {
    PawnInfoForm,
  },
};
</script>

<style scoped>
.pawn-info-page {
  padding: 24px;
  box-sizing: border-box;
}

.pawn-info-page__card {
  max-width: 1200px;
  margin: 0 auto;
}

.pawn-info-page__card >>> .el-card__body {
  padding: 20px 24px 12px;
}
</style>
