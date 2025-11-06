// === FIREBASE CONFIG DAN FIRESTORE ===
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCZ2ROMZ_UoNliLlQwHhCD6yQ4iUh9On0I",
  authDomain: "input-nilai-mahasiswa-a6e39.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-a6e39",
  storageBucket: "input-nilai-mahasiswa-a6e39.firebasestorage.app",
  messagingSenderId: "178399706597",
  appId: "1:178399706597:web:4de15182767e56753e030c",
  measurementId: "G-VDEHMQCB9N"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// === SIMPAN DATA MAHASISWA ===
export async function simpanData(data) {
  // Data sekarang termasuk kode MK
  const docRef = await addDoc(collection(db, "nilaiMahasiswa"), {
    nama: data.nama,
    nim: data.nim,
    kode: data.kode, // <--- ditambahkan
    mataKuliah: data.mataKuliah,
    nilai: data.nilai
  });
  console.log("Data disimpan dengan ID:", docRef.id);
}

// === LOAD DATA REALTIME ===
export function loadDataRealtime(callback) {
  const colRef = collection(db, "mahasiswa");
  onSnapshot(colRef, (snapshot) => {
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(data);
  });
}

// === LOAD DATA SEKALI SAJA (untuk refresh) ===
export async function loadDataOnce() {
  const querySnapshot = await getDocs(collection(db, "nilaiMahasiswa"));
  return querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}
