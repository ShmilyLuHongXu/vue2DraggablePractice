<template>
  <div class="container">
    <!-- 左侧页面 -->
    <div class="left">
      <h3>页面</h3>
      <draggable
        v-model="pageModules"
        :group="{ name: 'modules', pull: true, put: true }"
        class="drop-area"
        @add="onAddToPage"
        ghost-class="drop-placeholder"
      >
        <component
          v-for="mod in pageModules"
          :key="mod.uid"
          :is="mod.component"
          class="module"
          :data="mod.data"
        />
      </draggable>
    </div>
    <!-- 右侧模块区 -->
    <div class="right">
      <h3>模块区</h3>
      <draggable
        v-model="availableModules"
        :group="{ name: 'modules', pull: 'clone', put: false }"
        :clone="cloneModule"
        class="module-list"
      >
        <div v-for="mod in availableModules" :key="mod.id" class="module">
          <img
            :src="mod.img"
            :alt="mod.name"
            style="width: 100%; height: 80px; object-fit: contain"
          />
          <div style="text-align: center; margin-top: 4px">{{ mod.name }}</div>
        </div>
      </draggable>
    </div>
  </div>
</template>

<script>
import draggable from "vuedraggable";
import TableModule from "./components/TableModule.vue";
import FormModule from "./components/FormModule.vue";
import TreeModule from "./components/TreeModule.vue";
import TemplateModule from "./components/TemplateModule.vue";

export default {
  components: {
    draggable,
    TableModule,
    FormModule,
    TreeModule,
    TemplateModule,
  },
  data() {
    return {
      // 左侧页面已添加的模块
      pageModules: [],
      // 右侧可用模块
      availableModules: [
        {
          id: 1,
          name: "表格",
          component: "TableModule",
          img: require("@/assets/table.png"),
        },
        {
          id: 2,
          name: "表单",
          component: "FormModule",
          img: require("@/assets/form.png"),
        },
        {
          id: 3,
          name: "树",
          component: "TreeModule",
          img: require("@/assets/tree.png"),
        },
        // 模板组件 - 支持四种模板
        {
          id: 7,
          name: "用户表格模板",
          component: "TemplateModule",
          img: require("@/assets/table.png"),
          templateType: "userTable",
        },
        {
          id: 8,
          name: "搜索表单模板",
          component: "TemplateModule",
          img: require("@/assets/form.png"),
          templateType: "searchForm",
        },
        {
          id: 9,
          name: "组织架构树模板",
          component: "TemplateModule",
          img: require("@/assets/tree.png"),
          templateType: "orgTree",
        },
        {
          id: 10,
          name: "产品卡片模板",
          component: "TemplateModule",
          img: require("@/assets/logo.png"),
          templateType: "productCard",
        },
      ],
    };
  },
  methods: {
    // 拖拽时克隆模块
    cloneModule(module) {
      return {
        ...module,
        uid: Date.now() + Math.random(),
        data: null,
        templateType: module.templateType, // 确保模板类型被复制
      };
    },
    // 拖拽到左侧页面时的处理
    async onAddToPage(evt) {
      const mod = this.pageModules[evt.newIndex];
      // 判断是否已存在同类型模块（可根据id或templateType唯一性来判断）
      const exists = this.pageModules.some((m, idx) => {
        // 排除刚添加的自己
        if (idx === evt.newIndex) return false;
        // 模板区的唯一性可以用id或templateType
        return (
          m.id === mod.id ||
          (mod.templateType && m.templateType === mod.templateType)
        );
      });
      if (exists) {
        // 移除刚添加的重复模块
        this.pageModules.splice(evt.newIndex, 1);
        this.$message && this.$message.warning("该模块只能添加一次！");
        return;
      }
      const data = await this.fetchModuleData(mod.component, mod.templateType);
      this.$set(this.pageModules[evt.newIndex], "data", data);
    },
    // 根据模块类型请求数据
    async fetchModuleData(type, templateType) {
      // 这里用 setTimeout 模拟异步请求，实际用 axios/fetch
      return new Promise((resolve) => {
        setTimeout(() => {
          if (type === "TableModule")
            resolve([
              { name: "张三", age: 18 },
              { name: "李四", age: 20 },
            ]);
          else if (type === "FormModule")
            resolve({ username: "", password: "" });
          else if (type === "TreeModule")
            resolve([{ label: "节点1", children: [] }]);
          else if (type === "TemplateModule") {
            // 根据模板类型返回不同的配置
            const templateConfigs = {
              userTable: {
                type: "table",
                title: "用户管理表格",
                description: "用户信息管理表格模板",
                columns: [
                  { prop: "id", label: "ID", width: "80" },
                  { prop: "name", label: "姓名", width: "120" },
                  { prop: "email", label: "邮箱", width: "200" },
                  { prop: "role", label: "角色", width: "100" },
                  { prop: "status", label: "状态", width: "100" },
                ],
                data: [
                  {
                    id: 1,
                    name: "张三",
                    email: "zhangsan@example.com",
                    role: "管理员",
                    status: "活跃",
                  },
                  {
                    id: 2,
                    name: "李四",
                    email: "lisi@example.com",
                    role: "用户",
                    status: "活跃",
                  },
                  {
                    id: 3,
                    name: "王五",
                    email: "wangwu@example.com",
                    role: "用户",
                    status: "禁用",
                  },
                ],
              },
              searchForm: {
                type: "form",
                title: "高级搜索表单",
                description: "多条件搜索表单模板",
                inline: true,
                showButtons: true,
                fields: [
                  {
                    name: "keyword",
                    label: "关键词",
                    placeholder: "请输入搜索关键词",
                    inputType: "text",
                  },
                  {
                    name: "category",
                    label: "分类",
                    placeholder: "请选择分类",
                    inputType: "text",
                  },
                  {
                    name: "dateRange",
                    label: "日期范围",
                    placeholder: "请选择日期范围",
                    inputType: "text",
                  },
                  {
                    name: "status",
                    label: "状态",
                    placeholder: "请选择状态",
                    inputType: "text",
                  },
                ],
              },
              orgTree: {
                type: "tree",
                title: "组织架构树",
                description: "公司组织架构展示",
                expandAll: true,
                props: {
                  children: "children",
                  label: "name",
                },
                data: [
                  {
                    name: "总公司",
                    children: [
                      {
                        name: "技术部",
                        children: [
                          { name: "前端组" },
                          { name: "后端组" },
                          { name: "测试组" },
                        ],
                      },
                      {
                        name: "产品部",
                        children: [
                          { name: "产品设计组" },
                          { name: "产品运营组" },
                        ],
                      },
                      {
                        name: "市场部",
                        children: [{ name: "销售组" }, { name: "推广组" }],
                      },
                    ],
                  },
                ],
              },
              productCard: {
                type: "card",
                title: "产品展示卡片",
                description: "产品信息卡片展示",
                showActions: true,
                data: [
                  {
                    id: 1,
                    title: "iPhone 15 Pro",
                    content:
                      "<p>最新款iPhone，搭载A17 Pro芯片，支持5G网络</p><p>价格: ¥7999</p>",
                  },
                  {
                    id: 2,
                    title: "MacBook Pro 14",
                    content:
                      "<p>专业级笔记本电脑，M3芯片，14英寸Retina显示屏</p><p>价格: ¥14999</p>",
                  },
                  {
                    id: 3,
                    title: "iPad Air",
                    content:
                      "<p>轻薄平板电脑，M2芯片，支持Apple Pencil</p><p>价格: ¥4799</p>",
                  },
                ],
              },
            };
            resolve(templateConfigs[templateType] || {});
          } else resolve(null);
        }, 500);
      });
    },
  },
};
</script>

<style>
.container {
  display: flex;
  height: 100vh;
  padding-right: 320px;
}
.left,
.right {
  flex: 1;
  padding: 20px;
  border: 1px solid #eee;
  box-sizing: border-box;
}
.left {
  background: #f9f9f9;
}
.right {
  background: #fff;
  position: fixed;
  right: 0;
  top: 0;
  width: 320px;
  height: 100vh;
  overflow: auto;
  border-left: 1px solid #eee;
  z-index: 1000;
}
.drop-area,
.module-list {
  min-height: 300px;
  border: 1px dashed #ccc;
  padding: 10px;
}
.drop-placeholder {
  background: #fafaff !important;
  border: 2px dashed #888 !important;
  min-height: 40px;
  margin: 8px 0;
  border-radius: 4px;
  opacity: 1 !important;
}
.module {
  background: #e3e3ff;
  margin: 8px 0;
  padding: 10px;
  border-radius: 4px;
  cursor: grab;
}
</style>
