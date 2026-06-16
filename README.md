# React JSX dan Props Lab

## Deskripsi

Praktikum ini bertujuan untuk memahami konsep dasar React, yaitu:

* JSX
* Functional Component
* Props
* Reusable Component

Aplikasi menampilkan komponen Welcome dan beberapa UserCard yang menerima data melalui props.

---

## Struktur Proyek

```text
src/
│
├── components/
│   ├── Welcome.jsx
│   └── UserCard.jsx
│
├── App.jsx
└── main.jsx
```

---

## Fitur

### Welcome Component

Menampilkan pesan sambutan menggunakan JSX.

### UserCard Component

Menampilkan informasi pengguna menggunakan props:

* name
* email

### Reusable Component

Komponen UserCard dapat digunakan berkali-kali dengan data yang berbeda.

---

## Cara Menjalankan

Install dependency:

```bash
npm install
```

Jalankan aplikasi:

```bash
npm run dev
```

Buka browser:

```text
http://localhost:5173
```

---

## Contoh Tampilan

```text
Halo, Ram!

Daftar Pengguna

Dharam
dharam@gmail.com

Rahul
rahul@gmail.com
```

---

## Teknologi

* React
* Vite
* JavaScript (JSX)
