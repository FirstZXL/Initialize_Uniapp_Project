<template>
  <wd-config-provider>
    <view class="box pt-safe">
      <KuRootView />
    </view>
  </wd-config-provider>
</template>

<script setup>
</script>

<style lang="scss">
@use '@/uni_modules/wot-ui/styles/theme/index.scss' as *;

.box {
  min-height: 100vh;
  box-sizing: border-box;
  padding-bottom: env(safe-area-inset-bottom);
}
</style>
