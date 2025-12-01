<template>
    <div class="wscn-http404-container">
        <div class="wscn-http404">
            <div class="bullshit">
                <img class="pic-404__parent" src="@/assets/404_images/404.png" alt="404">
                <div> 暂无路由</div>
                <el-button icon="el-icon-arrow-left" class="pan-back-btn" @click="back">
                    返回
                </el-button>
            </div>
        </div>
    </div>
</template>

<script>

export default {
    name: 'Page404',
    computed: {
        message () {
            return 'The webmaster said that you can not enter this page...'
        }
    },
    methods: {
        back () {
            if (this.$route.query.noGoBack) {
                this.$router.push({ path: '/welcome' })
            } else {
                this.$router.go(-1)
            }
        }
    },
}
</script>

<style lang="scss" scoped>
.wscn-http404-container {
    transform: translate(-50%, -50%);
    position: absolute;
    top: 40%;
    left: 50%;
}

.wscn-http404 {
    position: relative;
    width: 1200px;
    padding: 0 50px;
    overflow: hidden;

    .bullshit {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;

        .pic-404__parent {
            width: 500px;
            height: 300px;
            margin-bottom: 30px;
            margin-left: 70px;
        }

        .pan-back-btn {
            margin-top: 30px;
        }
    }
}
</style>
