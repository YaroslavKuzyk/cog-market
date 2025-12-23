<template>
  <div>
    <h1>Home Page</h1>
    <pre>{{ user }}</pre>
  </div>
</template>

<script setup lang="ts">
import { useAuthService } from "@/composables/services/useAuthService";
const { user } = useAuthService();
</script>
