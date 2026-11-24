<script setup>
import { computed, defineAsyncComponent, nextTick, onMounted, onUnmounted, ref } from "vue";
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  BookOpen,
  Download,
  Github,
  DoorOpen,
  Monitor,
  Smartphone,
  FlaskConical,
  Clock3,
  Gamepad2,
} from "lucide-vue-next";
import { links } from "./links";

const MergeGame = defineAsyncComponent(() => import("./game/MergeGame.vue"));
const projects = [
  {
    id: "metalks",
    name: "Metalks",
    number: "01",
    category: "对话与思考",
    tagline: "在对话中发现你的观念",
    description: "与 AI 对话，让思考沉淀为自己的知识与记忆。",
  },
  {
    id: "bible-talking",
    name: "Bible_talking",
    number: "02",
    category: "文字与共鸣",
    tagline: "用日常的话，找到原文的回应",
    description: "检索圣经与自定义语料，找到可引用的文字和出处。",
  },
  {
    id: "zhuzhu",
    name: "合成小诸诸",
    number: "03",
    category: "休闲小游戏",
    tagline: "让同级小球碰个面",
    description: "滑动瞄准，松手投放，试试能合成到第几级。",
  },
];
const hash = ref(location.hash);
const mainContent = ref(null);
const currentProject = computed(() => {
  // Keep old download bookmarks useful after moving actions into project pages.
  const id =
    hash.value === "#downloads"
      ? "bible-talking"
      : hash.value.replace(/^#\//, "");
  return projects.find((project) => project.id === id);
});
function updateTitle() {
  document.title = currentProject.value
    ? `${currentProject.value.name} · 颅内事务所`
    : "颅内事务所";
}
async function syncHash() {
  hash.value = location.hash;
  updateTitle();
  await nextTick();
  mainContent.value?.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}
onMounted(() => {
  updateTitle();
  window.addEventListener("hashchange", syncHash);
});
onUnmounted(() => window.removeEventListener("hashchange", syncHash));
</script>

<template>
  <a class="skip-link" href="#content" @click.prevent="mainContent?.focus()"
    >跳转到内容</a
  >
  <div class="site-shell" :class="{ 'game-shell': currentProject?.id === 'zhuzhu' }">
    <header class="site-header">
      <a class="brand" href="#/" aria-label="颅内事务所首页">
        <span class="brand-symbol"
          ><DoorOpen :size="21" :stroke-width="1.7"
        /></span>
        <span>颅内事务所</span>
      </a>
    </header>
    <main id="content" ref="mainContent" tabindex="-1">
      <section v-if="!currentProject" class="projects" aria-label="项目入口">
        <div class="project-grid">
          <a
            v-for="project in projects"
            :key="project.id"
            class="project-card project-card-link"
            :class="`${project.id}-card`"
            :href="`#/${project.id}`"
            :aria-label="project.id === 'zhuzhu' ? '开始合成小诸诸' : `查看 ${project.name} 详情`"
            :data-tooltip="project.id === 'zhuzhu' ? '进入游戏' : `查看 ${project.name} 的介绍与使用入口`"
          >
            <div class="card-top">
              <span class="category"
                >{{ project.number }} <span>/</span>
                {{ project.category }}</span
              >
              <span
                class="project-mark"
                :class="{ 'book-mark': project.id === 'bible-talking' }"
              >
                <img
                  v-if="project.id === 'metalks'"
                  src="/brand/metalks-mark.png"
                  alt=""
                  width="39"
                  height="39"
                />
                <Gamepad2 v-else-if="project.id === 'zhuzhu'" :size="31" :stroke-width="1.5" />
                <BookOpen v-else :size="31" :stroke-width="1.5" />
              </span>
            </div>
            <h2>{{ project.name }}<span class="title-dot">.</span></h2>
            <p class="project-tagline">{{ project.tagline }}</p>
            <p class="project-description">{{ project.description }}</p>
            <span class="card-direction" aria-hidden="true"
              ><ArrowRight :size="21"
            /></span>
          </a>
        </div>
      </section>
      <MergeGame v-else-if="currentProject.id === 'zhuzhu'" />
      <section
        v-else
        :key="currentProject.id"
        class="project-detail"
        :aria-labelledby="`${currentProject.id}-title`"
      >
        <a class="back-link" href="#/" data-tooltip="返回全部项目"
          ><ArrowLeft :size="16" /> 返回项目</a
        >
        <article
          class="project-card detail-card"
          :class="`${currentProject.id}-card`"
        >
          <div class="card-top">
            <span class="category"
              >{{ currentProject.number }} <span>/</span>
              {{ currentProject.category }}</span
            >
            <span
              class="project-mark"
              :class="{ 'book-mark': currentProject.id === 'bible-talking' }"
            >
              <img
                v-if="currentProject.id === 'metalks'"
                src="/brand/metalks-mark.png"
                alt=""
                width="39"
                height="39"
              />
              <BookOpen v-else :size="31" :stroke-width="1.5" />
            </span>
          </div>
          <h1 :id="`${currentProject.id}-title`">
            {{ currentProject.name }}<span class="title-dot">.</span>
          </h1>
          <p class="project-tagline">{{ currentProject.tagline }}</p>
          <p class="project-description">{{ currentProject.description }}</p>
          <div class="detail-sections">
            <section class="detail-section" aria-labelledby="web-heading">
              <h2 id="web-heading" class="section-heading">网页版</h2>
              <div
                v-if="currentProject.id === 'metalks'"
                class="detail-actions"
              >
                <a
                  class="action primary"
                  :href="links.metalks"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-tooltip="打开 www.metalks.me，日常使用推荐"
                  aria-label="打开 Metalks 稳定版（新标签页）"
                >
                  <span
                    >进入 Metalks <span class="button-badge">稳定版</span></span
                  ><ArrowUpRight :size="20" />
                </a>
                <a
                  class="action secondary"
                  :href="links.metalksStaging"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-tooltip="打开 staging.metalks.me，体验仍在迭代的新功能"
                  aria-label="体验 Metalks 测试版（新标签页）"
                >
                  <span
                    ><FlaskConical :size="16" /> 体验新版本
                    <span class="muted-label">测试版</span></span
                  ><ArrowUpRight :size="18" />
                </a>
              </div>
              <a
                v-else
                class="action primary bible-primary"
                :href="links.bible"
                target="_blank"
                rel="noopener noreferrer"
                data-tooltip="打开 Bible_talking 网页版，无需安装"
                aria-label="打开 Bible_talking 网页版（新标签页）"
              >
                <span>进入 Bible_talking</span><ArrowUpRight :size="20" />
              </a>
            </section>
            <section class="detail-section" aria-labelledby="download-heading">
              <h2 id="download-heading" class="section-heading">下载</h2>
              <div
                v-if="currentProject.id === 'metalks'"
                class="download-pending"
              >
                <div class="pending-message">
                  <Clock3 :size="18" /><span>客户端，敬请期待</span
                  ><span class="status-badge">未发布</span>
                </div>
              </div>
              <div v-else class="detail-actions">
                <a
                  class="action download-action"
                  :href="links.windows"
                  download
                  data-tooltip="Windows 10/11 x64 · 216 MB · 完整解压后运行 EXE"
                >
                  <span
                    ><Monitor :size="19" /><span
                      >Windows <small>便携版 · 216 MB</small></span
                    ></span
                  ><Download :size="19" />
                </a>
                <a
                  class="action download-action"
                  :href="links.android"
                  download
                  data-tooltip="Android 8.0+ ARM64 · 130 MB · 尚未完成真机验证"
                >
                  <span
                    ><Smartphone :size="19" /><span
                      >Android <small>离线版 · 130 MB · 实验版</small></span
                    ></span
                  ><Download :size="19" />
                </a>
              </div>
            </section>
          </div>
        </article>
      </section>
    </main>
    <footer class="site-footer">
      <span>© {{ new Date().getFullYear() }} The Inner Office</span>
      <a
        :href="links.github"
        target="_blank"
        rel="noopener noreferrer"
        data-tooltip="访问 shennoyi-trans 的 GitHub 主页"
        aria-label="访问我的 GitHub（新标签页）"
      >
        <Github :size="16" /> 在 GitHub 找到我 <ArrowUpRight :size="14" />
      </a>
    </footer>
  </div>
</template>
