<template>
<div>
<h1 class="text-2xl font-bold text-orange-600">แก้ไขข้อมูล User Id: {{ props.userId }}</h1>
<div class="flex flex-col">
<FloatLabel class="w-full mt-6">
<InputText id="userName" v-model="user.usersName" class="w-full" />
<label for="userName">ชื่อผู้ใช้</label>
</FloatLabel>
<FloatLabel class="w-full mt-6">
<InputText id="userPassword" v-model="user.usersPassword" type="password" class="w-full" />
<label for="userPassword">รหัสผ่าน</label>
</FloatLabel>
<FloatLabel class="w-full mt-6">
<InputText id="userFullName" v-model="user.usersFullName" class="w-full" />
<label for="userFullName">ชื่อ - สกุล</label>
</FloatLabel>
<FloatLabel class="w-full mt-6">
<InputText id="userEmail" v-model="user.usersEmail" class="w-full" />
<label for="userEmail">อีเมล
</label>
</FloatLabel>
<Divider class="my-6 w-1/4" />
<Button label="แก้ไข" icon="fas fa-save" severity="warn" class="mt-2" @click="updateUser"/>
</div>
</div>
</template>

<script setup>
import Swal from "sweetalert2";

const emit = defineEmits(["updateStatus"]);
const props = defineProps({
userId: {
type: Number,
default: null,
},
});

let user = ref({});

onMounted(async () => {
await getUser();
});

async function getUser() {
const response = await $fetch('/api/users' , {
method: 'GET',
params: {
fn: 'getById',
userId: props.userId
}
});

if(response.status && response.data.length > 0) {
user.value = response.data[0];
}
}

async function updateUser() {
const response = await $fetch("/api/user", {
method: "PUT",
body: user.value,
});

if (response.status) {
Swal.fire({
icon: "success",
title: "สำเร็จ",
text: "ข้อมูลถูกแก้ไขเรียบร้อยแล้ว",
}).then(() => {
user.value = {};
emit("updateStatus", {
status: true,
lastInsertId: response.lastInsertId,
});
});
} else {
Swal.fire({
icon: "error",
title: "ผิดพลาด",
text: "ไม่สามารถแก้ไขข้อมูลได้",
});
}
}
</script>