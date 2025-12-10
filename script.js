const questions = [
{q:"Fokus utama kajian Ilmu Pengetahuan Sosial (IPS) di SD adalah …",o:["Fenomena alam","Perilaku sosial manusia","Struktur bahasa","Perkembangan teknologi"],a:1},
{q:"IPS bersifat integratif karena …",o:["Menggabungkan beberapa cabang ilmu sosial","Menggunakan satu pendekatan tunggal","Hanya memakai teori sosiologi","Tidak memerlukan penelitian"],a:0},
{q:"Tujuan utama pembelajaran IPS SD adalah …",o:["Menguasai rumus ekonomi","Menjadi ahli sejarah","Membentuk warga negara bertanggung jawab","Menghafal peta dunia"],a:2},
{q:"Contoh kegiatan ekonomi konsumsi adalah …",o:["Menanam padi","Menjual beras","Membeli beras","Menyimpan beras di gudang"],a:2},
{q:"Peta yang menunjukkan batas negara disebut …",o:["Peta tematik","Peta politik","Peta topografi","Peta iklim"],a:1},
{q:"Pelaku ekonomi yang menyediakan barang adalah …",o:["Konsumen","Produsen","Distributor","Pemerintah"],a:1},
{q:"Berikut termasuk kebutuhan primer …",o:["Sepeda motor","Rumah","Jam tangan","Kulkas"],a:1},
{q:"Sumber daya alam yang tidak dapat diperbarui adalah …",o:["Air","Tanah","Batu bara","Hutan"],a:2},
{q:"Aktivitas gotong royong mencerminkan nilai …",o:["Egoisme","Individualisme","Kebersamaan","Konsumerisme"],a:2},
{q:"Contoh interaksi sosial adalah …",o:["Mendengarkan musik sendiri","Menyapa teman","Tidur siang","Membaca buku"],a:1},
{q:"Lembaga sosial yang mengatur hubungan keluarga adalah …",o:["Politik","Pendidikan","Ekonomi","Kekerabatan"],a:3},
{q:"Alat tukar resmi dalam kegiatan ekonomi disebut …",o:["Kredit","Uang","Barter","Saham"],a:1},
{q:"Perpindahan penduduk dari desa ke kota disebut …",o:["Urbanisasi","Emigrasi","Imigrasi","Transmigrasi"],a:0},
{q:"Perilaku hemat energi termasuk contoh …",o:["Sikap politik","Kepedulian lingkungan","Interaksi ekonomi","Kegiatan produksi"],a:1},
{q:"Organisasi yang bertugas membuat undang-undang adalah …",o:["Presiden","DPR","MA","MPR"],a:1},
{q:"Sejarah termasuk ilmu yang mempelajari …",o:["Masa depan","Tata ruang","Peristiwa masa lampau","Bentuk bumi"],a:2},
{q:"Hambatan dalam kerja sama adalah …",o:["Toleransi","Perbedaan pendapat ekstrem","Empati","Kesepakatan"],a:1},
{q:"Banjir di perkotaan biasanya disebabkan oleh …",o:["Lahan hijau kurang","Banyaknya gunung","Udara panas","Pesisir indah"],a:0},
{q:"Kegiatan menyalurkan barang dari produsen ke konsumen adalah …",o:["Konsumsi","Distribusi","Produksi","Investasi"],a:1},
{q:"Sikap cinta tanah air dapat ditunjukkan dengan …",o:["Merusak fasilitas publik","Mengabaikan aturan","Menggunakan produk lokal","Menghindari pajak"],a:2},
{q:"Pekerjaan petani termasuk sektor …",o:["Primer","Sekunder","Tersier","Kuarter"],a:0},
{q:"Kegiatan belajar di sekolah termasuk interaksi …",o:["Sosial-non sosial","Edukatif","Politik","Ekologis"],a:1},
{q:"Sensus penduduk dilakukan setiap …",o:["3 tahun","5 tahun","10 tahun","12 tahun"],a:2},
{q:"Globalisasi ditandai oleh …",o:["Penutupan akses informasi","Meningkatnya keterhubungan dunia","Tidak adanya perdagangan","Adanya isolasi budaya"],a:1},
{q:"Contoh konflik sosial adalah …",o:["Belajar kelompok","Perselisihan dua warga","Kerja bakti","Musyawarah"],a:1},
{q:"Jika siswa di kelas menunjukkan perilaku saling mengabaikan, guru IPS sebaiknya menerapkan strategi …",o:["Ceramah penuh","Pembelajaran kooperatif","Hafalan materi","Tugas individu saja"],a:1},
{q:"Dalam menganalisis banjir sebagai masalah sosial, langkah awal yang tepat adalah …",o:["Menentukan siapa yang bersalah","Mengamati pola curah hujan dan tata ruang","Mencari data politik","Mengutamakan opini pribadi"],a:1},
{q:"Globalisasi membuat anak mudah mengakses budaya luar. Tugas guru IPS adalah …",o:["Melarang semua budaya luar","Mengkritik siswa","Membimbing agar memilih nilai positif","Membiarkan sepenuhnya"],a:2},
{q:"Jika harga cabai naik drastis, hubungan yang dianalisis dalam IPS adalah …",o:["Hukum permintaan-penawaran","Struktur keluarga","Sistem politik","Peta topografi"],a:0},
{q:"Ketika terjadi ketidakadilan dalam pembagian tugas kelas, langkah yang mencerminkan pendidikan kewarganegaraan adalah …",o:["Membiarkan masalah","Membuat keputusan sepihak","Mengadakan musyawarah","Menghukum kelas lain"],a:2},
{q:"Dalam proyek peta sosial sekolah, siswa diminta mengidentifikasi masalah lingkungan. Keterampilan yang dikembangkan adalah …",o:["Menghafal fakta","Observasi dan analisis","Meniru jawaban teman","Menghindari evaluasi"],a:1},
{q:"Jika sebuah desa ingin meningkatkan ekonomi, kebijakan paling strategis adalah …",o:["Mengurangi produksi","Meningkatkan kualitas produk lokal","Mengabaikan pasar","Menghentikan distribusi"],a:1},
{q:"Dampak positif arus informasi global adalah …",o:["Penyebaran hoaks","Akses anti-sains","Pertukaran ilmu semakin cepat","Menurunnya literasi"],a:2},
{q:"Saat siswa memetakan perbedaan mata pencaharian daerah pantai dan pegunungan, mereka sedang melakukan …",o:["Analisis spasial","Analisis sejarah","Analisis politik","Analisis demografi"],a:0},
{q:"Ketika siswa membuat poster hemat energi, kompetensi utama yang dikembangkan adalah …",o:["Kognitif tingkat rendah","Kreativitas dan sikap lingkungan","Keterampilan menghafal","Penguasaan hitungan"],a:1},
{q:"Perubahan sosial akibat teknologi digital menuntut guru IPS untuk …",o:["Menghindari teknologi","Menggunakan media digital secara kritis","Menutup akses internet","Mengutamakan buku lama saja"],a:1},
{q:"Jika terjadi konflik antar siswa, pendekatan IPS yang relevan adalah …",o:["Analisis sebab-akibat","Mengabaikan konflik","Menghakimi salah satu","Menyuruh diam tanpa penyelesaian"],a:0},
{q:"Menganalisis sejarah lokal bermanfaat agar siswa …",o:["Hafal tahun peristiwa","Mengetahui identitas daerah","Terpaku pada masa lalu","Tidak kritis"],a:1},
{q:"Penerapan project-based learning dalam IPS membantu siswa …",o:["Memusatkan pada guru","Mengembangkan kolaborasi dan pemecahan masalah","Menyalin jawaban","Mengurangi pengalaman nyata"],a:1},
{q:"Ketika pandemi memengaruhi ekonomi keluarga, siswa dapat diajak memahami konsep …",o:["Konsumsi bijak","Barter saja","Perdagangan bebas mutlak","Hidup tanpa teknologi"],a:0},
{q:"Penggunaan studi kasus dalam IPS bertujuan …",o:["Menghafal teori","Melatih analisis situasi","Menghindari refleksi","Menilai hafalan siswa"],a:1},
{q:"Jika suatu wilayah kekurangan air, solusi berbasis IPS adalah …",o:["Meningkatkan kesadaran konservasi","Menguras semua sumber","Menutup informasi","Melarang diskusi"],a:0},
{q:"Anak yang memahami peta sosial lebih mudah …",o:["Menghafal definisi","Menganalisis hubungan antar-masyarakat","Mengabaikan gejala sosial","Menolak kerja sama"],a:1},
{q:"Diversifikasi pekerjaan penduduk diperlukan karena …",o:["Lapangan kerja selalu tetap","Risiko ekonomi perlu dikurangi","Semua orang harus sama","Perubahan dilarang"],a:1},
{q:"Ketika terjadi ketimpangan distribusi barang, guru dapat meminta siswa …",o:["Menyalahkan satu pihak","Menganalisis jalur distribusi","Mengabaikan data","Tidak melakukan evaluasi"],a:1},
{q:"Pembelajaran berbasis masalah (PBL) sesuai IPS karena …",o:["Siswa pasif","IPS berkaitan dengan masalah nyata","Guru pusat informasi","Hanya hafalan"],a:1},
{q:"Pengambilan keputusan dalam kelompok mengajarkan siswa …",o:["Otoritarianisme","Musyawarah dan kompromi","Dominasi individu","Kompetisi ekstrem"],a:1},
{q:"Siswa diajak membandingkan pasar tradisional dan modern. Kegiatan ini melatih …",o:["Keterampilan memorisasi","Kritis terhadap dinamika ekonomi","Penolakan budaya lokal","Sikap konsumtif"],a:1},
{q:"Ketika siswa melakukan wawancara warga setempat, mereka mengembangkan …",o:["Sikap pasif","Keterampilan komunikasi dan sosial","Kebiasaan menyalin","Perilaku anti-kolaboratif"],a:1},
{q:"Menghubungkan peristiwa sejarah dengan kondisi saat ini disebut …",o:["Korelasi temporal","Imajinasi belaka","Analisis politis subjektif","Penulisan ulang tanpa data"],a:0}
];

let order = [...questions.keys()];
shuffle(order);

function render(){
    const quiz = document.getElementById("quiz");
    quiz.innerHTML = "";
    order.forEach((i,index)=>{
        const q = questions[i];
        let html = `<div class='q'><p>${index+1}. ${q.q}</p>`;
        q.o.forEach((opt,j)=>{
            html += `<label><input type='radio' name='q${index}' value='${j}'>${opt}</label><br>`;
        });
        html += `</div>`;
        quiz.innerHTML += html;
    });
}

function shuffle(arr){
    for(let i=arr.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [arr[i],arr[j]]=[arr[j],arr[i]];
    }
}

document.getElementById("shuffle").onclick=()=>{shuffle(order);render();};

document.getElementById("submit").onclick=()=>{
    let score=0;
    order.forEach((qi,i)=>{
        const sel=document.querySelector(`input[name='q${i}']:checked`);
        if(sel && parseInt(sel.value)===questions[qi].a) score++;
    });
    document.getElementById("result").innerHTML = `Skor Anda: ${score} dari 50`;
};

document.getElementById("showKey").onclick=()=>{
    let out="<h3>Kunci Jawaban</h3>";
    order.forEach((qi,i)=>{
        out+=`${i+1}. ${questions[qi].o[questions[qi].a]}<br>`;
    });
    document.getElementById("result").innerHTML = out;
};

render();

// TIMER 60 menit
let time = 60*60;
const timer = document.getElementById("timer");

setInterval(()=>{
    time--;
    const m = String(Math.floor(time/60)).padStart(2,'0');
    const s = String(time%60).padStart(2,'0');
    timer.textContent = m+":"+s;
    if(time<=0){
        document.getElementById("submit").click();
    }
},1000);
