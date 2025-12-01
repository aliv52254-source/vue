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


    <main class="container contact-page">
        <h1>Bog'lanish</h1>
        <p>Quyidagi shakl orqali bizga xabar qoldiring:</p>


        <form class="contact-form" action="#" method="post">
            <label>Ismingiz <input type="text" name="name" required></label>
            <label>Elektron pochta <input type="email" name="email" required></label>
            <label>Xabar <textarea name="message" rows="6" required></textarea></label>
            <button class="btn" type="submit">Yuborish</button>
        </form>


        <div class="contact-info">
            <h2>Biz bilan bog'laning</h2>
            <p>Email: <a href="mailto:info@kompaniya.uz">info@kompaniya.uz</a></p>
            <p>Telefon: +998 90 123 45 67</p>
        </div>
    </main>


    <footer class="site-footer">
        <div class="container">
            <p>&copy; 2025 Kompaniya.</p>
        </div>
    </footer>
</template>
<style scoped></style>