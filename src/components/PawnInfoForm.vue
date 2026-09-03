<template>
  <el-form
    :model="form"
    label-width="110px"
    size="small"
    class="pawn-info-form"
  >
    <!-- 收当信息 -->
    <div class="pawn-info-form__section">
      <div class="pawn-info-form__section-title">收当信息:</div>
      <el-row :gutter="16">
        <el-col :span="8">
          <el-form-item label="当票号:">
            <el-input v-model="form.ticketNo" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="典当流水号:">
            <el-input v-model="form.pawnSerialNo" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="当户名称:">
            <el-input v-model="form.customerName" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="16">
        <el-col :span="12">
          <el-form-item label="联系人:">
            <el-input v-model="form.contactPerson" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="联系电话:">
            <el-input v-model="form.contactPhone" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="16">
        <el-col :span="12">
          <el-form-item label="开始日期:">
            <el-date-picker
              v-model="form.pawnStartDate"
              type="date"
              placeholder="请选择"
              value-format="yyyy-MM-dd"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="结束日期:">
            <el-date-picker
              v-model="form.pawnEndDate"
              type="date"
              placeholder="请选择"
              value-format="yyyy-MM-dd"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </div>

    <!-- 续当信息 -->
    <div class="pawn-info-form__section">
      <div class="pawn-info-form__section-title">续当信息:</div>
      <el-row :gutter="16">
        <el-col :span="8">
          <el-form-item label="续当凭证号:">
            <el-input v-model="form.renewVoucherNo" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="续当流水号:">
            <el-input v-model="form.renewSerialNo" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="续当次数:">
            <el-input v-model="form.renewCount" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="16">
        <el-col :span="8">
          <el-form-item label="续当费用:">
            <el-input v-model="form.renewFee" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="开始日期:">
            <el-date-picker
              v-model="form.renewStartDate"
              type="date"
              placeholder="请选择"
              value-format="yyyy-MM-dd"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="结束日期:">
            <el-date-picker
              v-model="form.renewEndDate"
              type="date"
              placeholder="请选择"
              value-format="yyyy-MM-dd"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </div>

    <!-- 当物信息 -->
    <div class="pawn-info-form__section">
      <div class="pawn-info-form__section-title">当物信息:</div>
      <el-row :gutter="16">
        <el-col :span="8">
          <el-form-item label="当物到期日期:" label-width="110px">
            <el-date-picker
              v-model="form.goodsExpiryDate"
              type="date"
              placeholder="请选择"
              value-format="yyyy-MM-dd"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="注销状态:">
            <el-input v-model="form.cancelStatus" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-for="(item, index) in form.goodsList" :key="index" :gutter="16">
        <el-col :span="8">
          <el-form-item :label="goodsNameLabels[index]">
            <el-input v-model="item.name" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="典当金额:">
            <el-input v-model="item.amount" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="当物数量:">
            <el-input v-model="item.quantity" />
          </el-form-item>
        </el-col>
      </el-row>
    </div>
  </el-form>
</template>

<script>
function defaultForm() {
  return {
    ticketNo: "",
    pawnSerialNo: "",
    customerName: "",
    contactPerson: "",
    contactPhone: "",
    pawnStartDate: "",
    pawnEndDate: "",
    renewVoucherNo: "",
    renewSerialNo: "",
    renewCount: "",
    renewFee: "",
    renewStartDate: "",
    renewEndDate: "",
    goodsExpiryDate: "",
    cancelStatus: "",
    goodsList: [
      { name: "", amount: "", quantity: "" },
      { name: "", amount: "", quantity: "" },
      { name: "", amount: "", quantity: "" },
    ],
  };
}

export default {
  name: "PawnInfoForm",
  props: {
    data: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      form: defaultForm(),
      goodsNameLabels: ["第一当物名称:", "第二当物名称:", "第三当物名称:"],
    };
  },
  watch: {
    data: {
      immediate: true,
      handler(val) {
        if (val && typeof val === "object") {
          this.form = {
            ...defaultForm(),
            ...val,
            goodsList: val.goodsList || defaultForm().goodsList,
          };
        }
      },
    },
  },
};
</script>

<style scoped>
.pawn-info-form {
  background: #fff;
}

.pawn-info-form__section + .pawn-info-form__section {
  margin-top: 4px;
}

.pawn-info-form__section-title {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
}

.pawn-info-form >>> .el-form-item {
  margin-bottom: 10px;
}

.pawn-info-form >>> .el-form-item__label {
  color: #303133;
  font-weight: normal;
  padding-right: 8px;
}
</style>
