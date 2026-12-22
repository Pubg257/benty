<template>
  <div class="min-h-screen flex flex-col bg-slate-50 text-slate-800">
    <!-- Drawer เมนูด้านข้าง (โครงสร้างเดิม) -->
    <Drawer v-model:visible="visible" header="Basic Drawer" class="!w-full sm:!w-80">
      <div class="space-y-4">
        <p class="text-sm text-slate-500">A slide-in panel</p>
        
        <!-- เมนูนำทาง -->
        <nav class="flex flex-col gap-2 pt-2 border-t border-slate-100">
          <NuxtLink 
            to="/" 
            @click="visible = false"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 hover:bg-red-50 hover:text-red-700 font-medium transition-colors"
          >
            <i class="fa-solid fa-house text-slate-400"></i>
            <span>หน้าแรก (index)</span>
          </NuxtLink>
          <NuxtLink 
            to="/about" 
            @click="visible = false"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 hover:bg-red-50 hover:text-red-700 font-medium transition-colors"
          >
            <i class="fa-solid fa-circle-info text-slate-400"></i>
            <span>เกี่ยวกับเรา (about)</span>
          </NuxtLink>
          <NuxtLink 
            to="/users" 
            @click="visible = false"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 hover:bg-red-50 hover:text-red-700 font-medium transition-colors"
          >
            <i class="fa-solid fa-users text-slate-400"></i>
            <span>รายชื่อผู้ใช้ (users)</span>
          </NuxtLink>
        </nav>
      </div>
    </Drawer>

    <!-- Header ด้านบน (โครงสร้างเดิม) -->
    <header class="bg-red-700 h-20 flex items-center px-5 shadow-md text-white sticky top-0 z-30">
      <Button 
        @click="visible = true" 
        class="!bg-red-800/80 hover:!bg-red-800 !border-red-600/50 !text-white !p-2 !rounded-lg"
        aria-label="Open Menu"
      >
        <i class="fas fa-bars text-xl"></i>
      </Button>

      <img src="/logo.jpg" alt="Logo" class="ml-3 w-12 h-12 rounded-full object-cover border-2 border-white shadow" /> 
      
      <h1 class="ml-4 text-2xl sm:text-3xl font-bold text-white tracking-wide">
        header
      </h1>  
    </header>

    <!-- เนื้อหาหลัก (Slot) -->
    <main class="grow py-8 px-6 sm:px-12 max-w-7xl mx-auto w-full">
      <slot />
    </main> 

    <!-- Footer ด้านล่าง (โครงสร้างเดิม) -->
    <footer class="bg-red-700 text-white text-center py-4 px-5 shadow-inner">
      <p class="font-medium">MyFooter</p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const visible = ref(false);
</script>
