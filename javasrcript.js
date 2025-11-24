document.addEventListener('DOMContentLoaded', () => {
    console.log("-----------------------------------------");
    console.log("SCRIPT START: DOMContentLoaded event fired.");

    // Dapatkan referensi elemen DOM
    const hobbyInput = document.getElementById('hobby-input');
    const submitButton = document.getElementById('submit-hobby');
    const resetButton = document.getElementById('reset-button');

    const inputSection = document.getElementById('input-section');
    const resultSection = document.getElementById('result-section');
    const resultTitle = document.getElementById('result-title');
    const resultDescription = document.getElementById('result-description');

    console.log("Elements initialized:");
    console.log("  hobbyInput:", hobbyInput);
    console.log("  submitButton:", submitButton);
    console.log("  resetButton:", resetButton);
    console.log("  inputSection:", inputSection);
    console.log("  resultSection:", resultSection);

    // Data cita-cita yang lebih robust dengan kata kunci yang mungkin
    const citaCitaData = {
        "menulis": {
            title: "Penulis Profesional atau Jurnalis!",
            description: "Dengan hobi menulis, kamu punya modal kuat untuk menjadi penulis novel, cerpen, skenario film, atau jurnalis investigasi yang handal. Dunia butuh cerita dan informasi dari sudut pandangmu!",
            keywords: ["menulis", "nulis", "cerita", "buku", "fiksi", "artikel", "berita", "puisi", "blog"]
        },
        "melukis": {
            title: "Seniman, Desainer Grafis, atau Animator!",
            description: "Kreativitas visualmu bisa membawamu menjadi seniman profesional, desainer grafis untuk branding, ilustrator buku, atau animator yang menghidupkan karakter impian. Warnai dunia dengan karyamu!",
            keywords: ["melukis", "gambar", "desain", "seni", "ilustrasi", "animasi", "lukisan", "sketsa", "grafis"]
        },
        "coding": {
            title: "Pengembang Software, Game Developer, atau Data Scientist!",
            description: "Hobi coding adalah tiket emas ke dunia teknologi! Kamu bisa jadi pengembang aplikasi mobile, perancang game seru, atau ilmuwan data yang memecahkan masalah kompleks dengan angka. Masa depan ada di tanganmu!",
            keywords: ["coding", "ngoding", "program", "developer", "game", "software", "aplikasi", "data", "web", "programmer"]
        },
        "memasak": {
            title: "Chef Ternama, Food Blogger, atau Pengusaha Kuliner!",
            description: "Dari hobi memasak, kamu bisa menjelma menjadi chef bintang lima, food blogger terkenal yang mengulas dan menciptakan resep, atau pengusaha kuliner sukses dengan restoran impian. Rasakan lezatnya kesuksesan!",
            keywords: ["memasak", "masak", "makanan", "kuliner", "resep", "chef", "bakar", "goreng", "dapur"]
        },
        "fotografi": {
            title: "Fotografer Profesional atau Videografer!",
            description: "Mata dan lensa kameramu bisa jadi alat untuk menangkap keindahan dunia. Kamu bisa menjadi fotografer pernikahan, fotografer produk, videografer dokumenter, atau content creator visual yang memukau.",
            keywords: ["fotografi", "foto", "kamera", "gambar", "videografi", "video", "jepret", "potret"]
        },
        "musik": {
            title: "Musisi, Komposer, atau Sound Engineer!",
            description: "Bakat musikmu bisa membawamu ke panggung dunia sebagai musisi, menciptakan melodi yang indah sebagai komposer, atau meracik suara sempurna sebagai sound engineer di studio rekaman. Biarkan melodi hidupmu bergaung!",
            keywords: ["musik", "nyanyi", "main alat musik", "band", "komponis", "sound", "lagu", "produser"]
        },
        "membaca": {
            title: "Peneliti, Editor, atau Pustakawan!",
            description: "Hobi membaca adalah gerbang ilmu! Kamu bisa menjadi peneliti yang menggali pengetahuan baru, editor yang menyempurnakan tulisan, atau pustakawan yang menjadi penjaga harta karun literasi.",
            keywords: ["membaca", "baca", "buku", "novel", "pengetahuan", "riset", "perpustakaan", "literasi"]
        },
        "olahraga": {
            title: "Atlet Profesional, Pelatih, atau Fisioterapis Olahraga!",
            description: "Kecintaanmu pada olahraga bisa mengubahmu menjadi atlet berprestasi, pelatih yang menginspirasi, atau fisioterapis yang membantu atlet lain mencapai puncak performa. Tubuh sehat, impian terwujud!",
            keywords: ["olahraga", "lari", "sepak bola", "basket", "renang", "fitnes", "gym", "atlet", "pelatih"]
        },
        "berkebun": {
            title: "Arsitek Lanskap, Ahli Botani, atau Petani Modern!",
            description: "Tangan dinginmu dalam berkebun bisa membawamu merancang taman-taman indah, menjadi ahli botani yang meneliti tumbuhan, atau petani modern yang menyediakan pangan sehat. Hijaukan impianmu!",
            keywords: ["berkebun", "taman", "tanaman", "bunga", "petani", "botani", "kebun", "agronomi"]
        },
        "traveling": {
            title: "Travel Blogger, Tour Guide, atau Fotografer Perjalanan!",
            description: "Petualanganmu bisa menjadi profesi! Kamu bisa jadi travel blogger yang berbagi pengalaman, tour guide yang memandu orang lain menjelajahi dunia, atau fotografer perjalanan yang mengabadikan momen tak terlupakan.",
            keywords: ["traveling", "jalan-jalan", "wisata", "petualang", "liburan", "keliling", "tour"]
        },
        "gaming": {
            title: "Profesional Gamer, Game Streamer, atau Game Tester!",
            description: "Hobi bermain game bisa jadi karir! Kamu bisa menjadi atlet e-sport profesional, streamer game yang menghibur ribuan penonton, atau tester game yang memastikan kualitas game sebelum rilis.",
            keywords: ["gaming", "game", "main game", "e-sport", "streamer", "esport", "gamer"]
        },
        "desain": {
            title: "Desainer Produk, UI/UX Designer, atau Arsitek!",
            description: "Kreativitasmu dalam mendesain bisa membawamu ke dunia perancangan produk inovatif, desain antarmuka pengguna yang intuitif, atau menjadi arsitek yang membangun mahakarya. Bentuk masa depan dengan desainmu!",
            keywords: ["desain", "merancang", "ui/ux", "produk", "arsitek", "gambar teknik", "fashion"]
        }
    };

    // Tambahkan event listener ke tombol submit
    if (submitButton) {
        submitButton.addEventListener('click', () => {
            console.log("[EVENT] Submit button clicked.");
            try {
                const hobby = hobbyInput.value.trim().toLowerCase();
                console.log(`[Input] Hobi yang dimasukkan: "${hobby}"`);

                if (hobby === "") {
                    alert("Tulis dulu hobi kamu ya!");
                    console.warn("[Validation] Input hobi kosong.");
                    return; // Hentikan eksekusi jika input kosong
                }

                let foundCitaCita = null;

                // Cari hobi berdasarkan keyword yang cocok
                for (const key in citaCitaData) {
                    if (citaCitaData[key].keywords.some(keyword => hobby.includes(keyword))) {
                        foundCitaCita = citaCitaData[key];
                        console.log(`[Logic] Keyword "${keyword}" cocok dengan hobi "${hobby}".`);
                        break; // Hentikan pencarian setelah keyword pertama ditemukan
                    }
                }
                
                // Jika tidak ditemukan, berikan pesan default
                if (foundCitaCita) {
                    resultTitle.textContent = foundCitaCita.title;
                    resultDescription.textContent = foundCitaCita.description;
                    console.log(`[Result] Cita-cita ditemukan: ${foundCitaCita.title}`);
                } else {
                    resultTitle.textContent = "Wah, hobi ini menarik!";
                    resultDescription.textContent = "Hobi kamu unik sekali! Terus kembangkan, siapa tahu kamu bisa menciptakan profesi baru yang belum pernah ada. Jangan batasi dirimu!";
                    console.log(`[Result] Cita-cita spesifik tidak ditemukan untuk "${hobby}". Menampilkan pesan default.`);
                }
                
                // Atur visibilitas section
                inputSection.classList.add('hidden');
                inputSection.classList.remove('active'); // Hapus active dari section input
                
                resultSection.classList.remove('hidden');
                // Memaksa reflow untuk animasi
                void resultSection.offsetWidth; 
                resultSection.classList.add('active'); // Tambah active untuk animasi bounceIn
                console.log("[Transition] Menampilkan result-section, menyembunyikan input-section.");

            } catch (error) {
                console.error("[ERROR] Terjadi kesalahan saat memproses hobi:", error);
                alert("Terjadi kesalahan! Mohon coba lagi. Cek console (F12) untuk detail error.");
            }
        });
    } else {
        console.error("Error: submitButton (id='submit-hobby') not found in DOM.");
    }

    // Tambahkan event listener ke tombol reset
    if (resetButton) {
        resetButton.addEventListener('click', () => {
            console.log("[EVENT] Reset button clicked.");
            hobbyInput.value = ''; // Kosongkan input
            
            resultSection.classList.add('hidden');
            resultSection.classList.remove('active'); // Hapus active dari result section
            
            inputSection.classList.remove('hidden');
            // Memaksa reflow untuk animasi
            void inputSection.offsetWidth;
            inputSection.classList.add('active'); // Tambah active untuk animasi fadeInScale
            console.log("[Transition] Menampilkan input-section, menyembunyikan result-section.");
        });
    } else {
        console.error("Error: resetButton (id='reset-button') not found in DOM.");
    }
    console.log("SCRIPT END: All event listeners attached.");
    console.log("-----------------------------------------");
});