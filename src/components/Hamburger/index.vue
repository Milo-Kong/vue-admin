<template>
  <div @click="toggleClick" class="hamburger">
    <img src="@/assets/imgs/open.png" alt="">
  </div>
</template>

<script>
export default {
  name: 'Hamburger',
  props: {
    isActive: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    toggleClick() {
      this.$emit('toggleClick')
    }
  }
}
</script>

<style scoped lang="scss">
.hamburger {
  display: inline-block;
  vertical-align: middle;
  width: 20px;
  height: 20px;
  margin: 10px;
  img{
    width: 100%;
    height: 100%;
  }
}
</style>
