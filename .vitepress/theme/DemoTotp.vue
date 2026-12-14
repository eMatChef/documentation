<template>
  <div v-for="a in withTotp" :key="a.key" class="demo-totp">
    <img :src="a.totp!.qr" width="192" height="192" :alt="'QR ' + displayEmail(a.email)" />
    <div>
      <p class="demo-totp__test"><strong>{{ text.test }}</strong></p>
      <p>{{ text.login }}: <code>{{ displayEmail(a.email) }}</code></p>
      <p>{{ text.role }}: {{ a.label }} (<code>{{ a.role }}</code>)</p>
      <p>{{ text.key }}: <code>{{ a.totp!.secretGrouped }}</code></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { data } from '../demo-accounts.data'
import { demoText, displayEmail } from './demoText'

const props = defineProps<{ lang: string }>()
const text = computed(() => demoText(props.lang))
const withTotp = data.accounts.filter((a) => a.totp)
</script>

<style scoped>
.demo-totp {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  margin: 16px 0;
  padding: 12px 16px;
  border: 2px dashed var(--vp-c-danger-1);
  border-radius: 8px;
}
.demo-totp p {
  margin: 0;
}
.demo-totp__test {
  margin-bottom: 4px !important;
  color: var(--vp-c-danger-1);
}
</style>
