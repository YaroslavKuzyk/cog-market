<template>
  <div class="flex items-center justify-center h-screen">
    <div class="w-1/2 h-full flex flex-col justify-between bg-neutral-900 p-4">
      <RouterLink
        to="/"
        class="text-2xl font-bold flex text-white items-center gap-1"
      >
        <Cog />
        CogMarket
      </RouterLink>
      <div class="flex grow items-center justify-center">
        <Cog
          class="w-64 h-64 text-white animate-spin animation-duration-[10s]"
        />
      </div>
    </div>
    <div class="w-1/2 h-full flex items-center justify-center">
      <RegisterForm />
    </div>
  </div>
</template>

<script setup lang="ts">
import RegisterForm from "@/components/register/RegisterForm.vue";
import { Cog } from "lucide-vue-next";
</script>

<route lang="yaml">
meta:
  layout: auth
</route>
