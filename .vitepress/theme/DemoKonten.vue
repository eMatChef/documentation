<template>
  <!-- eslint-disable-next-line vue/no-v-html -- feste Texte aus demoText.ts, Werte aus der validierten Seed-Datei -->
  <p v-html="text.intro(data.password, data.domain)" />
  <table>
    <thead>
      <tr><th v-for="h in text.head" :key="h">{{ h }}</th></tr>
    </thead>
    <tbody>
      <tr v-for="a in data.accounts" :key="a.key">
        <td><code>{{ displayEmail(a.email) }}</code></td>
        <td>{{ a.label }} (<code>{{ a.role }}</code>)</td>
        <td>{{ text.groups[a.group as keyof typeof text.groups] ?? a.group }}</td>
        <td>{{ a.totp ? 'TOTP' : '–' }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { data } from '../demo-accounts.data'
import { demoText, displayEmail } from './demoText'

const props = defineProps<{ lang: string }>()
const text = computed(() => demoText(props.lang))
</script>
