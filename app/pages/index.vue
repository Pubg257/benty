<template>
  <div class="space-y-8 max-w-xl mx-auto py-4">

    <div class="text-center sm:text-left">
      <h2 class="bg-green-600 text-white text-xl sm:text-2xl font-bold px-4 py-1.5 rounded-lg inline-block shadow-sm">
        หน้าแรก (index.vue)
      </h2>
    </div>

    <!-- 1. หน้าเข้าสู่ระบบ / สมัครสมาชิก (ยังไม่ล็อกอิน) -->
    <div v-if="!currentMember" class="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 sm:p-8">

      <div class="text-center mb-6">
        <div class="w-16 h-16 rounded-2xl bg-amber-100/80 text-amber-800 flex items-center justify-center text-3xl mx-auto mb-3 shadow-inner">
          <i class="fa-solid fa-building"></i>
        </div>
        <h1 class="text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight">
          หอพักสุขสบาย เพลส
        </h1>
        <p class="text-sm text-slate-500 mt-1">
          ระบบบริหารจัดการหอพักและพอร์ทัลผู้เช่า
        </p>
      </div>

      <!-- สลับโหมด เข้าสู่ระบบ / สมัครสมาชิก -->
      <div class="flex gap-2 border-b border-slate-200 mb-5">
        <button
          type="button"
          @click="isRegister = false"
          :class="!isRegister ? 'border-b-2 border-amber-700 text-amber-800 font-semibold' : 'text-slate-500'"
          class="flex-1 pb-2.5 text-sm cursor-pointer"
        >
          เข้าสู่ระบบ
        </button>
        <button
          type="button"
          @click="isRegister = true"
          :class="isRegister ? 'border-b-2 border-amber-700 text-amber-800 font-semibold' : 'text-slate-500'"
          class="flex-1 pb-2.5 text-sm cursor-pointer"
        >
          สมัครสมาชิก
        </button>
      </div>

      <!-- แท็บเลือกประเภทผู้ใช้ (โครงสร้างเดิม) -->
      <div class="flex p-1.5 bg-slate-100 rounded-2xl mb-6">
        <button
          type="button"
          @click="userType = 'tenant'"
          :class="userType === 'tenant'
            ? 'bg-white text-slate-800 shadow-sm font-semibold'
            : 'text-slate-500 hover:text-slate-700 font-medium'"
          class="flex-1 py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <i class="fa-solid fa-user text-sm"></i>
          <span>ผู้เช่าห้องพัก</span>
        </button>

        <button
          type="button"
          @click="userType = 'staff'"
          :class="userType === 'staff'
            ? 'bg-white text-slate-800 shadow-sm font-semibold'
            : 'text-slate-500 hover:text-slate-700 font-medium'"
          class="flex-1 py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <i class="fa-solid fa-shield-halved text-sm"></i>
          <span>เจ้าหน้าที่ / นิติ</span>
        </button>
      </div>

      <!-- ฟอร์มกรอกข้อมูล -->
      <form @submit.prevent="isRegister ? handleRegister() : handleLogin()" class="space-y-4">
        <!-- ชื่อ-สกุล (แสดงเฉพาะตอนสมัครสมาชิก) -->
        <div v-if="isRegister" class="space-y-1.5">
          <label class="block text-sm font-medium text-slate-700">ชื่อ-สกุล</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <i class="fa-solid fa-user text-base"></i>
            </span>
            <input
              v-model="fullName"
              type="text"
              required
              placeholder="เช่น สมชาย ใจดี"
              class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-600"
            />
          </div>
        </div>

        <!-- ฟิลด์ 1: หมายเลขห้องพัก -->
        <div class="space-y-1.5">
          <label class="block text-sm font-medium text-slate-700">หมายเลขห้องพัก</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <i class="fa-solid fa-door-closed text-base"></i>
            </span>
            <input
              v-model="roomNumber"
              type="text"
              required
              placeholder="เช่น 403, 101"
              class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-600"
            />
          </div>
        </div>

        <!-- ฟิลด์ 2: เบอร์โทรศัพท์ที่ลงทะเบียน -->
        <div class="space-y-1.5">
          <label class="block text-sm font-medium text-slate-700">เบอร์โทรศัพท์ที่ลงทะเบียน</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <i class="fa-solid fa-phone text-base"></i>
            </span>
            <input
              v-model="phone"
              type="tel"
              required
              placeholder="เช่น 0812345678"
              class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-600"
            />
          </div>
        </div>

        <!-- ฟิลด์ 3: เลขท้าย 4 หลักของบัตรประชาชน -->
        <div class="space-y-1.5">
          <label class="block text-sm font-medium text-slate-700">เลขท้าย 4 หลักของบัตรประชาชน</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <i class="fa-solid fa-id-card text-base"></i>
            </span>
            <input
              v-model="idCardLast4"
              type="password"
              maxlength="4"
              required
              placeholder="•••• (4 หลัก)"
              class="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-600"
            />
          </div>
        </div>

        <!-- ปุ่มกดเข้าสู่ระบบ / สมัครสมาชิก -->
        <div class="pt-3">
          <button
            type="submit"
            class="w-full py-3.5 px-4 bg-amber-700 hover:bg-amber-800 active:bg-amber-900 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span v-if="!isRegister">
              {{ userType === 'tenant' ? 'เข้าสู่พอร์ทัลผู้เช่า' : 'เข้าสู่ระบบเจ้าหน้าที่' }}
            </span>
            <span v-else>สมัครสมาชิก</span>
            <i class="fa-solid fa-arrow-right text-sm"></i>
          </button>
        </div>
      </form>
    </div>

    <!-- 2. หน้าหลังเข้าสู่ระบบ: อินเสิดข้อมูลลงฐานข้อมูล -->
    <div v-else class="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 sm:p-8 space-y-6">
      <div class="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h1 class="text-xl font-bold text-slate-800">ยินดีต้อนรับ {{ currentMember.fullName }}</h1>
          <p class="text-sm text-slate-500">ห้อง {{ currentMember.roomNumber }} • {{ currentMember.phone }}</p>
        </div>
        <button
          type="button"
          @click="handleLogout"
          class="px-3.5 py-2 bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-700 text-sm font-medium rounded-xl cursor-pointer"
        >
          ออกจากระบบ
        </button>
      </div>

      <!-- ฟอร์มอินเสิดข้อมูล -->
      <form @submit.prevent="insertRecord" class="space-y-4">
        <h2 class="text-lg font-bold text-slate-800">เพิ่มข้อมูลลงฐานข้อมูล</h2>

        <div class="space-y-1.5">
          <label class="block text-sm font-medium text-slate-700">หัวข้อ</label>
          <input
            v-model="title"
            type="text"
            required
            placeholder="เช่น แจ้งซ่อมแอร์"
            class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800"
          />
        </div>

        <div class="space-y-1.5">
          <label class="block text-sm font-medium text-slate-700">รายละเอียด</label>
          <textarea
            v-model="detail"
            rows="3"
            required
            placeholder="กรอกรายละเอียด..."
            class="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800"
          ></textarea>
        </div>

        <button
          type="submit"
          class="px-5 py-2.5 bg-amber-700 hover:bg-amber-800 text-white font-semibold text-sm rounded-xl cursor-pointer"
        >
          บันทึกข้อมูล
        </button>
      </form>

      <!-- ตารางแสดงข้อมูลที่บันทึกแล้ว -->
      <div class="pt-2">
        <DataTable :value="records" stripedRows>
          <Column field="recordId" header="รหัส" />
          <Column field="roomNumber" header="ห้อง" />
          <Column field="title" header="หัวข้อ" />
          <Column field="detail" header="รายละเอียด" />
        </DataTable>
      </div>
    </div>

    <!-- 3. ส่วนข้อมูลเดิม: คอมโพเนนต์ Myinfo -->
    <div class="pt-2">
      <Myinfo />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Swal from 'sweetalert2';

// โหมดฟอร์ม: false = เข้าสู่ระบบ, true = สมัครสมาชิก
const isRegister = ref(false);
const userType = ref('tenant');

// ค่าจากฟอร์มสมัคร / เข้าสู่ระบบ
const fullName = ref('');
const roomNumber = ref('');
const phone = ref('');
const idCardLast4 = ref('');

// ข้อมูลคนที่ล็อกอินอยู่ และฟอร์มเพิ่มข้อมูล
const currentMember = ref(null);
const title = ref('');
const detail = ref('');
const records = ref([]);


async function handleRegister() {
  const res = await $fetch('/api/dorm/register', {
    method: 'POST',
    body: {
      userType: userType.value,
      fullName: fullName.value,
      roomNumber: roomNumber.value,
      phone: phone.value,
      idCardLast4: idCardLast4.value,
    },
  });

  if (res.status) {
    Swal.fire({ icon: 'success', title: 'สมัครสมาชิกสำเร็จ' });
    fullName.value = '';
    isRegister.value = false;
  } else {
    Swal.fire({ icon: 'warning', title: res.message || 'สมัครไม่สำเร็จ' });
  }
}


async function handleLogin() {
  const res = await $fetch('/api/dorm/login', {
    method: 'POST',
    body: {
      userType: userType.value,
      roomNumber: roomNumber.value,
      phone: phone.value,
      idCardLast4: idCardLast4.value,
    },
  });

  if (res.status) {
    currentMember.value = res.data;
    await getAllRecords();
  } else {
    Swal.fire({ icon: 'error', title: res.message || 'เข้าสู่ระบบไม่สำเร็จ' });
  }
}


async function insertRecord() {
  const res = await $fetch('/api/dorm/record', {
    method: 'POST',
    body: {
      memberId: currentMember.value.memberId,
      roomNumber: currentMember.value.roomNumber,
      fullName: currentMember.value.fullName,
      userType: currentMember.value.userType,
      title: title.value,
      detail: detail.value,
    },
  });

  if (res.status) {
    Swal.fire({ icon: 'success', title: 'บันทึกข้อมูลสำเร็จ' });
    title.value = '';
    detail.value = '';
    await getAllRecords();
  }
}


async function getAllRecords() {
  const res = await $fetch('/api/dorm/records', { method: 'GET' });
  if (res.status) {
    records.value = res.data;
  }
}

// ออกจากระบบ
function handleLogout() {
  currentMember.value = null;
  records.value = [];
}
</script>
