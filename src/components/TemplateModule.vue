<template>
  <div class="template-module">
    <!-- 根据模板类型渲染不同的内容 -->
    <div v-if="templateConfig.type === 'table'" class="table-template">
      <el-table :data="templateConfig.data" style="width: 100%">
        <el-table-column
          v-for="column in templateConfig.columns"
          :key="column.prop"
          :prop="column.prop"
          :label="column.label"
          :width="column.width"
        />
      </el-table>
    </div>

    <div v-else-if="templateConfig.type === 'form'" class="form-template">
      <el-form
        :inline="templateConfig.inline"
        :model="formData"
        class="template-form"
      >
        <el-form-item
          v-for="field in templateConfig.fields"
          :key="field.name"
          :label="field.label"
        >
          <el-input
            v-model="formData[field.name]"
            :placeholder="field.placeholder"
            :type="field.inputType || 'text'"
          />
        </el-form-item>
        <el-form-item v-if="templateConfig.showButtons">
          <el-button type="primary" @click="onSubmit">提交</el-button>
          <el-button @click="onReset">重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <div v-else-if="templateConfig.type === 'tree'" class="tree-template">
      <el-tree
        :data="templateConfig.data"
        :props="templateConfig.props"
        :default-expand-all="templateConfig.expandAll"
      />
    </div>

    <div v-else-if="templateConfig.type === 'card'" class="card-template">
      <el-card
        v-for="item in templateConfig.data"
        :key="item.id"
        class="template-card"
        :header="item.title"
      >
        <div v-html="item.content"></div>
        <div v-if="templateConfig.showActions" class="card-actions">
          <el-button size="small" type="primary">查看</el-button>
          <el-button size="small">编辑</el-button>
        </div>
      </el-card>
    </div>

    <!-- 默认显示 -->
    <div v-else class="default-template">
      <div class="template-info">
        <h4>{{ templateConfig.title || "模板组件" }}</h4>
        <p>{{ templateConfig.description || "这是一个通用模板组件" }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "TemplateModule",
  props: {
    // 接收模板配置数据
    data: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      formData: {},
    };
  },
  computed: {
    // 模板配置
    templateConfig() {
      return this.data || {};
    },
  },
  watch: {
    // 监听配置变化，初始化表单数据
    "templateConfig.fields": {
      handler(newFields) {
        if (newFields && this.templateConfig.type === "form") {
          this.initFormData();
        }
      },
      immediate: true,
    },
  },
  methods: {
    // 初始化表单数据
    initFormData() {
      const fields = this.templateConfig.fields || [];
      this.formData = {};
      fields.forEach((field) => {
        this.formData[field.name] = field.defaultValue || "";
      });
    },
    // 表单提交
    onSubmit() {
      this.$message.success("表单提交: " + JSON.stringify(this.formData));
    },
    // 表单重置
    onReset() {
      this.initFormData();
    },
  },
};
</script>

<style scoped>
.template-module {
  padding: 10px;
}

.template-card {
  margin-bottom: 10px;
}

.card-actions {
  margin-top: 10px;
  text-align: right;
}

.template-info {
  text-align: center;
  padding: 20px;
  background: #f5f5f5;
  border-radius: 4px;
}

.template-form {
  padding: 10px;
}
</style>
