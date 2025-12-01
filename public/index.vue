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

const isGreen = ref(false)
</script>
<template>
    <header class="site-header">
        <div class="container">
            <a class="logo" href="index.html">Kompaniya</a>
            <nav class="main-nav">
                <RouterLink to="/">index</RouterLink>
                <RouterLink to="/about">about</RouterLink>
                <RouterLink to="/contact">contact</RouterLink>
                <RouterLink to="/service">service</RouterLink>
                <RouterLink to="aa/">aa</RouterLink>
            </nav>
            <button class="nav-toggle" aria-label="Menu">☰</button>
        </div>
    </header>


    <main>
        <section class="hero container">
            <h1>Salom! Kompaniyamizga xush kelibsiz</h1>
            <p>Soddalik va sifat — bizning ustuvorligimiz. Ushbu sayt 4 alohida sahifadan iborat: Uy, Biz haqimizda,
                Xizmatlar va Bog'lanish.</p>
            <p class="cta"><a class="btn" href="services.html">Xizmatlarimiz</a></p>
        </section>


        <section class="features container">
            <article class="card">
                <h3>Tez va sodda</h3>
                <p>Kod oson o'qiladi va o'zgartirish oson.</p>
            </article>
            <article class="card">
                <h3>Responsiv</h3>
                <p>Mobil va desktop uchun mos dizayn.</p>
            </article>
            <article class="card">
                <h3>Qo'llab-quvvatlash</h3>
                <p>Biz har doim yordam berishga tayyormiz.</p>
            </article>
        </section>
    </main>


    <footer class="site-footer">
        <div class="container">
            <p>&copy; 2025 Kompaniya. Barcha huquqlar himoyalangan.</p>
        </div>
    </footer>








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


    <p :class="{ green: isGreen }">Rangli matn</p>
    <button @click="isGreen = !isGreen">Rangni o‘zgartir</button>

</template>
<style scoped>
.green {
  color: green;
}
</style>