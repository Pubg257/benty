<template>
  <div>
    <div class="mt-2">
      <div class="flex flex-col">
        <FloatLabel class="w-full mt-4">
          <InputText id="username" v-model="user.usersName" autocomplete="off" class="w-full" />
          <label for="username">ชื่อผู้ใช้</label>
        </FloatLabel>
      </div>
    </div>
    <div class="mt-4">
      <div class="flex flex-col">
        <FloatLabel class="w-full mt-6">
          <InputText id="userPassword" v-model="user.usersPassword" type="password" autocomplete="off" class="w-full" />
          <label for="userPassword">รหัสผ่าน</label>
        </FloatLabel>
      </div>
    </div>
    <div class="mt-4">
      <div class="flex flex-col">
        <FloatLabel class="w-full mt-6">
          <InputText id="userfullname" v-model="user.usersFullName" autocomplete="off" class="w-full" />
          <label for="userfullname">ชื่อ - สกุล</label>
        </FloatLabel>
      </div>
    </div>
    <div class="mt-4">
      <div class="flex flex-col">
        <FloatLabel class="w-full mt-6">
          <InputText id="userEmail" v-model="user.usersEmail" autocomplete="off" class="w-full" />
          <label for="userEmail">อีเมล</label>
        </FloatLabel>
        <Divider class="my-6" />
        <Button label="บันทึก" icon="fas fa-save" class="w-full mt-2" @click="insertUser" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import Swal from 'sweetalert2';

const emit = defineEmits(['insertStatus']);
let user = ref({
  usersName: '',
  usersPassword: '',
  usersFullName: '',
  usersEmail: ''
});

async function insertUser() {
  if (!user.value.usersName) {
    Swal.fire({
      icon: "warning",
      title: "กรุณากรอกข้อมูล",
      text: "กรุณากรอกชื่อผู้ใช้"
    });
    return;
  }

  try {
    const response = await $fetch("/api/user", {
      method: "POST",
      body: user.value
    });

    if (response.status) {
      Swal.fire({
        icon: "success",
        title: "สำเร็จ",
        text: "ข้อมูลถูกบันทึกแล้ว"
      }).then(() => {
        user.value = {
          usersName: '',
          usersPassword: '',
          usersFullName: '',
          usersEmail: ''
        };
        emit('insertStatus', { status: true });
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "ผิดพลาด",
        text: response.message || "ไม่สามารถบันทึกข้อมูลได้ (ชื่อผู้ใช้อาจซ้ำ)"
      });
    }
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "ผิดพลาด",
      text: "ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้"
    });
  }
}
</script>
