import { createRouter, createWebHistory } from "vue-router";
import index from "../../public/index.vue";
import About from "../../public/About.vue";
import Contact from "../../public/Contact.vue";
import service from "../../public/service.vue";
import aa from "../../public/aa.vue";
const routes = [
    { path: '/', component: index },
    { path: '/about', component: About },
    { path: '/contact', component: Contact },
    { path: '/service', component: service },
    { path: '/service', component: aa },
]


const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router