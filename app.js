import { db, storage } from './firebase-config.js';
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

// Foydalanuvchi ID (Telegram Web App orqali olinadi)
const userId = "USER_TELEGRAM_ID";

// Skin upload
async function uploadSkinHandler() {
    const name = document.getElementById("skinName").value;
    const desc = document.getElementById("skinDesc").value;
    const price = Number(document.getElementById("skinPrice").value);
    const file = document.getElementById("skinFile").files[0];

    if(!name || !desc || !file) { alert("Barcha maydonlarni to‘ldiring!"); return; }

    const storageRef = ref(storage, 'skins/' + file.name);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);

    await addDoc(collection(db, "skins"), { name, description: desc, price, imageUrl: url, userId, createdAt: new Date() });
    alert("Skin yuklandi!");
    loadMarketplace();
}

// Marketplace load
async function loadMarketplace() {
    const marketplaceDiv = document.getElementById("marketplace");
    marketplaceDiv.innerHTML = "";
    const q = query(collection(db, "skins"), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
        const skin = doc.data();
        const div = document.createElement("div");
        div.innerHTML = `
            <img src="${skin.imageUrl}" width="100">
            <h3>${skin.name}</h3>
            <p>${skin.description}</p>
            <b>${skin.price === 0 ? "Tekin" : skin.price + " USD"}</b>
            <button onclick="leaveReview('${doc.id}')">Izoh qoldirish</button>
        `;
        marketplaceDiv.appendChild(div);
    });
}

// Izoh qoldirish
async function leaveReview(skinId) {
    const review = prompt("Izohingizni yozing:");
    if(!review) return;
    await addDoc(collection(db, `skins/${skinId}/reviews`), { review, userId, createdAt: new Date() });
    alert("Izoh qabul qilindi!");
}

// Loot Box
async function buyBox() {
    const q = await getDocs(collection(db, "skins"));
    const skins = [];
    q.forEach(doc => skins.push({id: doc.id, ...doc.data()}));
    if(skins.length === 0) { alert("Hozircha skins yo‘q!"); return; }
    const random = skins[Math.floor(Math.random()*skins.length)];
    document.getElementById("boxResult").innerHTML = `
        Sizga tushdi: <b>${random.name}</b><br>
        <img src="${random.imageUrl}" width="100">
    `;
}

// Boshlang‘ich yuklash
loadMarketplace();

// Export qilish global scope uchun
window.uploadSkinHandler = uploadSkinHandler;
window.leaveReview = leaveReview;
window.buyBox = buyBox;
window.loadMarketplace = loadMarketplace;