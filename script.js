// ================== DATA (nanti diganti data dari database lewat PHP) ==================
var petani = [
    {id:1, nama:'Pak Sembiring', desa:'Berastagi', kom:'Cabai, tomat', cara:'Semi-organik', lahan:'1,2 ha', rating:4.8, cerita:'Menanam cabai sejak 2009. Kini menjual langsung ke pembeli kota.'},
    {id:2, nama:'Bu Lestari', desa:'Sibolangit', kom:'Tomat ceri, sayur daun', cara:'Organik', lahan:'0,8 ha', rating:4.9, cerita:'Beralih ke tanam organik lima tahun lalu dan menjaga kualitas rasa.'},
    {id:3, nama:'Pak Tarigan', desa:'Tiga Panah', kom:'Bayam, kangkung, sawi', cara:'Semi-organik', lahan:'0,6 ha', rating:4.7, cerita:'Panen sayur daun hampir setiap pekan dengan sistem tanam bergilir.'},
    {id:4, nama:'Bu Sinaga', desa:'Berastagi', kom:'Wortel, kentang', cara:'Konvensional', lahan:'2 ha', rating:4.6, cerita:'Mengelola lahan keluarga turun-temurun di dataran tinggi.'},
    {id:5, nama:'Pak Ginting', desa:'Kabanjahe', kom:'Kol, sawi putih', cara:'Semi-organik', lahan:'1,5 ha', rating:4.8, cerita:'Anggota kelompok tani yang rutin berbagi hasil panen untuk pre-order.'},
    {id:6, nama:'Bu Nainggolan', desa:'Pancur Batu', kom:'Jahe, kunyit', cara:'Organik', lahan:'0,5 ha', rating:4.9, cerita:'Fokus pada rempah dengan pengeringan alami tanpa bahan tambahan.'},
    {id:7, nama:'Pak Purba', desa:'Sidikalang', kom:'Kentang, kopi', cara:'Konvensional', lahan:'2,4 ha', rating:4.5, cerita:'Menanam kentang granola dan sedang belajar sistem pre-order.'},
    {id:8, nama:'Bu Harahap', desa:'Namo Rambe', kom:'Kunyit, serai', cara:'Organik', lahan:'0,7 ha', rating:4.8, cerita:'Petani perempuan yang baru bergabung dan aktif di kelompok tani desa.'}
];

var produk = [
    {id:1, nama:'Cabai merah keriting', kat:'Sayur buah', harga:38500, sat:'kg', pid:1, tipe:'ready', stok:82, min:1, tahan:'5 sampai 7 hari', simpan:'Simpan kering di kulkas, jangan dicuci dulu.', desc:'Cabai merah keriting pedas sedang, dipetik pagi hari saat matang penuh.', rating:4.8},
    {id:2, nama:'Tomat ceri', kat:'Sayur buah', harga:22000, sat:'kg', pid:2, tipe:'po', kuota:60, terisi:41, panen:'3 sampai 6 Des', min:1, tahan:'7 sampai 10 hari', simpan:'Simpan di suhu ruang, jauhkan dari sinar matahari langsung.', desc:'Tomat ceri manis dengan kulit tipis, cocok untuk salad dan tumisan.', rating:4.9},
    {id:3, nama:'Bayam hijau', kat:'Sayur daun', harga:9000, sat:'ikat', pid:3, tipe:'ready', stok:40, min:1, tahan:'2 sampai 3 hari', simpan:'Bungkus kertas lembap, simpan di kulkas bagian bawah.', desc:'Bayam hijau segar, satu ikat sekitar 300 gram.', rating:4.7},
    {id:4, nama:'Wortel', kat:'Umbi', harga:14000, sat:'kg', pid:4, tipe:'ready', stok:120, min:1, tahan:'2 sampai 3 pekan', simpan:'Simpan di kulkas dalam wadah tertutup.', desc:'Wortel dataran tinggi, manis dan renyah.', rating:4.6},
    {id:5, nama:'Kol bulat', kat:'Sayur daun', harga:8500, sat:'kg', pid:5, tipe:'po', kuota:150, terisi:150, panen:'9 sampai 12 Des', min:2, tahan:'10 sampai 14 hari', simpan:'Simpan utuh di kulkas, kupas lapisan luar sebelum dipakai.', desc:'Kol bulat padat dengan daun tebal, tahan lama.', rating:4.8},
    {id:6, nama:'Jahe merah', kat:'Rempah', harga:31000, sat:'kg', pid:6, tipe:'ready', stok:35, min:1, tahan:'3 sampai 4 pekan', simpan:'Simpan kering di tempat sejuk dan berventilasi.', desc:'Jahe merah beraroma kuat, cocok untuk minuman dan masakan.', rating:4.9},
    {id:7, nama:'Kentang granola', kat:'Umbi', harga:16000, sat:'kg', pid:7, tipe:'po', kuota:200, terisi:90, panen:'15 sampai 20 Des', min:2, tahan:'3 sampai 4 pekan', simpan:'Simpan di tempat gelap dan sejuk.', desc:'Kentang granola untuk goreng, rebus, dan sup.', rating:4.5},
    {id:8, nama:'Kunyit', kat:'Rempah', harga:18000, sat:'kg', pid:8, tipe:'ready', stok:58, min:1, tahan:'3 pekan', simpan:'Simpan kering, jangan terkena air.', desc:'Kunyit segar berwarna oranye pekat.', rating:4.8},
    {id:9, nama:'Kangkung', kat:'Sayur daun', harga:7000, sat:'ikat', pid:3, tipe:'ready', stok:50, min:1, tahan:'2 hari', simpan:'Rendam akar dalam air dangkal atau bungkus kertas lembap.', desc:'Kangkung darat segar, satu ikat sekitar 300 gram.', rating:4.7},
    {id:10, nama:'Serai', kat:'Rempah', harga:12000, sat:'kg', pid:8, tipe:'ready', stok:30, min:1, tahan:'2 pekan', simpan:'Simpan di kulkas dibungkus kertas.', desc:'Serai batang tebal dengan aroma harum.', rating:4.8}
];

// ================== DAERAH & TARIF ==================

// Daerah dan jarak ke titik kumpul TANILOKA (km).
// Ubah sesuai wilayah kalian.
var daerah = [
    {nama:'Berastagi', km:4},
    {nama:'Kabanjahe', km:12},
    {nama:'Tiga Panah', km:18},
    {nama:'Simpang Empat', km:22},
    {nama:'Sibolangit', km:35},
    {nama:'Pancur Batu', km:52}
];

var T = {
    dasar:5000,
    km:1500,
    kg:500,
    konversiIkat:0.3
}; // Tarif, tidak ditampilkan ke pembeli


// ================== UTILITAS ==================

var cart = {};

try {
    cart = JSON.parse(localStorage.getItem('tl-cart')) || {};
} catch(e) {
    cart = {};
}

function $(id) {
    return document.getElementById(id);
}

function rp(n) {
    return 'Rp ' + Math.round(n).toLocaleString('id-ID');
}

function getP(id) {
    return produk.filter(function(p) {
        return p.id === id;
    })[0];
}

function getF(id) {
    return petani.filter(function(f) {
        return f.id === id;
    })[0];
}

function sisa(p) {
    return p.tipe === 'po' ? p.kuota - p.terisi : p.stok;
}

function simpan() {
    try {
        localStorage.setItem('tl-cart', JSON.stringify(cart));
    } catch(e) {}
}

function berat(p, q) {
    return p.sat === 'kg' ? q : q * T.konversiIkat;
}


// ================== HALAMAN (ROUTER) ==================

function buka() {
    var h = location.hash.replace('#','') || 'beranda';
    var el = $('p-' + h);

    if (!el) {
        h = 'beranda';
        el = $('p-beranda');
    }

    document.querySelectorAll('.page').forEach(function(p) {
        p.classList.remove('on');
    });

    el.classList.add('on');

    document.querySelectorAll('#nav a').forEach(function(a) {
        a.classList.toggle('on', a.dataset.p === h);
    });

    $('nav').classList.remove('open');
    window.scrollTo(0, 0);

    var v = $('vtesti');

    if (h === 'petani') {
        v.play && v.play().catch(function() {});
    } else {
        v.pause && v.pause();
    }

    if (h === 'beranda') hitungAngka();
    if (h === 'keranjang') tampilKeranjang();
}

window.addEventListener('hashchange', buka);

$('burger').onclick = function() {
    $('nav').classList.toggle('open');
};


// ================== KATALOG ==================

var kategori = 'Semua';

function buatKategori() {
    var daftar = ['Semua'];

    produk.forEach(function(p) {
        if (daftar.indexOf(p.kat) < 0) {
            daftar.push(p.kat);
        }
    });

    $('cats').innerHTML = daftar.map(function(k) {
        return '<button class="chip' + (k === kategori ? ' on' : '') + '" data-k="' + k + '">' + k + '</button>';
    }).join('');
}

function tampil() {
    var cari = $('q').value.toLowerCase();
    var jenis = $('jenis').value;

    var hasil = produk.filter(function(p) {
        var teks = (
            p.nama + ' ' +
            getF(p.pid).nama + ' ' +
            getF(p.pid).desa
        ).toLowerCase();

        return (
            (kategori === 'Semua' || p.kat === kategori) &&
            (jenis === 'all' || p.tipe === jenis) &&
            teks.indexOf(cari) >= 0
        );
    });

    var u = $('sort').value;

    if (u === 'murah') hasil.sort(function(a,b) {
        return a.harga - b.harga;
    });

    if (u === 'mahal') hasil.sort(function(a,b) {
        return b.harga - a.harga;
    });

    if (u === 'rating') hasil.sort(function(a,b) {
        return b.rating - a.rating;
    });

    if (u === 'baru') hasil.sort(function(a,b) {
        return b.id - a.id;
    });

    $('hasil').textContent = hasil.length + ' produk ditemukan';

    $('grid').innerHTML = hasil.length ? hasil.map(function(p) {
        var po = p.tipe === 'po';
        var f = getF(p.pid);
        var s = sisa(p);

        var info = po
            ? (s > 0 ? 'Sisa kuota ' + s + ' kg, panen ' + p.panen : 'Kuota penuh, panen ' + p.panen)
            : 'Stok ' + p.stok + ' ' + p.sat;

        var meter = po
            ? '<div class="meter"><i style="width:' + (p.terisi / p.kuota * 100) + '%"></i></div>'
            : '';

        return '<article class="card">' +
            '<div class="img" data-act="detail" data-id="' + p.id + '" style="--img:url(images/produk-' + p.id + '.jpg)" data-label="images/produk-' + p.id + '.jpg">' +
            '<span class="tag' + (po ? ' po' : '') + '">' + (po ? 'Pre-order' : 'Siap kirim') + '</span>' +
            '</div>' +
            '<div class="b">' +
            '<h3 data-act="detail" data-id="' + p.id + '">' + p.nama + '</h3>' +
            '<div class="price">' + rp(p.harga) + ' <span class="muted">/ ' + p.sat + '</span></div>' +
            '<div class="fm">' + f.nama + ', ' + f.desa + '</div>' +
            '<div class="muted">Rating ' + p.rating + ' | ' + info + '</div>' +
            meter +
            '<div class="row">' +
            '<button class="btn line" data-act="detail" data-id="' + p.id + '">Detail</button>' +
            '<button class="btn" data-act="add" data-id="' + p.id + '"' + (s <= 0 ? ' disabled' : '') + '>' + (po ? 'Pre-order' : 'Tambah') + '</button>' +
            '</div></div></article>';
    }).join('') : '<p class="muted">Tidak ada produk yang cocok. Coba kata kunci atau filter lain.</p>';
}

$('cats').onclick = function(e) {
    var k = e.target.dataset.k;

    if (!k) return;

    kategori = k;
    buatKategori();
    tampil();
};

$('q').oninput = tampil;
$('jenis').onchange = tampil;
$('sort').onchange = tampil;


// ================== DETAIL PRODUK (JENDELA) ==================

function detail(id) {
    var p = getP(id);
    var f = getF(p.pid);
    var po = p.tipe === 'po';
    var bagianPetani = p.harga * 0.92;

    $('mbody').innerHTML =
        '<h2 style="margin:0;max-width:none">' + p.nama + '</h2>' +
        '<div class="dt">' +
        '<div class="img" style="--img:url(images/produk-' + p.id + '.jpg)" data-label="images/produk-' + p.id + '.jpg"></div>' +
        '<div>' +
        '<p>' + p.desc + '</p>' +
        '<div class="dl">' +
        '<div><span>Harga</span><b>' + rp(p.harga) + ' / ' + p.sat + '</b></div>' +
        '<div><span>Bagian untuk petani</span><span>' + rp(bagianPetani) + ' (92%)</span></div>' +
        '<div><span>Status</span><span>' + (po ? 'Pre-order, panen ' + p.panen : 'Siap kirim, stok ' + p.stok + ' ' + p.sat) + '</span></div>' +
        '<div><span>Minimal beli</span><span>' + p.min + ' ' + p.sat + '</span></div>' +
        '<div><span>Petani</span><span>' + f.nama + ', ' + f.desa + '</span></div>' +
        '<div><span>Cara tanam</span><span>' + f.cara + '</span></div>' +
        '<div><span>Daya tahan</span><span>' + p.tahan + '</span></div>' +
        '<div><span>Rating</span><span>' + p.rating + ' dari 5</span></div>' +
        '</div>' +
        '<p class="muted">Cara menyimpan: ' + p.simpan + '</p>' +
        (po ? '<p class="muted">Pre-order dibayar setelah panen dikonfirmasi petani.</p>' : '') +
        '<button class="btn full" data-act="add" data-id="' + p.id + '"' + (sisa(p) <= 0 ? ' disabled' : '') + '>' + (sisa(p) <= 0 ? 'Kuota penuh' : 'Tambah ke keranjang') + '</button>' +
        '</div></div>';

    bukaModal();
}

function bukaModal() {
    $('modal').classList.add('on');
    $('modal').setAttribute('aria-hidden','false');
}

function tutupModal() {
    $('modal').classList.remove('on');
    $('modal').setAttribute('aria-hidden','true');
}

$('mx').onclick = tutupModal;

$('modal').onclick = function(e) {
    if (e.target === this) tutupModal();
};

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') tutupModal();
});


// ================== KERANJANG ==================

function badge() {
    var n = 0;

    for (var k in cart) {
        n += cart[k];
    }

    $('badge').textContent = n;
}

function tambah(id, d) {
    var p = getP(id);
    var q = (cart[id] || 0) + d;

    if (q < 0) q = 0;

    if (q > sisa(p)) {
        q = sisa(p);
        alert('Jumlah mencapai batas stok atau kuota untuk ' + p.nama + '.');
    }

    if (q > 0 && q < p.min) {
        q = d > 0 ? p.min : 0;
    }

    if (q) {
        cart[id] = q;
    } else {
        delete cart[id];
    }

    simpan();
    badge();

    if ($('p-keranjang').classList.contains('on')) {
        tampilKeranjang();
    }
}

function hitung() {
    var sub = 0;
    var kg = 0;
    var adaPO = false;

    for (var id in cart) {
        var p = getP(+id);
        var q = cart[id];

        sub += q * p.harga;
        kg += berat(p, q);

        if (p.tipe === 'po') adaPO = true;
    }

    var kgBulat = Math.ceil(kg);
    var antar = $('metode').value === 'antar';

    var d = daerah.filter(function(x) {
        return x.nama === $('daerah').value;
    })[0];

    var ong = null;

    if (!sub) {
        ong = 0;
    } else if (!antar) {
        ong = 0;
    } else if (d) {
        ong = Math.ceil((T.dasar + d.km * T.km + kgBulat * T.kg) / 500) * 500;
    }

    return {
        sub:sub,
        kg:kg,
        ong:ong,
        d:d,
        antar:antar,
        adaPO:adaPO
    };
}

function tampilKeranjang() {
    var ids = Object.keys(cart);

    $('cart').innerHTML = ids.length ? ids.map(function(id) {
        var p = getP(+id);
        var q = cart[id];
        var f = getF(p.pid);

        return '<div class="crow">' +
            '<div>' +
            '<b>' + p.nama + '</b>' +
            '<small>' + f.nama + ', ' + f.desa + (p.tipe === 'po' ? ' | Pre-order, bayar setelah panen' : '') + '</small>' +
            '<small>' + rp(p.harga) + ' / ' + p.sat + '</small>' +
            '</div>' +
            '<div class="qty">' +
            '<button data-act="dec" data-id="' + id + '" aria-label="Kurangi">-</button>' +
            '<b>' + q + '</b>' +
            '<button data-act="inc" data-id="' + id + '" aria-label="Tambah">+</button>' +
            '</div>' +
            '<button class="del" data-act="del" data-id="' + id + '">Hapus</button>' +
            '</div>';
    }).join('') : '<p class="muted">Keranjang masih kosong.</p><a class="btn" href="#katalog" style="margin-top:12px">Pilih hasil panen</a>';

    $('l-daerah').style.display = $('l-alamat').style.display =
        $('metode').value === 'antar' ? '' : 'none';

    var h = hitung();

    $('s-sub').textContent = rp(h.sub);
    $('s-kg').textContent = (Math.round(h.kg * 10) / 10) + ' kg';

    var note = '';

    if (!ids.length) {
        $('s-km').textContent = '-';
        $('s-ong').textContent = '-';
        $('s-jd').textContent = '-';
        note = 'Tambahkan produk untuk menghitung ongkir.';
    } else if (!h.antar) {
        $('s-km').textContent = '-';
        $('s-ong').textContent = 'Gratis';
        $('s-jd').textContent = 'Ambil di titik kumpul';
    } else if (!h.d) {
        $('s-km').textContent = '-';
        $('s-ong').textContent = 'Pilih daerah dulu';
        $('s-jd').textContent = '-';
        note = 'Pilih daerah kamu agar ongkir terhitung.';
    } else {
        $('s-km').textContent = h.d.km + ' km';
        $('s-ong').textContent = rp(h.ong);
        $('s-jd').textContent = h.d.km <= 25 ? 'Selasa dan Jumat' : 'Jumat';
    }

    if (h.adaPO) {
        note += ' Pesanan pre-order dibayar setelah panen dikonfirmasi.';
    }

    $('s-note').textContent = note;
    $('s-tot').textContent = rp(h.sub + (h.ong || 0));
    $('pesan').disabled = !ids.length;
}

$('metode').onchange = tampilKeranjang;
$('daerah').onchange = tampilKeranjang;

$('daerah').innerHTML =
    '<option value="">Pilih daerah</option>' +
    daerah.map(function(d) {
        return '<option>' + d.nama + '</option>';
    }).join('');

$('pesan').onclick = function() {
    var h = hitung();

    if (!$('f-nama').value.trim() || !$('f-hp').value.trim()) {
        alert('Isi nama dan nomor WhatsApp dulu.');
        return;
    }

    if (h.antar && (!h.d || !$('f-alamat').value.trim())) {
        alert('Pilih daerah dan isi alamat lengkap dulu.');
        return;
    }

    var no = 'TNL-' + Math.floor(100000 + Math.random() * 900000);

    $('mbody').innerHTML =
        '<h2 style="margin:0">Pesanan diterima</h2>' +
        '<p style="margin-top:10px">Nomor pesanan <b>' + no + '</b>. Total ' + rp(h.sub + h.ong) + '. Petani akan mengonfirmasi lewat WhatsApp ke ' + $('f-hp').value + '.</p>' +
        '<p class="muted">Ini masih tampilan contoh. Pesanan belum tersimpan ke database.</p>' +
        '<a class="btn" href="#beranda" onclick="tutupModal()" style="margin-top:14px">Kembali ke beranda</a>';

    bukaModal();
    cart = {};
    simpan();
    badge();
    tampilKeranjang();
};


// ================== PETANI ==================

function buatFilterDesa() {
    var d = ['Semua desa'];

    petani.forEach(function(f) {
        if (d.indexOf(f.desa) < 0) {
            d.push(f.desa);
        }
    });

    $('fdesa').innerHTML = d.map(function(x) {
        return '<option>' + x + '</option>';
    }).join('');
}

function tampilPetani() {
    var v = $('fdesa').value;

    $('farm').innerHTML = petani.filter(function(f) {
        return v === 'Semua desa' || f.desa === v;
    }).map(function(f) {
        return '<article class="fc">' +
            '<div class="img" style="--img:url(images/petani-' + f.id + '.jpg)" data-label="images/petani-' + f.id + '.jpg"></div>' +
            '<div class="b">' +
            '<b>' + f.nama + '</b>' +
            '<div class="muted">' + f.desa + ' | Lahan ' + f.lahan + '</div>' +
            '<div class="muted">' + f.kom + ' | ' + f.cara + '</div>' +
            '<p>' + f.cerita + '</p>' +
            '<button class="btn line" data-act="produkpetani" data-nama="' + f.nama + '">Lihat produknya</button>' +
            '</div></article>';
    }).join('');
}

$('fdesa').onchange = tampilPetani;

var vt = $('vtesti');

vt.querySelector('source').addEventListener('error', function() {
    vt.style.display = 'none';
    $('mute').style.display = 'none';
});

$('mute').onclick = function() {
    vt.muted = !vt.muted;
    this.textContent = vt.muted ? 'Nyalakan suara' : 'Matikan suara';
};


// ================== JADWAL ==================

$('jd').innerHTML = produk.filter(function(p) {
    return p.tipe === 'po';
}).map(function(p) {
    return '<tr><td>' + p.nama + '</td><td>' + getF(p.pid).nama + '</td><td>' + p.panen + '</td><td>' + p.terisi + ' / ' + p.kuota + ' kg</td></tr>';
}).join('');


// ================== INFORMASI (TAB) ==================

$('tabs').onclick = function(e) {
    var t = e.target.dataset.t;

    if (!t) return;

    document.querySelectorAll('#tabs .chip').forEach(function(c) {
        c.classList.toggle('on', c.dataset.t === t);
    });

    document.querySelectorAll('.tp').forEach(function(p) {
        p.classList.toggle('on', p.id === t);
    });
};


// ================== AKSI UMUM (TOMBOL DATA-ACT) ==================

document.addEventListener('click', function(e) {
    var el = e.target.closest('[data-act]');

    if (!el) return;

    var a = el.dataset.act;
    var id = +el.dataset.id;

    if (a === 'detail') {
        detail(id);
    }

    if (a === 'add') {
        tambah(id, getP(id).min);

        var n = getP(id).nama;

        tutupModal();

        $('badge').animate(
            [
                {transform:'scale(1.5)'},
                {transform:'scale(1)'}
            ],
            250
        );
    }

    if (a === 'inc') {
        tambah(id, 1);
    }

    if (a === 'dec') {
        tambah(id, -1);
    }

    if (a === 'del') {
        delete cart[id];
        simpan();
        badge();
        tampilKeranjang();
    }

    if (a === 'produkpetani') {
        $('q').value = el.dataset.nama;
        kategori = 'Semua';
        buatKategori();
        tampil();
        location.hash = '#katalog';
    }
});


// ================== LAIN-LAIN ==================

var angkaJalan = false;

function hitungAngka() {
    if (angkaJalan) return;

    angkaJalan = true;

    document.querySelectorAll('[data-to]').forEach(function(el) {
        var tujuan = +el.dataset.to;
        var n = 0;

        var t = setInterval(function() {
            n++;

            if (n >= tujuan) {
                n = tujuan;
                clearInterval(t);
            }

            el.textContent = n;
        }, 80);
    });
}

$('cf').onsubmit = function(e) {
    e.preventDefault();

    $('cf-ok').textContent = 'Pesan terkirim. Kami membalas dalam 1 hari kerja.';

    this.reset();
};


// ================== MULAI ==================

buatKategori();
tampil();
buatFilterDesa();
tampilPetani();
badge();
buka();