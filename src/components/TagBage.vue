<template>
    <q-badge
      class="text-bold"
      :style="`background-color: #${currentTag ? currentTag.color : '7e9a9d'}`"
      style="border-radius: 30px;"
    >
      <template v-slot:default>
        <span 
          style="color:#1D2431; font-weight: 300;"
          :style="size === 'xs' ? 
          'text-wrap: nowrap; max-width: 30px;text-overflow: ellipsis;overflow: hidden; white-space: nowrap; font-size: 12px' : 
          size === 'sm' ? 'text-wrap: nowrap; max-width: 50px;text-overflow: ellipsis;overflow: hidden; white-space: nowrap; font-size: 13px' : 
          size === 'md' ? 'text-wrap: nowrap; max-width: 70px;text-overflow: ellipsis;overflow: hidden; white-space: nowrap;' : ''"
        >
          {{ currentTag?.name }}
        </span>
        <span v-if="!currentTag?.name" style="color:#ffffff; font-weight: 300;">Тег не найден</span>
        <q-icon v-if="canRemove" @click="emit('cancelTag', tagId)" size="xs" style="color:#1D2431; width: 10px; height: 10px;" class="cursor-pointer q-pl-xs" name="close"></q-icon>
      </template>
    </q-badge>
  </template>
  
<script setup lang="ts">
import {computed, withDefaults} from 'vue';
import type { Tag, TagBageProps } from './TagBage.types';
import { QIcon } from 'quasar';
import { QBadge } from 'quasar';

const emit = defineEmits<{
  cancelTag: [tagId: number];
}>();

const props = withDefaults(defineProps<TagBageProps>(), {
  tags: () => [],
  canRemove: false,
  tagId: 0,
  size: 'md',
})
  
  const currentTag = computed(() : Tag | null => {
    if(props.tags){
      return props.tags.find((i : Tag)=>i.id === props.tagId) as Tag
    } return null
  })
  
  </script>
  
  <style scoped>
  .q-badge{
    padding: 5px 8px;
  }
  </style>