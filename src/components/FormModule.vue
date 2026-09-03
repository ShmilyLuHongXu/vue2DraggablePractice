<template>
  <el-form :model="form" label-width="140px" size="small" class="pawn-form">
    <!-- 类型筛选 -->
    <el-row :gutter="16" class="pawn-form__row">
      <el-col :span="6">
        <el-form-item label="经营范围:" label-width="90px">
          <el-select
            v-model="form.businessScope"
            placeholder="请选择"
            clearable
            style="width: 100%"
            @change="onScopeChange"
          >
            <el-option
              v-for="item in businessScopeOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="一级类型:" label-width="90px">
          <el-select
            v-model="form.typeLevel1"
            placeholder="请选择"
            clearable
            style="width: 100%"
            :disabled="!form.businessScope"
            @change="onLevel1Change"
          >
            <el-option
              v-for="item in typeLevel1Options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="二级类型:" label-width="90px">
          <el-select
            v-model="form.typeLevel2"
            placeholder="请选择"
            clearable
            style="width: 100%"
            :disabled="!form.typeLevel1"
            @change="onLevel2Change"
          >
            <el-option
              v-for="item in typeLevel2Options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="三级类型:" label-width="90px">
          <el-select
            v-model="form.typeLevel3"
            placeholder="请选择"
            clearable
            style="width: 100%"
            :disabled="!form.typeLevel2"
          >
            <el-option
              v-for="item in typeLevel3Options"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>

    <!-- 备注行 -->
    <el-row :gutter="16">
      <el-col :span="24">
        <el-form-item label="当票备注(打印):">
          <el-input v-model="form.ticketRemark" placeholder="" />
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="16">
      <el-col :span="24">
        <el-form-item label="业务备注(不打印):">
          <el-input v-model="form.businessRemark" placeholder="" />
        </el-form-item>
      </el-col>
    </el-row>

    <!-- 日期与期限 -->
    <el-row :gutter="16" class="pawn-form__row">
      <el-col :span="6">
        <el-form-item label="开始日期:">
          <el-date-picker
            v-model="form.startDate"
            type="date"
            placeholder="请选择"
            value-format="yyyy-MM-dd"
            style="width: 100%"
            @change="calcDuration"
          />
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="结束日期:">
          <el-date-picker
            v-model="form.endDate"
            type="date"
            placeholder="请选择"
            value-format="yyyy-MM-dd"
            style="width: 100%"
            @change="calcDuration"
          />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="共计:" class="pawn-form__duration">
          <el-input
            v-model="form.totalMonths"
            class="pawn-form__duration-input"
            disabled
          />
          <span class="pawn-form__unit">个月</span>
          <el-input
            v-model="form.totalDays"
            class="pawn-form__duration-input"
            disabled
          />
          <span class="pawn-form__unit">天</span>
        </el-form-item>
      </el-col>
    </el-row>

    <!-- 费率 -->
    <el-row :gutter="16" class="pawn-form__row">
      <el-col :span="6">
        <el-form-item label="月费率:">
          <el-input v-model="form.monthlyFeeRate">
            <template slot="append">%</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="月利率:">
          <el-input v-model="form.monthlyInterestRate">
            <template slot="append">%</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="综合费用收取方式:">
          <el-select
            v-model="form.feeCollectionMethod"
            placeholder="请选择"
            style="width: 100%"
          >
            <el-option
              v-for="item in feeCollectionOptions"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>

    <!-- 综合费用 -->
    <el-row :gutter="16" class="pawn-form__row">
      <el-col :span="12">
        <el-form-item label="综合费用 实收:">
          <el-input v-model="form.feeActual">
            <template slot="append">元</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="应收:">
          <el-input v-model="form.feeReceivable" disabled>
            <template slot="append">元</template>
          </el-input>
        </el-form-item>
      </el-col>
    </el-row>

    <!-- 交付金额 -->
    <el-row :gutter="16" class="pawn-form__row">
      <el-col :span="12">
        <el-form-item label="交付金额 实付:">
          <el-input v-model="form.payActual">
            <template slot="append">元</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="应付:">
          <el-input v-model="form.payPayable" disabled>
            <template slot="append">元</template>
          </el-input>
        </el-form-item>
      </el-col>
    </el-row>

    <!-- 人员 -->
    <el-row :gutter="16" class="pawn-form__row">
      <el-col :span="8">
        <el-form-item label="复核人:">
          <el-input v-model="form.reviewer" />
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="经办人:">
          <el-input v-model="form.handler" />
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item label="保管人:">
          <el-input v-model="form.custodian" />
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<script>
function parseDate(str) {
  if (!str) return null;
  const parts = str.split("-").map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

const typeCascadeMap = {
  movable: {
    jewelry: {
      ring: [{ label: "钻戒", value: "ring_diamond" }],
      necklace: [{ label: "金项链", value: "necklace_gold" }],
    },
    watch: {
      mechanical: [{ label: "机械表", value: "watch_mechanical" }],
      quartz: [{ label: "石英表", value: "watch_quartz" }],
    },
  },
  immovable: {
    house: {
      residential: [{ label: "住宅", value: "house_residential" }],
      commercial: [{ label: "商铺", value: "house_commercial" }],
    },
    land: {
      industrial: [{ label: "工业用地", value: "land_industrial" }],
    },
  },
};

const businessScopeOptions = [
  { label: "动产", value: "movable" },
  { label: "不动产", value: "immovable" },
];

const level1LabelMap = {
  jewelry: "珠宝首饰",
  watch: "名表",
  house: "房产",
  land: "土地",
};

const level2LabelMap = {
  ring: "戒指",
  necklace: "项链",
  mechanical: "机械表",
  quartz: "石英表",
  residential: "住宅",
  commercial: "商铺",
  industrial: "工业用地",
};

function defaultForm() {
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const d = String(today.getDate()).padStart(2, "0");
  return {
    businessScope: "",
    typeLevel1: "",
    typeLevel2: "",
    typeLevel3: "",
    ticketRemark: "",
    businessRemark: "",
    startDate: `${y}-${m}-${d}`,
    endDate: "",
    totalMonths: "",
    totalDays: "",
    monthlyFeeRate: "0",
    monthlyInterestRate: "0",
    feeCollectionMethod: "pre",
    feeActual: "",
    feeReceivable: "",
    payActual: "",
    payPayable: "",
    reviewer: "",
    handler: "",
    custodian: "",
  };
}

export default {
  name: "FormModule",
  props: {
    data: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      form: defaultForm(),
      businessScopeOptions,
      feeCollectionOptions: [
        { label: "费用前收", value: "pre" },
        { label: "费用后收", value: "post" },
        { label: "分期收取", value: "installment" },
      ],
    };
  },
  watch: {
    data: {
      immediate: true,
      handler(val) {
        if (val && typeof val === "object") {
          this.form = { ...defaultForm(), ...val };
          this.calcDuration();
        }
      },
    },
  },
  computed: {
    typeLevel1Options() {
      const scope = this.form.businessScope;
      if (!scope || !typeCascadeMap[scope]) return [];
      return Object.keys(typeCascadeMap[scope]).map((key) => ({
        label: level1LabelMap[key] || key,
        value: key,
      }));
    },
    typeLevel2Options() {
      const { businessScope, typeLevel1 } = this.form;
      const children = typeCascadeMap[businessScope]?.[typeLevel1];
      if (!children) return [];
      return Object.keys(children).map((key) => ({
        label: level2LabelMap[key] || key,
        value: key,
      }));
    },
    typeLevel3Options() {
      const { businessScope, typeLevel1, typeLevel2 } = this.form;
      return typeCascadeMap[businessScope]?.[typeLevel1]?.[typeLevel2] || [];
    },
  },
  mounted() {
    this.calcDuration();
  },
  methods: {
    onScopeChange() {
      this.form.typeLevel1 = "";
      this.form.typeLevel2 = "";
      this.form.typeLevel3 = "";
    },
    onLevel1Change() {
      this.form.typeLevel2 = "";
      this.form.typeLevel3 = "";
    },
    onLevel2Change() {
      this.form.typeLevel3 = "";
    },
    calcDuration() {
      const start = parseDate(this.form.startDate);
      const end = parseDate(this.form.endDate);
      if (!start || !end || end < start) {
        this.form.totalMonths = "";
        this.form.totalDays = "";
        return;
      }
      let months =
        (end.getFullYear() - start.getFullYear()) * 12 +
        (end.getMonth() - start.getMonth());
      let days = end.getDate() - start.getDate();
      if (days < 0) {
        months -= 1;
        const prevMonth = new Date(end.getFullYear(), end.getMonth(), 0);
        days += prevMonth.getDate();
      }
      this.form.totalMonths = String(months);
      this.form.totalDays = String(days);
    },
  },
};
</script>

<style scoped>
.pawn-form {
  background: #fff;
  padding: 8px 12px 4px;
  max-width: 100%;
}

.pawn-form >>> .el-form-item {
  margin-bottom: 10px;
}

.pawn-form >>> .el-form-item__label {
  color: #303133;
  font-weight: normal;
  padding-right: 8px;
}

.pawn-form__row {
  margin-top: 0;
}

.pawn-form__duration >>> .el-form-item__content {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
}

.pawn-form__duration-input {
  width: 72px;
  flex-shrink: 0;
}

.pawn-form__duration-input + .pawn-form__unit {
  margin-left: 4px;
}

.pawn-form__unit {
  color: #606266;
  font-size: 13px;
  white-space: nowrap;
  margin-right: 12px;
}

.pawn-form >>> .el-input.is-disabled .el-input__inner {
  background-color: #f5f7fa;
  color: #606266;
}
</style>
