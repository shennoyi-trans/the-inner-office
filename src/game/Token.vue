<script setup>
import { computed } from "vue";
import { levels } from "./levels";
const props = defineProps({ level: { type: Number, required: true } });
const skin = computed(() => levels[props.level]);
</script>
<template>
  <span class="z-token" :style="{ '--tone': skin.color }">
    <img v-if="skin.image" :src="skin.image" :alt="`${level + 1} 级`" draggable="false" />
    <span v-else>{{ level + 1 }}</span>
  </span>
</template>
