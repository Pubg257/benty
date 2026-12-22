<template>
  <div class="bg-white p-6 rounded-xl shadow-sm border border-slate-200 max-w-xl">
    <div class="flex items-center gap-4">
      <img 
        src="/logo.jpg" 
        alt="Logo" 
        class="w-16 h-16 rounded-full object-cover border-2 border-red-500 shadow-sm" 
      />
      <div>
        <h2 class="text-2xl font-bold text-slate-800">
          ผมชื่อ {{ name }}
        </h2>
        <h3 class="text-lg text-red-600 font-medium">
          {{ department }}
        </h3>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const name = ref("นาย ณัฐดนัย วงศ์ใจมา");
const department = ref("แผนกวิชาเทคนิคคอมพิวเตอร์");
</script>
