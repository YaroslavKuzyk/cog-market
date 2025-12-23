<script setup lang="ts">
import { RouterView, useRoute } from "vue-router";
import { computed, onMounted } from "vue";
import DefaultLayout from "@/layouts/default.vue";
import AuthLayout from "@/layouts/auth.vue";
import "vue-sonner/style.css";
import { Toaster } from "@/components/ui/sonner";
import { useAuthService } from "@/composables/services/useAuthService";
import ApiService from "@/services/ApiService";
import { Cog } from "lucide-vue-next";

const route = useRoute();
const { fetchUser, loading } = useAuthService();

onMounted(async () => {
  if (ApiService.getToken()) {
    await fetchUser();
  }
});

const layout = computed(() => {
  switch (route.meta.layout) {
    case "auth":
      return AuthLayout;
    default:
      return DefaultLayout;
  }
});
</script>

<template>
  <div
    v-if="loading"
    class="fixed top-0 left-0 w-full h-full flex items-center justify-center"
  >
    <Cog class="w-32 h-32 animate-spin animation-duration-[4s]" />
  </div>
  <div v-else>
    <component :is="layout" v-if="layout">
      <RouterView />
    </component>
    <RouterView v-else />
    <Toaster />
  </div>
</template>
