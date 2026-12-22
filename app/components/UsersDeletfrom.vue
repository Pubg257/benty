<template>
<div>
<h1 class="text-2xl font-bold text-red-600">ลบข้อมูล User Id: {{ props.userId }}</h1>
<div class="flex flex-col">
<FloatLabel class="w-full mt-6">
<InputText id="userName" v-model="user.usersName" class="w-full" readonly/>
<label for="userName">ชื่อผู้ใช้</label>
</FloatLabel>
<FloatLabel class="w-full mt-6">
<InputText id="userFullName" v-model="user.usersFullName" class="w-full" disabled/>
<label for="userFullName">ชื่อ - สกุล</label>
</FloatLabel>
<FloatLabel class="w-full mt-6">
<InputText id="userEmail" v-model="user.usersEmail" class="w-full" disabled/>
<label for="userEmail">อีเมล
</label>
</FloatLabel>
<Divider class="my-6 w-1/4" />
<FloatLabel class="w-full mt-6">
<InputText id="confirm" v-model="confirm" class="w-full"/>
<label for="confirm">กรอก "ลบ" หรือ "delete" เพื่อยืนยัน
</label>
</FloatLabel>
<Divider class="my-6 w-1/4" />
<Button label="ลบ" icon="fas fa-save" severity="danger" class="mt-2" @click="deleteUser"/>
</div>
</div>
</template>

<script setup>
import Swal from "sweetalert2";

const emit = defineEmits(["deleteStatus"]);
const props = defineProps({
userId: {
type: Number,
default: null,
},
});

let user = ref({});
let confirm = ref("")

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

async function deleteUser() {
if(confirm.value != "ลบ" && confirm.value.toLowerCase() != "delete")
return

const response = await $fetch("/api/user", {
method: "DELETE",
body: user.value,
});

if (response.status) {
Swal.fire({
icon: "success",
title: "สำเร็จ",
text: "ข้อมูลถูกลบเรียบร้อยแล้ว",
}).then(() => {
user.value = {};
emit("deleteStatus", {
status: true
});
});
} else {
Swal.fire({
icon: "error",
title: "ผิดพลาด",
text: "ไม่สามารถลบข้อมูลได้",
});
}
}
</script>