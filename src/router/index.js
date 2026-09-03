import Vue from "vue";
import VueRouter from "vue-router";
import DraggablePage from "@/views/DraggablePage.vue";
import PawnFormPage from "@/views/PawnFormPage.vue";
import PawnInfoPage from "@/views/PawnInfoPage.vue";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    redirect: "/draggable",
  },
  {
    path: "/draggable",
    name: "Draggable",
    component: DraggablePage,
    meta: { title: "模块拖拽" },
  },
  {
    path: "/form",
    name: "Form",
    component: PawnFormPage,
    meta: { title: "典当表单" },
  },
  {
    path: "/pawn-info",
    name: "PawnInfo",
    component: PawnInfoPage,
    meta: { title: "典当信息" },
  },
];

const router = new VueRouter({
  mode: "hash",
  routes,
});

export default router;
