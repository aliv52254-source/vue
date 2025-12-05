<script setup>
import { ref } from 'vue'
import About from '../publicc/about.vue';
const BMW = ref([
    { name: "BMW", price: "75 000$", img: "https://cdn.pixabay.com/photo/2019/08/09/06/12/car-racing-4394450_1280.jpg", actions: true },
    { name: "BMW", price: "105 000$", img: "https://cdn.pixabay.com/photo/2019/08/09/06/12/car-racing-4394450_1280.jpg", actions: true },
    { name: "BMW", price: "95 000$", img: "https://cdn.pixabay.com/photo/2019/08/09/06/12/car-racing-4394450_1280.jpg", actions: true },
    { name: "BMW", price: "55 000$", img: "https://cdn.pixabay.com/photo/2019/08/09/06/12/car-racing-4394450_1280.jpg", actions: false},
    { name: "BMW", price: "85 000$", img: "https://cdn.pixabay.com/photo/2019/08/09/06/12/car-racing-4394450_1280.jpg", actions: false },
])
</script>
<template>
    <about :BMW="BMW"></about>
</template>
<style scoped></style>