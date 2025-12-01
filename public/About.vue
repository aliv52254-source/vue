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
        <h1>Biz haqimizda</h1>
        <p>Biz kichik jamoa bo'lib, veb-saytlar, dizayn va texnik qo'llab-quvvatlash xizmatlarini taklif qilamiz.
            Mijozlarimizning natijalariga e'tibor beramiz.</p>


        <section class="team">
            <h2>Jamoamiz</h2>
            <div class="team-grid">
                <div class="team-card">
                    <div class="avatar">A</div>
                    <h3>Ali</h3>
                    <p>Frontend muhandis</p>
                </div>
                <div class="team-card">
                    <div class="avatar">M</div>
                    <h3>Malika</h3>
                    <p>Dizayner</p>
                </div>
                <div class="team-card">
                    <div class="avatar">R</div>
                    <h3>Ravshan</h3>
                    <p>Marketing</p>
                </div>
            </div>
        </section>
    </main>


    <footer class="site-footer">
        <div class="container">
            <p>&copy; 2025 Kompaniya.</p>
        </div>
    </footer>
</template>
<style scoped></style>
