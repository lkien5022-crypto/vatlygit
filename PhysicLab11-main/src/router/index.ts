import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../pages/HomePage.vue";
import MissionPage from "../pages/MissionPage.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: "home",
            component: HomePage
        },
        {
            path: "/mission/:id",
            name: "mission",
            component: MissionPage
        }
    ]
});

export default router;