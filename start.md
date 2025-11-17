Bu doküman, projeyi başlatmak için gerekli adımları içerir.

Gereksinimler

-Node.js 18 veya üzeri
npm 

Proje Yapısı


dentist-project/
├── sunucu/          # Backend (Express + TypeScript)
├── node_modules     # node modülleri
├── arayüz/          # Frontend (Next.js + Electron)
│   ├── next/        # Next.js uygulaması
│   └── electron/   # Electron desktop app
└── start.md  
       # Bu dosya
└── start.bat       # Üzerine çift tıklandığında aşağıdaki başlatma adımlarını yapar 15 saniye sürüyor genelde açılması

Kurulum Adımları

### 2. Backend (Sunucu) Kurulumu

```bash
cd sunucu
npm install

3. Frontend (Arayüz) Kurulumu

bash
cd ../arayüz
npm install

Next.js Uygulaması
-----------
bash
cd next
npm install
-----------
Electron Uygulaması
------
bash
cd ../electron
npm install
--------
=================================Projeyi Başlatma=======================================
cd arayüz
npm run dev
---------------
cd electron
npm start
---------
Bu komut:
1. Next.js'i `http://localhost:3000` adresinde başlatır
2. Next.js hazır olduğunda Electron desktop uygulamasını açar

Not: Backend'i ayrı bir terminalde başlatmanız gerekir:
cd sunucu
npm run dev

===========================================Giriş Bilgileri======================================
- Kullanıcı Adı: deniz
- Şifre: 123
Portlar
--------------------
Backend: "http://localhost:4000"
Frontend (NextJS): "http://localhost:3000"
Electron: Otomatik olarak Next.js'i kullanır


