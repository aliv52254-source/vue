<script setup>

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


    <main class="container">
        <h1>Xizmatlarimiz</h1>
        <p>Quyida asosiy xizmatlarimiz ro'yxati:</p>


        <ul class="services-list">
            <li>
                <h3>Veb sayt yaratish</h3>
                <p>Responsive,   tezkor saytlar.</p>
            </li>
            <li>
                <h3>Dizayn va brend</h3>
                <p>Logo, identitet va interfeys dizayni.</p>
            </li>
            <li>
                <h3>Texnik qo'llab-quvvatlash</h3>
                <p>Hosting, yangilash va xavfsizlik xizmatlari.</p>
            </li>
        </ul>
    </main>


    <footer class="site-footer">
        <div class="container">
            <p>&copy; 2025 Kompaniya.</p>
        </div>
    </footer>
</template>
<style scoped></style>