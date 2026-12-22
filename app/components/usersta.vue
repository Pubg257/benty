<template>
<div>
<h1 class="text-3xl">ข้อมูล Users</h1>
<div class="w-full mt-4">
<Button @click="insertDialog = true" label="เพิ่ม User" icon="fas fa-plus"/>
</div>
<div class="w-full">
<DataTable :value="users" selectionMode="single" stripedRows tableStyle="min-width: 50rem">
<Column field="usersId" header="รหัส" />
<Column field="usersName" header="ชื่อผู้ใช้" />
<Column field="usersFullName" header="ชื่อ-สกุล" />
<Column field="usersEmail" header="อีเมล" />
<Column>
<template #body="slotProps">
<Button icon="fas fa-edit" severity="warn" class="mr-2" @click="updateUser(slotProps.data.usersId)" />
<Button icon="fas fa-trash" severity="danger" @click="deleteUser(slotProps.data.usersId)"/>
</template>
</Column>
</DataTable>
</div>

<div class="flex justify-center">
<!-- Dialog ฟอร์มเพิ่มข้อมูลผู้ใช้ -->
<Dialog v-model:visible="insertDialog" modal :style="{ width: '24rem' }">
<UsersInsertfrom @insertStatus="inserted" />
</Dialog>
</div>

<div class="flex justify-center">
<!-- Dialog ฟอร์มแก้ไขข้อมูลผู้ใช้ -->
<Dialog v-model:visible="updateDialog" modal :style="{ width: '24rem' }">
<Usersupdatetfrom :userId="userId" @updateStatus="updated" />
</Dialog>
</div>

<div class="flex justify-center">
<!-- Dialog ฟอร์มลบข้อมูลผู้ใช้ -->
<Dialog v-model:visible="deleteDialog" modal :style="{ width: '24rem' }">
<UsersDeletfrom :userId="userId" @deleteStatus="deleted" />
</Dialog>
</div>
</div>
</template>

<script setup>
import { onMounted, ref } from "vue";

let users = ref([]);
let userId = ref(null);

let insertDialog = ref(false);
let updateDialog = ref(false);
let deleteDialog = ref(false);

onMounted(async () => {
await getAllUsers();
});

async function getAllUsers() {
const response = await $fetch("/api/users", {
method: "GET",
});

if (response.status) {
users.value = response.data;
}
}

async function inserted(event) {
if (event.status) {
insertDialog.value = false;
await getAllUsers();
}
}

function updateUser(id) {
userId.value = id;
updateDialog.value = true;
}

async function updated(event) {
if (event.status) {
updateDialog.value = false;
await getAllUsers();
}
}

function deleteUser(id) {
userId.value = id;
deleteDialog.value = true;
}

async function deleted(event) {
if (event.status) {
deleteDialog.value = false;
await getAllUsers();
}
}
</script>