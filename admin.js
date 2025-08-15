import { db, storage } from './firebase-config.js';
import { collection, getDocs, deleteDoc, doc, query, orderBy } from "firebase/firestore";

// Admin Telegram ID
const adminIds = ["@richman2025"];

// Tekshirish (Telegram Web App orqali olingan userId bilan)
const currentUserId = "USER_TELEGRAM_ID";
if(!adminIds.includes(currentUserId)) {
    alert("Siz admin emassiz!");
    throw new Error("Admin access only");
}

// Foydalanuvchilarni ko‘rsatish
async function loadUsers() {
    const usersDiv = document.getElementById("usersList");
    usersDiv.innerHTML = "";
    const usersSnap = await getDocs(collection(db, "users"));
    usersSnap.forEach(doc => {
        const user = doc.data();
        const div = document.createElement("div");
        div.innerHTML = `${user.username} - <button onclick="banUser('${doc.id}')">Ban</button>`;
        usersDiv.appendChild(div);
    });
}

// Foydalanuvchini ban qilish
async function banUser(userId) {
    await deleteDoc(doc(db, "users", userId));
    alert("Foydalanuvchi ban qilindi!");
    loadUsers();
}

// Skinsni boshqarish
async function loadSkins() {
    const skinsDiv = document.getElementById("skinsList");
    skinsDiv.innerHTML = "";
    const q = query(collection(db, "skins"), orderBy("createdAt", "desc"));
    const skinsSnap = await getDocs(q);
    skinsSnap.forEach(doc => {
        const skin = doc.data();
        const div = document.createElement("div");
        div.innerHTML = `${skin.name} - <button onclick="deleteSkin('${doc.id}')">O‘chirish</button>`;
        skinsDiv.appendChild(div);
    });
}

// Skin o‘chirish
async function deleteSkin(skinId) {
    await deleteDoc(doc(db, "skins", skinId));
    alert("Skin o‘chirildi!");
    loadSkins();
}

// Boxlarni ko‘rsatish (demo)
async function loadBox() {
    const boxDiv = document.getElementById("boxList");
    boxDiv.innerHTML = "Boxlar demo uchun, kerak bo‘lsa Firebase’da collection qo‘shing";
}

// Statistikalarni ko‘rsatish (demo)
async function loadStats() {
    const statsDiv = document.getElementById("stats");
    const skinsSnap = await getDocs(collection(db, "skins"));
    statsDiv.innerHTML = `Hozirgi skinslar soni: ${skinsSnap.size}`;
}

// Boshlash
loadUsers();
loadSkins();
loadBox();
loadStats();

// Export qilish global scope uchun
window.banUser = banUser;
window.deleteSkin = deleteSkin;