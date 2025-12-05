<script setup>
const props = defineProps({
    BMW: Array
})
</script>

<template>
    <div class="aa">
        <div v-for="bmw in props.BMW" :key="bmw.name" class="div">
            <div v-if="bmw.actions">
                <h1>{{ bmw.name }}</h1>
                <h2>{{ bmw.price }}</h2>
                <img :src="bmw.img" class="img" />
            </div>
        </div>
    </div>
</template>

<style scoped>
.img {
    width: 200px;
    height: 200px;
}

.div {
    width: 250px;
    height: 350px;
    background-color: #424242;
    text-align: center;
    color: #fff;
    padding: 10px;
    border-radius: 10px;
}

.aa {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    justify-content: center;
}
</style>
