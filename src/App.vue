<script setup>
import { computed, defineAsyncComponent, nextTick, onMounted, onUnmounted, ref } from "vue";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Github,
  Monitor,
  Smartphone,
  FlaskConical,
  Clock3,
} from "lucide-vue-next";
import MusicToggle from "./MusicToggle.vue";
import ProjectIcon from "./ProjectIcon.vue";
import SiteWordmark from "./SiteWordmark.vue";
import { links } from "./links";

const MergeGame = defineAsyncComponent(() => import("./game/MergeGame.vue"));
const projects = [
  {
    id: "metalks",
    name: "Metalks",
    tagline: "和 AI 接着聊上次的话题",
    description: "开启长期记忆后，AI 可以参考之前的对话和笔记，你不用从头讲起。",
  },
  {
    id: "bible-talking",
    name: "Bible_talking",
    tagline: "只记得大意，也能查经文",
    description: "试着搜「别为明天的事发愁」，看看相关经文的出处和上下文。你也可以在自己导入的文本里查找原句。",
  },
  {
    id: "zhuzhu",
    name: "合成小诸诸",
    tagline: "这一局能合到 10 级吗？",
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
    <div class="sky" aria-hidden="true">
      <i class="meteor"></i><i class="meteor"></i>
      <i v-for="i in 8" :key="i" class="star"></i>
    </div>
    <header class="site-header">
      <a class="brand" href="#/" aria-label="颅内事务所首页">
        <img src="/favicon.svg" width="36" height="36" alt="" />
        The Inner Office
      </a>
      <div class="header-actions">
        <MusicToggle />
        <a :href="links.github" target="_blank" rel="noopener noreferrer"
          data-tooltip="访问 shennoyi-trans 的 GitHub 主页" aria-label="访问我的 GitHub（新标签页）">
          <Github :size="18" /> GitHub <ArrowUpRight :size="15" />
        </a>
      </div>
    </header>
    <main id="content" ref="mainContent" tabindex="-1">
      <section v-if="!currentProject" class="projects" aria-label="项目入口">
        <h1 class="wordmark" aria-label="颅内事务所">
          <SiteWordmark />
        </h1>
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
              <ProjectIcon :project="project.id" />
              <ArrowUpRight class="card-direction" :size="24" aria-hidden="true" />
            </div>
            <h2>{{ project.name }}</h2>
            <p class="project-tagline">{{ project.tagline }}</p>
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
          <div class="detail-intro">
            <ProjectIcon :project="currentProject.id" />
            <div>
              <h1 :id="`${currentProject.id}-title`">{{ currentProject.name }}</h1>
              <p class="project-tagline">{{ currentProject.tagline }}</p>
            </div>
          </div>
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
                class="action primary"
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
    </footer>
  </div>
</template>
