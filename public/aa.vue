<script setup>
import { ref } from 'vue'

const foodballers = ref([
    "Ronaldo",
    "Neymar",
    "Mbappe",
    "Messi"
])



const message = ref("Boshlang'ich matn")




const isOpen = ref(false)

const isRed = ref(false)
</script>
<template>
    <nav class="main-nav">
        <RouterLink to="/">index</RouterLink>
        <RouterLink to="/about">about</RouterLink>
        <RouterLink to="/contact">contact</RouterLink>
        <RouterLink to="/service">service</RouterLink>
        <RouterLink to="aa/">aa</RouterLink>
    </nav>


    <ul>
        <li v-for="(foodball, index) in foodballers" :key="index">
            {{ index + 1 }}. {{ foodball }}
        </li>
    </ul>


    <h2>{{ message }}</h2>
    <button @click="message = 'Salom Dunyo!'">Yangilash</button>


    <button @click="isOpen = !isOpen">
        {{ isOpen ? 'Yopish' : 'Ochish' }}
    </button>
    <p v-if="isOpen">Bu matn faqat isOpen true bo‘lsa ko‘rinadi</p>


    <p :class="{ red: isRed }">Rangli matn</p>
    <button @click="isRed = !isRed">Rangni o‘zgartir</button>

</template>
<style scoped>
.red {
  color: red;
}
</style>
