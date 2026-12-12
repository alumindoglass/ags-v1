/* PT Alumindo Glass Solution — interaksi halaman */
(function(){
const WA = '6281112211211';
const waLink = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);

const HOME_TITLE = document.title;
/* ---------- Data produk ----------
   Sumber: tostemindonesia.com (halaman products-overview), katalog GIESTA resmi, archify (VIEW),
   ykkap.co.id/products/*. Nilai yang tidak dipublikasikan ditulis "–" atau "Konfirmasi". */
const TOSTEM_WARRANTY = 'Garansi TOSTEM: sistem & perangkat 5 tahun, warna 15–20 tahun.';
const YKK_FINISH = 'Anodize, Anodize Plus (elektrodeposisi khas YKK AP, cocok untuk eksterior), Powder Coating min. 50 μm';
const PRODUCTS = [
  { id:'grants', brand:'TOSTEM', name:'GRANTS', tagline:'Seri unggulan TOSTEM untuk pemandangan panorama',
    cat:'Jendela & Pintu', app:['Rumah tapak','Apartemen'], seg:'Unggulan',
    open:['Sliding','Casement','Awning','Fixed','Swing'], perf:['Tahan angin','Kedap air','Redam suara'],
    desc:'Desain inovatif GRANTS menghasilkan bidang kaca yang lebih luas untuk pemandangan panorama, membawa standar pintu dan jendela aluminium ke tingkat yang lebih tinggi.',
    p:{wind:'ASTM E330: 2.000 Pa', water:'ASTM: 300 Pa', air:'ASTM E283: 10,7 m³/h·m²', sound:'JIS: 25 dB'}, windPa:2000, waterPa:300,
    feat:['Desain panel tersembunyi (conceal panel)','Meeting stile yang saling menumpuk pada sliding 4 panel','Hardware desain L-Fit','Double barrier drainage system','Mullion dan transom berproporsi seimbang','AirFlow System tersembunyi (opsional)'],
    range:[['Sliding','Sliding Window 2 panel / 2 jalur'],['Sliding','Sliding Window 4 panel / 2 jalur'],['Sliding','Sliding Window 3 panel / 2 jalur (SFS)'],['Fixed','Fixed Window'],['Fixed','Corner Fixed Window'],['Awning','Awning Window'],['Casement','Casement dengan friction stay'],['Casement','Casement dengan hinge / pivot'],['Kombinasi','Mixed Window; kasa serangga awning & casement'],['Sliding','Sliding Door 2P/2T, 4P/2T, 3P/2T SFS'],['Sliding','Sliding Door 3P/3T dan 6P/3T'],['Sliding','Corner Sliding Door 2+2 dan 3+3 panel'],['Kombinasi','Insect Sliding Screen Door'],['Swing','Out-swing Door (single)']],
    spec:[['Kategori','Pintu & jendela'],['Tekanan angin','ASTM E330: 2.000 Pa'],['Kedap air','ASTM: 300 Pa'],['Kedap udara','ASTM E283: 10,7 m³/h·m²'],['Insulasi suara','JIS: 25 dB'],['Hardware','L-Fit design'],['Drainase','Double barrier'],['Ventilasi','AirFlow System tersembunyi (opsional)']],
    img:'img/grants-view.jpg', gallery:['img/grants-view.jpg','img/hero-grants.jpg','img/grants-dining.jpg'], section:'sliding', warranty:TOSTEM_WARRANTY },
  { id:'atis', brand:'TOSTEM', name:'ATIS', tagline:'Bingkai jendela sebagai karya seni yang bergerak',
    cat:'Jendela & Pintu', app:['Rumah tapak'], seg:'Premium',
    open:['Sliding','Casement','Awning','Fixed','Swing'], perf:['Tahan angin','Kedap air','Redam suara','Keamanan'],
    desc:'Inovasi terbaru TOSTEM dengan teknologi yang telah dipatenkan. Desainnya artistik dan minimal, membingkai pemandangan seperti foto di dinding.',
    p:{wind:'JIS: 1.200 Pa · ASTM E330: 2.000 Pa', water:'JIS: 250 Pa · ASTM: 300 Pa', air:'JIS: 2,0 m³/h·m² · ASTM E283: 10,7 m³/h·m²', sound:'JIS: 25 dB'}, windPa:2000, waterPa:300,
    feat:['Tidak ada baut terlihat; seluruh perangkat bekerja di dalam kusen','Pegangan L-Fit yang nyaman digenggam','Kasa serangga dengan kawat 40% lebih tipis, 20% lebih rapat, dan sirkulasi udara 20% lebih banyak','Jendela posisi tinggi dapat dibuka-tutup tanpa menjangkau ketinggiannya','Sirkulasi udara tetap berjalan saat hujan, dengan 2 cara pengoperasian'],
    range:[['Sliding','Sliding Window Tilt & Slide'],['Sliding','Sliding Window 2P/2T dan 4P/2T'],['Awning','Awning Window (slit, operator, cam-latch)'],['Casement','Casement Window (operator, cam-latch)'],['Fixed','Fixed Window (corner, single, unit)'],['Sliding','Sliding Door 2P, 3P, 4P, 6P pada 2 jalur'],['Swing','Swing Door single & double']],
    spec:[['Kategori','Pintu & jendela'],['Tekanan angin','JIS: 1.200 Pa · ASTM E330: 2.000 Pa'],['Kedap air','JIS: 250 Pa · ASTM: 300 Pa'],['Kedap udara','JIS: 2,0 m³/h·m² · ASTM E283: 10,7 m³/h·m²'],['Insulasi suara','JIS: 25 dB'],['Hardware','L-Fit, tersembunyi di dalam kusen']],
    img:'img/atis.jpg', gallery:['img/atis.jpg'], section:'sliding', warranty:TOSTEM_WARRANTY },
  { id:'we-plus', brand:'TOSTEM', name:'WE PLUS', tagline:'Serbaguna untuk bangunan bertingkat tinggi',
    cat:'Jendela & Pintu', app:['Apartemen','Komersial'], seg:'Gedung tinggi',
    open:['Sliding','Casement','Awning','Fixed','Swing'], perf:['Tahan angin','Kedap air','Redam suara'],
    desc:'Lolos berbagai pengujian ketat berdasarkan ASTM dan standar internal TOSTEM. Tersedia dalam berbagai desain dengan tinggi maksimal 3 meter untuk bangunan bertingkat tinggi.',
    p:{wind:'ASTM E330: 1.600 Pa', water:'ASTM: 240 Pa', air:'ASTM E283: 10,7 m³/h·m²', sound:'JIS A4706 & A4702: 25 dB'}, windPa:1600, waterPa:240,
    feat:['Meeting stile pintu geser dirancang menahan beban angin tinggi','Attachment menjaga stabilitas dan menahan air bila sealant menua','Kunci panel luar yang mudah disetel','Kunci keamanan berkualitas tinggi','Limit arm (pembatas bukaan jendela)','Sill attachment untuk beton pracetak (opsional)'],
    range:[['Fixed','Fixed Window dan Corner Fixed'],['Awning','Awning Window single / multi lock'],['Casement','Casement Window single / multi lock'],['Kombinasi','Mixed Window'],['Sliding','Sliding Door 2P/2T'],['Sliding','Sliding 4P/2T dan 3P/3T'],['Swing','Out-swing & In-swing Door, single / double']],
    spec:[['Kategori','Pintu & jendela untuk gedung tinggi'],['Tinggi maksimal','3 m'],['Tekanan angin','ASTM E330: 1.600 Pa'],['Kedap air','ASTM: 240 Pa'],['Kedap udara','ASTM E283: 10,7 m³/h·m²'],['Insulasi suara','JIS: 25 dB']],
    img:'img/we-plus.jpg', gallery:['img/we-plus.jpg'], section:'sliding', warranty:TOSTEM_WARRANTY },
  { id:'we-70', brand:'TOSTEM', name:'WE 70', tagline:'Kualitas TOSTEM untuk kebutuhan sehari-hari',
    cat:'Jendela & Pintu', app:['Rumah tapak','Komersial'], seg:'Ekonomis',
    open:['Sliding','Casement','Awning','Fixed','Swing','Folding','Louver'], perf:['Kedap air','Redam suara'],
    desc:'WE 70 menghadirkan kualitas TOSTEM dalam kehidupan sehari-hari. Dibangun untuk pasar umum dengan standar kualitas yang tetap ketat dan harga yang terjangkau.',
    p:{wind:'JIS S-1: 800 Pa', water:'JIS W-2: 150 Pa', air:'JIS A-3', sound:'JIS: 25 dB'}, windPa:800, waterPa:150,
    feat:['Kunci keamanan berkualitas tinggi','Sill kedap air dengan perangkat drainase','Handle yang mudah digenggam','Kasa serangga geser di sisi dalam','Kunci panel luar yang mudah disetel','Kombinasi dengan jendela mati tanpa transom tambahan'],
    range:[['Sliding','Sliding Window 2P/2T, 4P/2T, 3P/2T SFS'],['Fixed','Fixed dan Corner Fixed Window'],['Awning','Awning Window'],['Casement','Casement single & double'],['Louver','Aluminium Louver dan Glass Louver'],['Kombinasi','Mixed Window'],['Sliding','Sliding Door 2P/2T, 4P/2T, 3P/2T SFS, 3P/3T, 6P/3T'],['Sliding','Sliding Door Entrance 2P dan 4P'],['Swing','Out-swing & In-swing, single / double'],['Folding','Folding Door 4, 6, dan 8 panel'],['Kombinasi','AirFlow Door']],
    spec:[['Kategori','Pintu & jendela'],['Tekanan angin','JIS S-1: 800 Pa'],['Kedap air','JIS W-2: 150 Pa'],['Kedap udara','JIS A-3'],['Insulasi suara','JIS: 25 dB']],
    img:'img/we-70.jpg', gallery:['img/we-70.jpg'], section:'sliding', warranty:TOSTEM_WARRANTY },
  { id:'view', brand:'TOSTEM', name:'VIEW & VIEW PLUS', tagline:'Visibilitas lapang, kaca ganda hingga 28 mm',
    cat:'Jendela & Pintu', app:['Rumah tapak','Apartemen'], seg:'Premium',
    open:['Sliding','Casement','Awning','Fixed','Swing','Louver'], perf:['Kedap air','Tahan angin','Kaca ganda','Redam suara'],
    desc:'VIEW memberikan visibilitas yang baik dengan kualitas JIS. VIEW Plus membantu menghemat energi dan meredam suara lewat kaca ganda dengan ketebalan maksimal 28 mm. Tersedia dalam berbagai varian dengan tinggi hingga 3 meter.',
    p:{wind:'–', water:'–', air:'–', sound:'–'}, windPa:0, waterPa:0,
    feat:['Kunci panel luar yang mudah disetel','Bottom guide untuk gerak daun yang stabil','Stopper pada daun geser','Drain valve untuk membuang air'],
    range:[['Sliding','Sliding Window 2P/2T, 3P/2T SFS, 4P/2T FSSF'],['Casement','Casement single & double'],['Awning','Awning Window'],['Fixed','Fixed dan Corner Fixed Window'],['Louver','Aluminium Louver'],['Sliding','Sliding Door 2P/2T, 3P/2T SFS, 3P/3T, 4P/2T, 6P/3T'],['Swing','Out-swing & In-swing, single / double']],
    spec:[['Kategori','Pintu & jendela'],['Kaca (VIEW Plus)','Kaca ganda, tebal maksimal 28 mm'],['Tinggi maksimal','3 m'],['Data uji performa','Tersedia atas permintaan']],
    img:'img/view-bedroom.jpg', gallery:['img/view-bedroom.jpg','img/view-kitchen.jpg','img/view-study.jpg','img/view-kitchen-grid.jpg','img/view-stair.jpg'], section:'sliding', warranty:TOSTEM_WARRANTY },
  { id:'ez', brand:'TOSTEM', name:"E'Z", tagline:'Curtain wall ramping untuk muka toko dan komersial',
    cat:'Fasad & Curtain Wall', app:['Komersial'], seg:'Komersial',
    open:['Curtain wall'], perf:['Tahan angin','Kedap air','Redam suara'],
    desc:"E'Z memadukan performa dan keindahan lewat desain curtain wall yang ramping dengan sistem drainase. Kualitas andal dan nilai yang baik untuk muka toko dan bangunan komersial.",
    p:{wind:'JIS S-3: 1.600 Pa', water:'JIS W-5: 500 Pa', air:'JIS A-4: 2 m³/h·m²', sound:'JIS T-1: 25 dB'}, windPa:1600, waterPa:500,
    feat:['Profil curtain wall yang ramping','Sistem drainase terintegrasi','Cocok untuk storefront dan bangunan komersial'],
    range:[['Curtain wall',"Curtain wall E'Z untuk storefront"]],
    spec:[['Kategori','Curtain wall'],['Tekanan angin','JIS S-3: 1.600 Pa'],['Kedap air','JIS W-5: 500 Pa'],['Kedap udara','JIS A-4: 2 m³/h·m²'],['Insulasi suara','JIS T-1: 25 dB']],
    img:'img/ez.jpg', gallery:['img/ez.jpg'], section:'cw', warranty:TOSTEM_WARRANTY },
  { id:'in16', brand:'TOSTEM', name:'IN16 & Interior', tagline:'Pembagi ruang interior yang ramping dan rapi',
    cat:'Interior', app:['Rumah tapak','Apartemen','Komersial'], seg:'Interior',
    open:['Hanging','Sliding','Swing','Fixed'], perf:[],
    desc:'Interior Series adalah pilihan mewah dan tahan lama untuk membagi ruang: tipe gantung tanpa floor track, tipe sliding dengan floor track, dan tipe swing. IN16 hadir dengan profil 16 mm dan perangkat tersembunyi.',
    p:{wind:'–', water:'–', air:'–', sound:'–'}, windPa:0, waterPa:0,
    feat:['Tanpa sekrup dan tutup yang terlihat','Profil 16 mm untuk frame, panel, dan handle','Panel catch tersembunyi','Engsel tersembunyi','Roller gantung tersembunyi'],
    range:[['Hanging','Hanging Door on-wall 1P/1T dan 2P/1T'],['Hanging','Hanging Door in-wall 1P/1T'],['Hanging','Hanging Door 2P/2T'],['Sliding','Partition Door 2P/2T, 4P/2T, 3P/3T, 6P/3T'],['Hanging','IN16 Hanging Door'],['Swing','IN16 Swing Door'],['Fixed','IN16 Fixed Divider']],
    spec:[['Kategori','Pintu & partisi interior'],['Profil IN16','Frame, panel, dan handle 16 mm'],['Perangkat','Catch, engsel, dan roller tersembunyi'],['Tipe','Hanging, sliding (floor track), swing, fixed divider']],
    img:'img/in16.jpg', gallery:['img/in16.jpg','img/view-office.jpg'], section:'door', warranty:TOSTEM_WARRANTY },
  { id:'giesta', brand:'TOSTEM', name:'GIESTA', tagline:'Pintu utama berinsulasi dengan kunci ganda',
    cat:'Pintu Utama', app:['Rumah tapak'], seg:'Pintu utama',
    open:['Swing'], perf:['Tahan angin','Kedap air','Keamanan'],
    desc:'Pintu utama dari panel baja berlapis lembaran resin pola kayu atau finishing metalik, dengan inti insulasi dan sistem kunci ganda. Tersedia tipe in-swing dan out-swing, dalam konfigurasi single, dengan sidelight, atau double.',
    p:{wind:'JIS S-2: 1.200 Pa · ASTM: 1.200 Pa', water:'Out-swing JIS W-2: 150 Pa · in-swing: tidak diberi rating', air:'Out-swing JIS A-4 · in-swing dengan sill ASTM 75 Pa', sound:'Tidak diberi rating'}, windPa:1200, waterPa:150,
    feat:['Desain yang mencegah jari terjepit saat pintu menutup','Panel baja berinsulasi, tahan cuaca dan rayap, menahan perpindahan panas','Kunci ganda dengan tiga latch berbentuk sabit','Push & pull bar handle untuk tipe out-swing','Kunci reversible','Thumb-turn yang dapat dilepas'],
    range:[['Swing','Single leaf (in-swing / out-swing)'],['Swing','Dengan sidelight (dengan / tanpa kaca)'],['Swing','Double leaf'],['Desain','Simple & Minimalistic: P01, P02, P03'],['Desain','Modern but Traditional: D01, D02, D03'],['Desain','Glass with Style: G01, G02, G03, G04']],
    spec:[['Kedalaman frame','101,6 mm'],['Tinggi ambang','Out-swing 50 mm; in-swing luar 30 / dalam 14 mm'],['Panel pintu','Baja; luar resin laminasi, dalam epoxy anti karat'],['Inti panel','Polystyrene (EPS foam)'],['Kaca','Insulating glass 23 mm (desain berkaca)'],['Tekanan angin','JIS S-2: 1.200 Pa'],['Kedap air','Out-swing JIS W-2: 150 Pa'],['Kedap udara','Out-swing JIS A-4'],['Warna','Turin Pine, Crea Mocha, Crea Rusk, Teak, Autumn Brown, Polish Silver, Silky White'],['Aksesori','Handle tipe A/F/K/L, digital lock, door closer, door guard, door scope']],
    img:'img/giesta-door.jpg', gallery:['img/giesta-door.jpg','img/giesta-reference.jpg','img/giesta-entrance.jpg','img/giesta-panel-3.jpg','img/giesta-panel-2.jpg'], section:'door', warranty:'Garansi TOSTEM: sistem & perangkat 5 tahun, warna 10 tahun.' },

  { id:'nexsta', brand:'YKK AP', name:'NEXSTA', tagline:'Generasi baru jendela & pintu mewah',
    cat:'Jendela & Pintu', app:['Rumah tapak','Apartemen','Komersial'], seg:'Mewah',
    open:['Sliding','Casement','Awning','Fixed','Swing','Folding','Louver'], perf:['Tahan angin','Kedap air','Redam suara','Kaca ganda','Keamanan'],
    desc:'Merek kelas mewah YKK AP Indonesia yang berfokus pada performa, keamanan, dan desain, disesuaikan dengan iklim dan gaya hidup lokal. Cocok untuk bukaan besar dan bangunan tinggi dengan konsep green building.',
    p:{wind:'Hingga 1.600 Pa (defleksi L/125, L/175)', water:'300 / 350 Pa (sistem isobarik); fix 500 Pa', air:'JIS A-4', sound:'JIS T-1 (-25 dB) / T-2 (-30 dB); ISO Rw 24–30'}, windPa:1600, waterPa:500,
    feat:['Ketahanan buka-tutup lebih dari 30.000 siklus','Tahan benturan sandbag 30 kg dari ketinggian 170 mm','Gaya buka di bawah 50 N, mudah dioperasikan anak-anak','Kaca ganda hingga 6 + A6 + 6 mm untuk efisiensi energi'],
    range:[['Sliding','Sliding Window dan Wide View Sliding'],['Sliding','Sliding Door'],['Awning','Top Hung dan High Ventilation Window'],['Casement','Casement'],['Folding','Folding Door'],['Swing','Butt Hinged Door dan Ventilation Door'],['Fixed','Fix dan Bovenlicht'],['Louver','Aluminum Louver dan Lattice']],
    spec:[['Segmen','Mewah'],['Tekanan angin','Hingga 1.600 Pa'],['Kedap air','300 / 350 Pa; tipe fix 500 Pa'],['Kedap udara','JIS A-4'],['Insulasi suara','JIS T-1 / T-2; ISO Rw 24–30'],['Ketahanan','> 30.000 siklus buka-tutup'],['Kaca','Hingga 6 + A6 + 6 mm'],['Alur kaca','Sliding 18 / 22 mm; fix & casement 24 mm; folding 26 mm']],
    img:'img/nexsta.jpg', gallery:['img/nexsta.jpg'], section:'sliding' },
  { id:'madela', brand:'YKK AP', name:'MADELA', tagline:'Jendela untuk kebutuhan hunian masa depan',
    cat:'Jendela & Pintu', app:['Rumah tapak','Apartemen'], seg:'Menengah atas',
    open:['Sliding','Casement','Awning','Fixed','Swing'], perf:['Tahan angin','Kedap air','Redam suara'],
    desc:'Jendela kelas menengah atas dengan konsep "Simple and Easy". Komponen utama memakai part asli YKK AP, dengan stile ramping yang tetap kuat sehingga tidak menghalangi pandangan.',
    p:{wind:'MADELA-H hingga 1.200 Pa · MADELA-L hingga 600 Pa', water:'MADELA-H hingga 200 Pa · MADELA-L hingga 100 Pa', air:'–', sound:'-25 dB'}, windPa:1200, waterPa:200,
    feat:['Part asli YKK AP untuk komponen utama','Stile ramping yang tidak menghalangi pandangan','Uji buka-tutup 10.000 siklus tanpa kerusakan','Kemasan knock-down untuk pengiriman efisien'],
    range:[['Sliding','Sliding Window'],['Awning','Top Hung'],['Casement','Casement'],['Fixed','Fix'],['Sliding','Sliding Door'],['Swing','Door']],
    spec:[['Segmen','Menengah atas'],['Varian','MADELA-H dan MADELA-L'],['Tekanan angin','H: 1.200 Pa · L: 600 Pa'],['Kedap air','H: 200 Pa · L: 100 Pa'],['Insulasi suara','-25 dB'],['Ketahanan','10.000 siklus buka-tutup']],
    img:'img/madela.jpg', gallery:['img/madela.jpg'], section:'sliding' },
  { id:'fronterra', brand:'YKK AP', name:'FRONTERRA', tagline:'Pintu masuk hybrid: panel motif kayu, frame aluminium',
    cat:'Pintu Utama', app:['Rumah tapak','Apartemen','Komersial'], seg:'Mewah & menengah atas',
    open:['Swing'], perf:['Keamanan'],
    desc:'Pintu masuk yang memadukan panel bermotif kayu dengan frame aluminium, tahan cuaca, dan serasi dengan jendela aluminium YKK AP.',
    p:{wind:'Lulus uji · nilai atas permintaan', water:'–', air:'–', sound:'–'}, windPa:0, waterPa:0,
    feat:['Empat desain panel: BASIC, AXIS, DUAL, FLUTE','Tepi aluminium melindungi dari air dan serangga','Strip mohair di bawah meredam suara dan cahaya','Uji buka-tutup 10.000 siklus','Serasi dengan jendela MADELA / NEXSTA dan kanopi GRANROOF'],
    range:[['Desain','BASIC'],['Desain','AXIS'],['Desain','DUAL (dengan aksen)'],['Desain','FLUTE (dengan aksen)']],
    spec:[['Warna panel','WWG, ML, TG'],['Warna frame','Black (YK1N), Silver (YS1N)'],['Kombinasi warna','24 kombinasi'],['Finishing',YKK_FINISH],['Ketahanan','10.000 siklus buka-tutup']],
    img:'img/fronterra.jpg', gallery:['img/fronterra.jpg','img/granroof.jpg'], section:'door' },
  { id:'exhido', brand:'YKK AP', name:'EXHIDO', tagline:'Pintu masuk utama dengan performa tinggi',
    cat:'Pintu Utama', app:['Rumah tapak'], seg:'Mewah',
    open:['Swing'], perf:['Keamanan'],
    desc:'Pintu aluminium untuk pintu masuk utama, tersedia dalam beragam warna yang serasi dengan jendela aluminium. Dirancang menahan air dan serangga.',
    p:{wind:'–', water:'Bottom rail kedap air', air:'–', sound:'–'}, windPa:0, waterPa:0,
    feat:['Tinggi daun hingga 3.000 mm, lebar hingga 1.100 mm','Engsel aluminium teruji 200.000 siklus','Smart Control Key (silver, gold, atau hitam)','Opsi kunci ganda Miwa Lock (Jepang)','Corner cap di setiap sudut daun untuk keamanan'],
    range:[['Desain','Lattice & kaca'],['Desain','Slit Glazing Design'],['Desain','Slit Panel Design']],
    spec:[['Dimensi maksimal','T 3.000 mm × L 1.100 mm'],['Engsel','200.000 siklus'],['Kaca','8 mm, 10 mm, laminated 5 + 0,38 + 5 mm'],['Finishing',YKK_FINISH],['Aksesori','Door closer, door eye, door guard']],
    img:'img/exhido.jpg', gallery:['img/exhido.jpg'], section:'door' },
  { id:'ucw', brand:'YKK AP', name:'UCW-125', tagline:'Unitized curtain wall dengan konsep Green & Clean',
    cat:'Fasad & Curtain Wall', app:['Apartemen','Komersial'], seg:'Mewah',
    open:['Curtain wall'], perf:['Tahan angin','Kedap air','Kaca ganda'],
    desc:'Unitized curtain wall untuk apartemen dan gedung komersial, dibangun dari teknologi dan pengalaman YKK AP di Jepang dan internasional.',
    p:{wind:'1.200 Pa (L/175); ultimate 1.800 Pa', water:'240 Pa', air:'75 Pa: 5,4 m³/h·m² (opsi 300 Pa)', sound:'Kaca ganda A12'}, windPa:1200, waterPa:240,
    feat:['Sunshade membantu menekan biaya AC','Kaca ganda A12 untuk insulasi suara dan panas','Garis frame vertikal dan horizontal yang bersih','Pengencang aluminium, tanpa pengelasan di lokasi'],
    range:[['Curtain wall','Back Mullion'],['Curtain wall','Back Transom'],['Curtain wall','Grid'],['Fixed','UCW Fix'],['Awning','UCW Top Hung'],['Louver','UCW Louver']],
    spec:[['Sistem','Unitized curtain wall'],['Tekanan angin','1.200 Pa (L/175); ultimate 1.800 Pa'],['Kedap air','240 Pa'],['Kedap udara','75 Pa: 5,4 m³/h·m²'],['Kaca','6 + A12 + 6 mm (24 mm)'],['Finishing',YKK_FINISH]],
    img:'img/ucw.jpg', gallery:['img/ucw.jpg','img/kcw.jpg'], section:'cw' },
  { id:'kcw', brand:'YKK AP', name:'KCW-75', tagline:'Knock-down curtain wall dengan instalasi pintar',
    cat:'Fasad & Curtain Wall', app:['Apartemen','Komersial'], seg:'Mewah',
    open:['Curtain wall'], perf:['Tahan angin','Kedap air','Kaca ganda'],
    desc:'Curtain wall sistem knock-down untuk apartemen dan gedung komersial, dengan pengencang mullion dan bracket transom yang memudahkan pemasangan.',
    p:{wind:'1.200 Pa (L/175); ultimate 1.800 Pa', water:'240 Pa', air:'75 Pa: 5,4 m³/h·m² (opsi 300 Pa)', sound:'Kaca ganda A12'}, windPa:1200, waterPa:240,
    feat:['Mullion fastener dan transom bracket untuk instalasi pintar','Sistem joint dengan backing material','Sunshade dan ventilasi udara untuk penghematan energi','Pengencang aluminium, tanpa pengelasan di lokasi'],
    range:[['Curtain wall','Back Mullion'],['Curtain wall','Back Transom'],['Curtain wall','Grid'],['Fixed','KCW Fix'],['Awning','KCW Top Hung'],['Louver','KCW Louver']],
    spec:[['Sistem','Knock-down curtain wall'],['Tekanan angin','1.200 Pa (L/175); ultimate 1.800 Pa'],['Kedap air','240 Pa'],['Kedap udara','75 Pa: 5,4 m³/h·m²'],['Kaca','6 + A12 + 6 mm (24 mm)'],['Finishing',YKK_FINISH]],
    img:'img/kcw.jpg', gallery:['img/kcw.jpg','img/ucw.jpg'], section:'cw' },
  { id:'granroof', brand:'YKK AP', name:'GRANROOF', tagline:'Kanopi carport aluminium dengan atap polikarbonat solid',
    cat:'Kanopi', app:['Rumah tapak','Komersial'], seg:'Menengah atas & mewah',
    open:['Kanopi'], perf:['Tahan angin'],
    desc:'Kanopi carport dengan struktur aluminium anodize yang tidak berkarat dan atap polikarbonat solid penahan UV.',
    p:{wind:'Tahan angin hingga 32,1 m/s', water:'–', air:'–', sound:'–'}, windPa:0, waterPa:0,
    feat:['Bentuk atap berfungsi sebagai sirip drainase','Sudut atap dapat disetel 3°–7° saat pemasangan','Pemasangan tanpa pengelasan','Serasi dengan jendela dan pintu MADELA / NEXSTA'],
    range:[['Kanopi','Wall Mounted, bentuk persegi'],['Kanopi','Wall Mounted, bentuk L'],['Kanopi','Free Standing, bentuk persegi']],
    spec:[['Struktur','Aluminium anodize'],['Atap','Polikarbonat solid'],['Warna struktur','Silver, Champagne, Brown, Black'],['Warna atap','Clear, Bronze, Gray'],['Ketahanan angin','Hingga 32,1 m/s']],
    img:'img/granroof.jpg', gallery:['img/granroof.jpg','img/fronterra.jpg'], section:'canopy' }
];
const CATS = [
  {k:'Jendela & Pintu', d:'Sliding, casement, awning, hingga folding', img:'img/cat-jendela.jpg'},
  {k:'Pintu Utama', d:'GIESTA, FRONTERRA, EXHIDO', img:'img/cat-pintu.jpg', pos:'62% center'},
  {k:'Interior', d:'Pintu gantung, partisi, pembagi ruang', img:'img/cat-interior.jpg'},
  {k:'Fasad & Curtain Wall', d:"E'Z, UCW-125, KCW-75", img:'img/cat-fasad.jpg'},
  {k:'Kanopi', d:'Carport GRANROOF', img:'img/cat-kanopi.jpg', pos:'60% center'}
];
const GROUPS = {
  cat: CATS.map(c=>c.k),
  open: ['Sliding','Casement','Awning','Fixed','Swing','Folding','Hanging','Louver','Curtain wall','Kanopi'],
  app: ['Rumah tapak','Apartemen','Komersial'],
  perf: ['Tahan angin','Kedap air','Redam suara','Kaca ganda','Keamanan']
};
const state = {brand:'Semua',cat:new Set(),open:new Set(),app:new Set(),perf:new Set(),q:'',sort:'brand'};
const esc = s => String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* Tile tanpa foto: tipografis, bukan gambar palsu */
function tile(p, cls){
  /* coba muat img/<id>.jpg otomatis; jika belum ada, tampil tile tipografis */
  const auto = '<img src="img/'+p.id+'.jpg" alt="'+esc(p.brand+' '+p.name)+'" class="absolute inset-0 w-full h-full object-cover" loading="lazy" onerror="this.remove()">';
  return '<div class="'+(cls||'h-52')+' flex items-center justify-center relative overflow-hidden" style="background:'+(p.brand==='TOSTEM'?'#e7ebe9':'#e9e8e4')+'"><div class="text-center px-4"><p class="text-[10px] tracking-[.3em] text-steel">'+esc(p.brand)+'</p><p class="display text-4xl mt-1">'+esc(p.name)+'</p><p class="text-[11px] text-steel mt-2">'+esc(p.cat)+'</p></div><span class="absolute bottom-2 right-3 text-[10px] text-steel">Foto menyusul</span>'+auto+'</div>';
}

/* Potongan profil skematis */
function section(kind){
  const lbl = 'stroke="#5E6872" stroke-width="1" font-size="11" fill="#2A3037" font-family="Manrope"';
  if(kind==='door') return '<svg viewBox="0 0 420 220" class="w-full" role="img" aria-label="Potongan skematis kusen pintu ayun"><rect width="420" height="220" fill="#fafbfa"/><g fill="#d5d9db" stroke="#2A3037" stroke-width="1.5"><path d="M40 60 h70 v100 h-70z"/><path d="M110 70 h20 v80 h-20z"/></g><rect x="130" y="80" width="230" height="60" fill="#a88f74" stroke="#2A3037" stroke-width="1.5"/><rect x="60" y="80" width="10" height="60" fill="#2A3037"/><g '+lbl+'><line x1="75" y1="50" x2="75" y2="60"/><text x="40" y="44">Kusen (frame)</text><line x1="120" y1="160" x2="120" y2="182"/><text x="100" y="196">Gasket kedap</text><line x1="250" y1="140" x2="250" y2="170"/><text x="210" y="184">Daun pintu / panel</text><line x1="65" y1="140" x2="65" y2="170"/><text x="26" y="184">Kunci</text></g></svg>';
  if(kind==='cw') return '<svg viewBox="0 0 420 220" class="w-full" role="img" aria-label="Potongan skematis mullion curtain wall"><rect width="420" height="220" fill="#fafbfa"/><g fill="#d5d9db" stroke="#2A3037" stroke-width="1.5"><path d="M180 30 h60 v120 h-60z"/><path d="M170 150 h80 v18 h-80z"/></g><rect x="40" y="150" width="130" height="12" fill="#cfe0df" stroke="#5E6872"/><rect x="40" y="168" width="130" height="12" fill="#cfe0df" stroke="#5E6872"/><rect x="250" y="150" width="130" height="12" fill="#cfe0df" stroke="#5E6872"/><rect x="250" y="168" width="130" height="12" fill="#cfe0df" stroke="#5E6872"/><g fill="#2A3037"><rect x="166" y="154" width="6" height="24"/><rect x="248" y="154" width="6" height="24"/></g><g '+lbl+'><line x1="210" y1="30" x2="210" y2="16"/><text x="160" y="12">Mullion (sisi dalam)</text><line x1="90" y1="150" x2="90" y2="130"/><text x="40" y="124">Kaca ganda (IGU)</text><line x1="210" y1="168" x2="210" y2="196"/><text x="160" y="208">Pressure plate &amp; cap</text><line x1="169" y1="178" x2="130" y2="200"/><text x="40" y="208">Gasket</text></g></svg>';
  if(kind==='canopy') return '<svg viewBox="0 0 420 220" class="w-full" role="img" aria-label="Skema kanopi carport"><rect width="420" height="220" fill="#fafbfa"/><path d="M40 60 L380 80" stroke="#2A3037" stroke-width="6"/><path d="M44 54 L380 74" stroke="#cfe0df" stroke-width="5"/><rect x="340" y="80" width="10" height="120" fill="#5E6872"/><rect x="30" y="40" width="12" height="160" fill="#c9ccca"/><path d="M60 196 h180" stroke="#5E6872" stroke-dasharray="4 4"/><g '+lbl+'><text x="150" y="44">Atap polikarbonat solid</text><text x="250" y="110">Tiang aluminium</text><text x="46" y="130">Dinding</text><path d="M300 66 a30 30 0 0 1 8 14" fill="none"/><text x="312" y="62">3°–7°</text></g></svg>';
  return '<svg viewBox="0 0 420 220" class="w-full" role="img" aria-label="Potongan skematis kusen jendela geser dua jalur"><rect width="420" height="220" fill="#fafbfa"/><g fill="#d5d9db" stroke="#2A3037" stroke-width="1.5"><path d="M30 150 h360 v24 h-360z"/><path d="M60 80 h40 v70 h-40z"/><path d="M160 70 h40 v80 h-40z"/></g><rect x="74" y="20" width="12" height="60" fill="#cfe0df" stroke="#5E6872"/><rect x="174" y="20" width="12" height="50" fill="#cfe0df" stroke="#5E6872"/><g fill="#2A3037"><rect x="70" y="146" width="20" height="4"/><rect x="170" y="146" width="20" height="4"/></g><path d="M330 150 v-16 h18 v16" fill="none" stroke="#8A6420" stroke-width="2"/><g '+lbl+'><line x1="80" y1="20" x2="80" y2="8"/><text x="40" y="8">Kaca jalur dalam</text><line x1="180" y1="20" x2="210" y2="8"/><text x="200" y="8">Kaca jalur luar</text><line x1="100" y1="110" x2="240" y2="110"/><text x="244" y="114">Daun (sash)</text><line x1="80" y1="150" x2="80" y2="196"/><text x="40" y="208">Rel &amp; roller</text><line x1="339" y1="134" x2="339" y2="120"/><text x="290" y="114">Saluran drainase</text><line x1="210" y1="174" x2="250" y2="196"/><text x="230" y="208">Kusen bawah (sill)</text></g></svg>';
}

/* ---------- Katalog ---------- */
document.getElementById('brandTabs').innerHTML = ['Semua','TOSTEM','YKK AP'].map(b=>'<button type="button" class="chip" aria-pressed="'+(b==='Semua')+'" data-b="'+b+'">'+b+'</button>').join('');
document.querySelectorAll('#brandTabs button').forEach(b=>b.addEventListener('click',()=>setBrand(b.dataset.b)));
function setBrand(b){ state.brand=b; document.querySelectorAll('#brandTabs button').forEach(x=>x.setAttribute('aria-pressed', x.dataset.b===b)); render(); }
document.querySelectorAll('[data-brand-link]').forEach(a=>a.addEventListener('click',()=>setBrand(a.dataset.brandLink)));

document.querySelectorAll('[data-group]').forEach(box=>{
  const g = box.dataset.group;
  GROUPS[g].forEach(v=>{
    const b = document.createElement('button');
    b.type='button'; b.className='chip'; b.textContent=v; b.setAttribute('aria-pressed','false'); b.dataset.v=v;
    b.addEventListener('click',()=>{ state[g].has(v)?state[g].delete(v):state[g].add(v); b.setAttribute('aria-pressed',state[g].has(v)); render(); });
    box.appendChild(b);
  });
});
function setCat(k){
  state.cat.clear(); state.cat.add(k);
  document.querySelectorAll('[data-group="cat"] .chip').forEach(c=>c.setAttribute('aria-pressed', c.dataset.v===k)); render();
}
/* Ikon garis untuk tiap kategori (viewBox 64x64, stroke mengikuti warna teks) */
const CAT_ICONS = {
  'Jendela & Pintu': '<rect x="8" y="10" width="48" height="40" rx="1.5"/> <rect x="12" y="14" width="22" height="32" class="g"/> <rect x="30" y="14" width="22" height="32" class="g"/> <path d="M12 14h22v32H12zM30 14h22v32H30z"/> <path d="M16 22l6-6M16 30l12-12M36 22l6-6M36 30l12-12" class="r"/> <path d="M28.5 28v5M35.5 28v5" class="h"/> <path d="M5 53h54" /> <path d="M8 50h48" class="t"/>',
  'Pintu Utama': '<path d="M10 54V8h44v46"/> <rect x="15" y="12" width="7" height="38" class="g"/> <rect x="26" y="12" width="24" height="38" class="d"/> <path d="M26 12h24v38H26z"/> <path d="M30 12v38" class="t"/> <path d="M45 22v18" class="h"/> <path d="M16 18l5-5M16 26l5-5" class="r"/> <path d="M6 54h52M10 58h44"/>',
  'Interior': '<path d="M6 10h52"/> <path d="M6 13h52" class="t"/> <circle cx="15" cy="13" r="1.4" class="f"/><circle cx="25" cy="13" r="1.4" class="f"/> <circle cx="33" cy="13" r="1.4" class="f"/><circle cx="43" cy="13" r="1.4" class="f"/> <rect x="11" y="15" width="18" height="38" class="g"/> <rect x="29" y="15" width="18" height="38" class="g"/> <path d="M11 15h18v38H11zM29 15h18v38H29z"/> <path d="M11 34h18M29 34h18" class="t"/> <path d="M26 30v8M32 30v8" class="h"/> <path d="M4 56h56"/>',
  'Fasad & Curtain Wall': '<path d="M14 58V14l20-6v50"/> <path d="M34 8l16 6v44"/> <path d="M14 14l20-6 16 6" /> <path d="M34 8v50" /> <path d="M17 18l14-4v40H17z" class="g"/> <path d="M37 14l10 4v36H37z" class="g" /> <path d="M17 26l14-3M17 34l14-2M17 42l14-1M17 50h14M24 16v38" class="t"/> <path d="M37 22l10 3M37 30l10 2M37 38l10 1M37 46h10M42 16v38" class="t"/> <path d="M6 58h52"/>',
  'Kanopi': '<path d="M8 22h48l-2 4H10z" class="d"/> <path d="M8 22h48l-2 4H10z"/> <path d="M12 26v30M52 26v30"/> <path d="M14 24h4M22 24h4M30 24h4M38 24h4M46 24h4" class="t"/> <path d="M19 46l3-7h20l3 7" /> <rect x="17" y="46" width="30" height="6" rx="2" /> <path d="M24 41h16l2 5H22z" class="g"/> <circle cx="23" cy="52.5" r="2.4" class="f"/><circle cx="41" cy="52.5" r="2.4" class="f"/> <path d="M4 56h56"/>'
};
if(document.getElementById('catTiles')) document.getElementById('catTiles').innerHTML = CATS.map(c=>'<a href="#produk" class="card block group cat-tile-card" data-cat="'+esc(c.k)+'"><div class="cat-photo"><img src="'+c.img+'" alt="'+esc(c.k)+'" loading="lazy"'+(c.pos?' style="object-position:'+c.pos+'"':'')+'></div><div class="p-4"><p class="font-semibold">'+esc(c.k)+'</p><p class="text-xs text-steel mt-1">'+esc(c.d)+'</p></div></a>').join('');
document.querySelectorAll('[data-cat]').forEach(a=>a.addEventListener('click',()=>setCat(a.dataset.cat)));

document.getElementById('q').addEventListener('input',e=>{state.q=e.target.value.trim().toLowerCase();render();});
document.getElementById('sortSel').addEventListener('change',e=>{state.sort=e.target.value;render();});
document.getElementById('resetFilter').addEventListener('click',()=>{
  ['cat','open','app','perf'].forEach(g=>state[g].clear()); state.q=''; document.getElementById('q').value=''; setBrand('Semua');
  document.querySelectorAll('[data-group] .chip').forEach(c=>c.setAttribute('aria-pressed','false')); render();
});
function match(p){
  if(state.brand!=='Semua' && p.brand!==state.brand) return false;
  if(state.q && !(p.name+' '+p.tagline+' '+p.desc+' '+p.cat+' '+p.brand).toLowerCase().includes(state.q)) return false;
  if(state.cat.size && !state.cat.has(p.cat)) return false;
  for(const g of ['open','app','perf']) if(state[g].size && ![...state[g]].every(v=>p[g].includes(v))) return false;
  return true;
}
function render(){
  let list = PRODUCTS.filter(match);
  if(state.sort==='wind') list = [...list].sort((a,b)=>b.windPa-a.windPa);
  if(state.sort==='water') list = [...list].sort((a,b)=>b.waterPa-a.waterPa);
  document.getElementById('grid').innerHTML = list.map(p=>'<a href="#produk-'+p.id+'" class="card flex flex-col">'+(p.img?'<div class="h-52 overflow-hidden bg-[#eef0ee]"><img src="'+p.img+'" alt="'+esc(p.brand+' '+p.name)+'" class="w-full h-full object-cover" loading="lazy"></div>':tile(p))+'<div class="p-5 flex flex-col flex-1"><div class="flex items-center justify-between gap-2"><span class="text-[10px] font-bold tracking-[.2em] '+(p.brand==='TOSTEM'?'text-ink':'text-glass')+'">'+esc(p.brand)+'</span><span class="text-[10px] text-steel uppercase tracking-wider">'+esc(p.seg)+'</span></div><h3 class="display text-2xl mt-1">'+esc(p.name)+'</h3><p class="text-sm text-steel mt-1 card-tag">'+esc(p.tagline)+'</p><div class="flex flex-wrap gap-1.5 mt-4">'+p.app.map(a=>'<span class="text-[11px] px-2 py-0.5 bg-[#eef0ee]">'+esc(a)+'</span>').join('')+'</div><span class="mt-auto pt-5 text-sm font-semibold text-glass">Lihat detail →</span></div></a>').join('');
  document.getElementById('resultCount').textContent = list.length+' dari '+PRODUCTS.length+' seri ditampilkan';
  document.getElementById('empty').classList.toggle('hidden', list.length>0);
}

/* ---------- Mega menu ---------- */
['TOSTEM','YKK AP'].forEach(b=>{
  document.querySelector('[data-mega="'+b+'"]').innerHTML = PRODUCTS.filter(p=>p.brand===b).map(p=>'<li><a href="#produk-'+p.id+'" class="block py-1.5 hover:text-glass"><span class="font-semibold">'+esc(p.name)+'</span><span class="block text-xs text-steel">'+esc(p.cat)+'</span></a></li>').join('');
});
const mega = document.getElementById('mega'), megaBtn = document.getElementById('megaBtn');
function megaToggle(open){ mega.classList.toggle('hidden', !open); megaBtn.setAttribute('aria-expanded', open); }
megaBtn.addEventListener('click',()=>megaToggle(mega.classList.contains('hidden')));
mega.addEventListener('click',e=>{ if(e.target.closest('a')) megaToggle(false); });
document.addEventListener('keydown',e=>{ if(e.key==='Escape') megaToggle(false); });
document.addEventListener('click',e=>{ if(!e.target.closest('#mega') && !e.target.closest('#megaBtn')) megaToggle(false); });

/* ---------- Halaman detail ---------- */
const PERF_ICONS = {
  wind:'<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h8"/>',
  water:'<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
  air:'<rect x="4" y="4" width="16" height="16"/><path d="M8 9h8M8 12h5M8 15h8"/>',
  sound:'<path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>'
};
const PERF_LABEL = {wind:'Tahan tekanan angin', water:'Kedap air', air:'Kedap udara', sound:'Insulasi suara'};
function showDetail(id){
  const p = PRODUCTS.find(x=>x.id===id); if(!p) return false;
  document.getElementById('dBrandCrumb').textContent = p.brand;
  document.getElementById('dNameCrumb').textContent = p.name;
  document.getElementById('dBrand').textContent = p.brand+' · '+p.cat;
  document.getElementById('dName').textContent = p.name;
  document.getElementById('dTagline').textContent = p.tagline;
  document.getElementById('dTags').innerHTML = p.app.map(a=>'<span class="chip !cursor-default">'+esc(a)+'</span>').join('')+'<span class="chip !cursor-default !bg-ink !text-white !border-ink">'+esc(p.seg)+'</span>';
  document.getElementById('dDesc').textContent = p.desc;
  document.getElementById('dWarranty').textContent = p.warranty || 'Garansi dan lead time mengikuti ketentuan YKK AP; tim kami akan mengonfirmasi untuk proyek Anda.';
  const media = document.getElementById('dMedia');
  if(p.gallery){
    media.innerHTML = '<img id="dMain" src="'+p.gallery[0]+'" alt="'+esc(p.brand+' '+p.name)+'" class="w-full aspect-[4/3] object-cover"><div class="flex gap-2 mt-3">'+p.gallery.map((g,i)=>'<button type="button" class="w-20 h-16 overflow-hidden border border-[#cfd3d1]" data-g="'+g+'" aria-label="Tampilkan foto '+(i+1)+'"><img src="'+g+'" alt="" class="w-full h-full object-cover"></button>').join('')+'</div>';
    media.querySelectorAll('[data-g]').forEach(b=>b.addEventListener('click',()=>{document.getElementById('dMain').src=b.dataset.g;}));
  } else media.innerHTML = tile(p,'aspect-[4/3]');
  const perfKeys = ['wind','water','air','sound'].filter(k=>p.p[k] && p.p[k]!=='–');
  const perfEl = document.getElementById('dPerf');
  perfEl.style.gridTemplateColumns = perfKeys.length ? 'repeat(auto-fit,minmax(220px,1fr))' : '';
  if(!perfKeys.length){ perfEl.innerHTML = '<div class="bg-paper p-6 sm:col-span-2 lg:col-span-4"><p class="text-[15px] text-graphite">Data uji performa untuk seri ini belum dipublikasikan secara umum. Tim teknis kami dapat mengirimkan lembar spesifikasi sesuai ukuran dan konfigurasi kaca proyek Anda.</p><a class="btn btn-dark mt-5 inline-flex" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent('Halo AGS, saya ingin meminta data uji performa '+p.brand+' '+p.name+'.')+'">Minta data uji via WhatsApp</a></div>'; }
  else document.getElementById('dPerf').innerHTML = perfKeys.map(k=>'<div class="bg-paper p-6"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8A6420" stroke-width="1.4" aria-hidden="true">'+PERF_ICONS[k]+'</svg><p class="text-sm font-semibold mt-4">'+PERF_LABEL[k]+'</p><p class="text-[15px] mt-2 num '+(p.p[k]==='–'?'text-steel':'text-ink')+'">'+esc(p.p[k]==='–'?'Tidak dipublikasikan':p.p[k])+'</p></div>').join('');
  document.getElementById('dFeat').innerHTML = p.feat.map((f,i)=>'<li class="flex gap-4"><span class="num text-xs text-steel pt-1 w-6 shrink-0">'+String(i+1).padStart(2,'0')+'</span><span class="text-[15px] text-graphite">'+esc(f)+'</span></li>').join('');
  const types = ['Semua',...new Set(p.range.map(r=>r[0]))];
  let rCur='Semua';
  const drawRange = ()=>{
    document.getElementById('dRangeFilter').innerHTML = types.length>2 ? types.map(t=>'<button type="button" class="chip" aria-pressed="'+(t===rCur)+'" data-t="'+esc(t)+'">'+esc(t)+'</button>').join('') : '';
    document.querySelectorAll('#dRangeFilter button').forEach(b=>b.addEventListener('click',()=>{rCur=b.dataset.t;drawRange();}));
    document.getElementById('dRange').innerHTML = p.range.filter(r=>rCur==='Semua'||r[0]===rCur).map(r=>'<li class="bg-white p-4 flex justify-between gap-3"><span class="text-sm">'+esc(r[1])+'</span><span class="text-[10px] uppercase tracking-wider text-steel whitespace-nowrap">'+esc(r[0])+'</span></li>').join('');
  };
  drawRange();
  document.getElementById('dSpec').innerHTML = p.spec.map(s=>'<tr><th scope="row">'+esc(s[0])+'</th><td class="num">'+esc(s[1])+'</td></tr>').join('');
  document.getElementById('dSource').textContent = 'Sumber: publikasi resmi '+(p.brand==='TOSTEM'?'TOSTEM Indonesia':'YKK AP Indonesia')+'. Nilai akhir bergantung pada ukuran, konfigurasi, dan kaca; tim teknis AGS akan mengirim data resmi untuk proyek Anda.';
  document.getElementById('dSection').innerHTML = section(p.section);
  const docs = ['Katalog produk (PDF)','Tabel performa & hasil uji','Detail potongan profil (DWG/PDF)','Panduan perawatan'];
  document.getElementById('dDocs').innerHTML = '<li class="py-3"><a href="#katalog" class="more">Lihat semua katalog PDF</a></li>' + docs.map(d=>'<li class="py-3 flex justify-between gap-4 items-center"><span>'+d+'</span><a class="text-glass font-semibold whitespace-nowrap" target="_blank" rel="noopener" href="'+waLink('Halo AGS, saya minta dokumen "'+d+'" untuk '+p.brand+' '+p.name+'.')+'">Minta dokumen</a></li>').join('');
  document.getElementById('dWa').href = waLink('Halo AGS, saya tertarik dengan '+p.brand+' '+p.name+'. Mohon info lebih lanjut.');
  document.getElementById('dProject').onclick = ()=>{ setTimeout(()=>{ const n=document.getElementById('p-note'); if(n) n.value='Tertarik '+p.brand+' '+p.name+'. '; },50); };
  const inq = [['Spesifikasi detail','Saya butuh spesifikasi detail'],['Harga & penawaran','Saya minta penawaran harga'],['Jadwal & lead time','Saya ingin konfirmasi jadwal dan lead time'],['Kunjungan showroom','Saya ingin melihat langsung di showroom']];
  document.getElementById('dInquiry').innerHTML = inq.map(q=>'<a target="_blank" rel="noopener" class="border border-[#3a434b] p-4 hover:bg-[#8A6420] transition flex justify-between items-center gap-3" href="'+waLink('Halo AGS, terkait '+p.brand+' '+p.name+': '+q[1]+'.')+'"><span class="font-semibold text-sm">'+q[0]+'</span><span aria-hidden="true">→</span></a>').join('');
  document.getElementById('dOthers').innerHTML = PRODUCTS.filter(x=>x.id!==p.id && (x.brand===p.brand || x.cat===p.cat)).slice(0,6).map(x=>'<a href="#produk-'+x.id+'" class="card p-4 block"><p class="text-[10px] tracking-[.2em] text-steel">'+esc(x.brand)+'</p><p class="font-semibold mt-1">'+esc(x.name)+'</p><p class="text-xs text-steel mt-1">'+esc(x.cat)+'</p></a>').join('');
  document.title = p.brand+' '+p.name+' · Alumindo Glass Solution';
  return true;
}

/* ---------- Router (#produk-<id> = halaman detail) ---------- */
const homeEl = document.getElementById('home'), detailEl = document.getElementById('detail');
function route(){
  const h = location.hash.slice(1);
  const catEl = document.getElementById('catalog');
  if(h.startsWith('produk-') && showDetail(h.slice(7))){
    homeEl.hidden = true; catEl.hidden = true; detailEl.hidden = false; window.scrollTo(0,0); updateHeader(); return;
  }
  if(h==='katalog' || h.startsWith('katalog-')){
    homeEl.hidden = true; detailEl.hidden = true; catEl.hidden = false; document.title = 'Katalog · PT Alumindo Glass Solution';
    updateHeader();
    const el = h==='katalog' ? null : document.getElementById(h);
    if(el) requestAnimationFrame(()=>el.scrollIntoView()); else window.scrollTo(0,0);
    return;
  }
  detailEl.hidden = true; catEl.hidden = true; homeEl.hidden = false; document.title = HOME_TITLE; updateHeader();
  if(h){ const el = document.getElementById(h); if(el) requestAnimationFrame(()=>el.scrollIntoView()); }
}
window.addEventListener('hashchange', route);

/* ---------- Hero carousel (TOSTEM) ---------- */
(function(){
  const slides = [...document.querySelectorAll('.slide')], dots = document.getElementById('dots'), num = document.getElementById('slideNum');
  let i=0, timer=null, paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  dots.innerHTML = slides.map((_,k)=>'<button type="button" role="tab" class="h-[2px] w-10" aria-label="Slide '+(k+1)+'" data-k="'+k+'"></button>').join('');
  const go = k=>{ i=(k+slides.length)%slides.length;
    slides.forEach((s,n)=>{ s.classList.toggle('hidden', n!==i); if(n===i){ s.classList.remove('fade'); void s.offsetWidth; s.classList.add('fade'); } });
    dots.querySelectorAll('button').forEach((d,n)=>{d.style.background = n===i?'#fff':'rgba(255,255,255,.35)'; d.setAttribute('aria-selected', n===i);});
    num.textContent = String(i+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0'); };
  dots.querySelectorAll('button').forEach(d=>d.addEventListener('click',()=>{go(+d.dataset.k);start();}));
  document.getElementById('slidePrev').addEventListener('click',()=>{go(i-1);start();});
  document.getElementById('slideNext').addEventListener('click',()=>{go(i+1);start();});
  const pb = document.getElementById('slidePause');
  const start = ()=>{ clearInterval(timer); if(!paused) timer=setInterval(()=>go(i+1),6500); pb.textContent = paused?'Putar':'Jeda'; };
  pb.addEventListener('click',()=>{paused=!paused;start();});
  go(0); start();
})();

/* ---------- Header transparan -> solid ---------- */
const hdr = document.getElementById('siteHeader');
function updateHeader(){ const solid = window.scrollY>60 || !document.getElementById('detail').hidden || !document.getElementById('catalog').hidden || !document.getElementById('mega').classList.contains('hidden') || !document.getElementById('mobileNav').classList.contains('hidden'); hdr.classList.toggle('solid', solid); }
window.addEventListener('scroll', updateHeader, {passive:true});
document.getElementById('megaBtn').addEventListener('click',()=>setTimeout(updateHeader,0));
document.getElementById('menuBtn').addEventListener('click',()=>setTimeout(updateHeader,0));
document.addEventListener('click',()=>setTimeout(updateHeader,0));

/* ---------- Kartu aplikasi bangunan (YKK AP) + mega menu + footer ---------- */
const APPS = [
  {k:'Rumah tapak', d:'Jendela, pintu utama, kanopi', img:'img/grants-dining.jpg'},
  {k:'Apartemen', d:'Seri gedung tinggi & dinding tirai', img:'img/view-bedroom.jpg'},
  {k:'Komersial', d:'Storefront, partisi, fasad', img:'img/view-office.jpg'}
];
function setApp(k){ state.app.clear(); state.app.add(k); document.querySelectorAll('[data-group="app"] .chip').forEach(c=>c.setAttribute('aria-pressed', c.dataset.v===k)); render(); }
document.getElementById('appCards').innerHTML = APPS.map(a=>'<a href="#produk" class="group block bg-glasslight" data-app="'+a.k+'"><div class="h-48 overflow-hidden"><img src="'+a.img+'" alt="" class="w-full h-full object-cover group-hover:scale-[1.03] transition duration-700" loading="lazy"></div><div class="p-5 flex items-end justify-between gap-3"><span><span class="block text-lg font-bold">'+a.k+'</span><span class="block text-sm text-steel mt-1">'+a.d+'</span></span><span class="more">Lihat</span></div></a>').join('');
document.getElementById('megaApp').innerHTML = '<p class="text-xs font-bold tracking-[.14em] uppercase text-steel mb-1">Cari berdasarkan tipe bangunan</p>'+APPS.map(a=>'<a href="#produk" data-app="'+a.k+'" class="block bg-glasslight px-4 py-3 text-sm font-bold hover:bg-[#EADFC6]">'+a.k+'</a>').join('')+'<a href="#produk" class="block px-4 py-3 text-sm font-bold border border-[#E2E4E5] hover:bg-[#F7F7F7]">Semua produk →</a><a href="#katalog" class="block px-4 py-3 text-sm font-bold border border-[#E2E4E5] hover:bg-[#F7F7F7]">Katalog PDF →</a>';
document.querySelectorAll('[data-app]').forEach(a=>a.addEventListener('click',()=>{ setBrand('Semua'); setApp(a.dataset.app); megaToggle(false); }));
document.getElementById('footTostem').innerHTML = PRODUCTS.filter(p=>p.brand==='TOSTEM').map(p=>'<li><a href="#produk-'+p.id+'" class="hover:text-white">TOSTEM '+esc(p.name)+'</a></li>').join('');
document.getElementById('footYkk').innerHTML = PRODUCTS.filter(p=>p.brand==='YKK AP').map(p=>'<li><a href="#produk-'+p.id+'" class="hover:text-white">YKK AP '+esc(p.name)+'</a></li>').join('');

/* ---------- Floating enquiry (TOSTEM) ---------- */
const enq = document.getElementById('enq'), enqOpen = document.getElementById('enqOpen');
function enqToggle(o){ enq.classList.toggle('open', o); enq.setAttribute('aria-hidden', !o); enqOpen.setAttribute('aria-expanded', o); if(o) document.getElementById('e-name').focus(); }
enqOpen.addEventListener('click',()=>enqToggle(true));
document.getElementById('enqOpenM').addEventListener('click',()=>enqToggle(true));
document.getElementById('enqClose').addEventListener('click',()=>enqToggle(false));
document.addEventListener('keydown',e=>{ if(e.key==='Escape') enqToggle(false); });
['e-role','e-need','e-svc'].forEach(id=>{ const box=document.getElementById(id); box.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>{ box.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed', x===c)); })); });
const pickedChip = id => (document.querySelector('#'+id+' .chip[aria-pressed="true"]')||{}).textContent||'-';

/* ---------- Color simulator ---------- */
const COLORS = [
  {n:'Grafit', c:'#2A3037'}, {n:'Hitam', c:'#141516'}, {n:'Dusk Gray', c:'#6E6B70'},
  {n:'Silver', c:'#B7BBBE'}, {n:'Putih', c:'#ECEDEA'}, {n:'Bronze', c:'#5B4636'}
];
const GLASSES = [{n:'Bening',t:'#8A6420',o:.06},{n:'Tinted abu',t:'#2A3037',o:.28},{n:'Low-E kehijauan',t:'#2f7a6c',o:.18},{n:'Reflektif',t:'#7f97a3',o:.38}];
let cur = 0, curG = 0;
function paint(){
  const col = COLORS[cur], g = GLASSES[curG];
  document.querySelectorAll('#simFrame rect, #frameGroup rect').forEach(r=>r.setAttribute('fill', col.c));
  const tint = document.getElementById('simTint'); tint.setAttribute('fill', g.t); tint.setAttribute('opacity', g.o);
  document.getElementById('simLabel').textContent = 'Frame '+col.n+' · Kaca '+g.n;
  document.querySelectorAll('#swatches button').forEach((b,i)=>b.setAttribute('aria-checked', i===cur));
  document.querySelectorAll('#glassSw button').forEach((b,i)=>b.setAttribute('aria-pressed', i===curG));
}
document.getElementById('swatches').innerHTML = COLORS.map((c,i)=>'<button type="button" role="radio" aria-checked="false" class="group flex flex-col items-center gap-1.5" data-i="'+i+'"><span class="w-11 h-11 rounded-full border border-[#c9ceCC] group-aria-checked:ring-2 group-aria-checked:ring-offset-2 group-aria-checked:ring-ink" style="background:'+c.c+'"></span><span class="text-[11px] text-graphite">'+c.n+'</span></button>').join('');
document.getElementById('glassSw').innerHTML = GLASSES.map((g,i)=>'<button type="button" class="chip" aria-pressed="false" data-g="'+i+'">'+g.n+'</button>').join('');
document.querySelectorAll('#swatches button').forEach(b=>b.addEventListener('click',()=>{cur=+b.dataset.i;paint();}));
document.querySelectorAll('#glassSw button').forEach(b=>b.addEventListener('click',()=>{curG=+b.dataset.g;paint();}));

/* ---------- Portfolio (placeholder slots) ---------- */
const PF = [
  {t:'Ruang keluarga', h:'Teras kolam dengan pintu geser lebar', s:'VIEW', src:'img/galeri-teras-kolam.jpg'},
  {t:'Ruang keluarga', h:'Bentang kaca menghadap laut', s:'GRANTS', src:'img/grants-view.jpg'},
  {t:'Kamar & kerja', h:'Kamar tidur berdinding kaca ke kolam', s:'VIEW', src:'img/galeri-kamar-kolam.jpg'},
  {t:'Pintu utama', h:'Area masuk hunian', s:'GIESTA · Referensi proyek TOSTEM, Phuket', src:'img/giesta-reference.jpg'},
  {t:'Kamar & kerja', h:'Jendela kamar tidur', s:'VIEW', src:'img/view-bedroom.jpg'},
  {t:'Dapur & makan', h:'Jendela grid di dapur', s:'VIEW', src:'img/view-kitchen-grid.jpg'},
  {t:'Kamar & kerja', h:'Jendela ruang kerja menghadap taman kecil', s:'VIEW', src:'img/view-study.jpg'},
  {t:'Dapur & makan', h:'Jendela geser di atas sink', s:'VIEW', src:'img/view-kitchen.jpg'},
  {t:'Interior', h:'Jendela tangga & void', s:'VIEW', src:'img/view-stair.jpg'},
  {t:'Interior', h:'Partisi kaca ruang rapat', s:'Sistem geser TOSTEM', src:'img/view-office.jpg'},
  {t:'Interior', h:'Partisi dan bukaan sudut', s:'IN16 Interior', src:'img/in16.jpg', pos:'center 80%'},
  {t:'Pintu utama', h:'Pintu masuk out-swing', s:'GIESTA', src:'img/giesta-door.jpg'}
];
let pfCur = 'Semua';
function renderPf(){
  const cats = ['Semua','Ruang keluarga','Dapur & makan','Kamar & kerja','Pintu utama','Interior'];
  document.getElementById('pfFilter').innerHTML = cats.map(c=>'<button class="chip" aria-pressed="'+(c===pfCur)+'" data-c="'+c+'">'+c+'</button>').join('');
  document.querySelectorAll('#pfFilter button').forEach(b=>b.addEventListener('click',()=>{pfCur=b.dataset.c;renderPf();}));
  document.getElementById('pfGrid').innerHTML = PF.filter(p=>pfCur==='Semua'||p.t===pfCur).map(p=>'<figure class="card pf-item"><div class="pf-img"><img src="'+p.src+'" alt="'+p.h+', seri '+p.s+'" loading="lazy"'+(p.pos?' style="object-position:'+p.pos+'"':'')+'></div><figcaption class="p-4 flex justify-between gap-3 items-baseline"><span class="font-semibold text-sm">'+p.h+'</span><span class="text-xs text-steel text-right">'+p.s+'</span></figcaption></figure>').join('');
}

/* ---------- Articles (ditulis ulang dari topik edukasi benchmark) ---------- */
const ARTICLES = [
  {tag:'Performa', title:'Membaca angka kedap air dan tahan angin', lead:'Apa arti 150 Pa, 800 Pa, atau 1.200 Pa pada spesifikasi jendela, dan kapan angka itu penting.',
   body:['Pada lembar spesifikasi jendela dan pintu, performa biasanya dinyatakan dalam Pascal (Pa), satuan tekanan. Semakin tinggi angkanya, semakin besar tekanan yang mampu ditahan sistem sebelum terjadi kebocoran atau kerusakan.','Kedap air (water tightness) menunjukkan tekanan angin yang bisa diterima saat hujan sebelum air merembes ke dalam. Sebagai contoh, seri WE 70 dari TOSTEM tercatat pada kelas JIS W-2 dengan kekedapan air 150 Pa, dan pintu utama GIESTA (out-swing) juga tercatat pada kelas W-2 (150 Pa).','Ketahanan tekanan angin (wind pressure resistance) menunjukkan beban angin yang bisa ditahan tanpa kerusakan, misalnya 800 Pa (kelas JIS S-1) untuk WE 70 dan 1.200 Pa (kelas S-2) untuk GIESTA. Angka ini makin relevan untuk bangunan tinggi, lokasi terbuka, atau area pesisir.','Saran kami: tentukan kebutuhan performa berdasarkan ketinggian lantai dan paparan lokasi, lalu minta data uji resmi untuk seri dan ukuran yang akan dipasang, bukan hanya angka katalog umum.']},
  {tag:'Standar', title:'SNI dan JIS: dua standar yang sering muncul', lead:'Mengapa uji kebocoran udara, kebocoran air, dan beban angin menjadi dasar memilih jendela aluminium.',
   body:['Di Indonesia, jendela aluminium paduan memiliki acuan SNI 03-0573-1989 tentang syarat umum jendela aluminium. Pengujiannya mencakup kebocoran udara, kebocoran air, dan ketahanan beban.','Produk dari Jepang umumnya diuji dengan standar JIS (Japanese Industrial Standards), yang mengklasifikasikan kinerja ke dalam kelas, misalnya kelas W untuk kedap air.','Yang terpenting bagi pemilik proyek adalah konsistensi: pastikan dokumen uji yang Anda terima sesuai seri, ukuran, dan konfigurasi kaca yang benar-benar dipasang. Tim teknis kami dapat membantu membaca dokumen tersebut.']},
  {tag:'Iklim tropis', title:'Ventilasi alami tanpa membuka jendela lebar', lead:'Cara menjaga sirkulasi udara tetap mengalir tanpa menambah kisi-kisi di fasad.',
   body:['Di iklim tropis, rumah butuh sirkulasi udara yang baik, namun membuka jendela lebar tidak selalu praktis karena hujan, debu, serangga, atau privasi.','Solusi yang umum adalah kasa serangga atau kisi-kisi ventilasi di atas dan bawah bukaan. Cara ini efektif, tetapi sering memengaruhi tampilan fasad.','TOSTEM menawarkan AirFlow System, ventilasi yang terintegrasi pada pintu dan jendela sehingga udara tetap bisa bersirkulasi dengan tampilan yang bersih. Pendekatan ini juga mendukung desain bangunan yang lebih hemat energi.']},
  {tag:'Kaca', title:'Tempered, laminated, atau IGU?', lead:'Memilih kaca berdasarkan keamanan, kebisingan, dan panas, bukan hanya ketebalan.',
   body:['Kaca tempered diperkuat melalui proses pemanasan sehingga lebih tahan benturan, dan saat pecah berubah menjadi butiran kecil. Cocok untuk pintu dan bukaan lebar yang sering dilalui.','Kaca laminated terdiri dari dua lembar kaca dengan lapisan antara. Saat retak, pecahan tetap menempel pada lapisan sehingga lebih aman untuk area tinggi, dan juga membantu meredam suara.','IGU (insulated glass unit) memakai dua kaca dengan rongga udara kering di antaranya untuk membantu insulasi panas dan kebisingan, misalnya pada kamar yang menghadap jalan ramai atau ruang ber-AC dengan bukaan besar.','Kombinasi juga mungkin, misalnya IGU dengan salah satu lapisan laminated. Konsultasikan prioritas Anda agar biaya kaca sejalan dengan manfaatnya.']},
  {tag:'Material', title:'Mengapa aluminium untuk kusen pintu dan jendela', lead:'Presisi pabrikasi, kekuatan untuk kaca besar, dan finishing yang tahan lama.',
   body:['Jendela aluminium adalah produk pabrikasi, sehingga setiap unit memiliki ukuran yang presisi dan konsisten. Hal ini mengurangi risiko celah dan kebocoran akibat pengerjaan di lokasi.','Profil aluminium modern cukup kokoh untuk menahan kaca berukuran besar, sehingga jendela lebar dapat berfungsi sebagai akses ke ruang luar tanpa mengorbankan keamanan.','Kualitas lapisan permukaan juga menentukan umur pakai. TOSTEM menggunakan lapisan TEXGUARD yang menggabungkan lapisan anodik dan organik untuk menjaga kekuatan dan tampilan aluminium.']},
  {tag:'Perawatan', title:'Kebiasaan sederhana agar pintu dan jendela awet', lead:'Langkah perawatan rutin yang bisa dilakukan penghuni sendiri.',
   body:['Bersihkan permukaan frame bagian dalam dan luar secara berkala, minimal setahun sekali, dengan kain lembap. Noda sebaiknya segera dibersihkan sebelum mengering.','Hindari menempelkan stiker, selotip, atau mengecat frame karena bekasnya sulit dihilangkan dan dapat merusak lapisan.','Jauhkan dari benturan dan bahan pembersih yang kasar, karena goresan dan penyok pada aluminium sulit diperbaiki.','Jaga rel dan saluran drainase tetap bersih dari pasir dan daun agar daun geser bergerak halus dan air hujan dapat mengalir keluar. Untuk penyetelan roller atau engsel, hubungi layanan purna jual kami.']}
];
const ad = document.getElementById('ad');
document.getElementById('articles').innerHTML = ARTICLES.map((a,i)=>'<article class="card p-6 flex flex-col"><p class="eyebrow !text-[10px]">'+a.tag+'</p><h3 class="display text-2xl mt-2 leading-snug">'+a.title+'</h3><p class="text-sm text-steel mt-3">'+a.lead+'</p><button class="mt-auto pt-6 text-left text-sm font-semibold text-glass" data-a="'+i+'">Baca panduan →</button></article>').join('');
document.querySelectorAll('[data-a]').forEach(b=>b.addEventListener('click',()=>{
  const a = ARTICLES[+b.dataset.a];
  document.getElementById('adTag').textContent = a.tag;
  document.getElementById('adTitle').textContent = a.title;
  document.getElementById('adBody').innerHTML = a.body.map(p=>'<p>'+p+'</p>').join('');
  ad.showModal();
}));
document.getElementById('adClose').addEventListener('click',()=>ad.close());
document.getElementById('adCta').addEventListener('click',()=>ad.close());
ad.addEventListener('click',e=>{ if(e.target===ad) ad.close(); });

/* ---------- Forms → WhatsApp ---------- */
const vInt = document.getElementById('v-int');
PRODUCTS.forEach(p=>{const o=document.createElement('option');o.textContent=p.brand+' '+p.name;vInt.appendChild(o);});
const today = new Date(); today.setDate(today.getDate()+1);
document.getElementById('v-date').min = today.toISOString().slice(0,10);
const val = id => document.getElementById(id).value.trim();
/* ---------- Simpan leads ke Google Sheet "Leads Website AGS" (Apps Script Web App) ---------- */
const LEADS_URL = 'https://script.google.com/macros/s/AKfycbwSLRlzt0q7GvBGwtMBSwBPOXmPmGye9F-bqyc2IPOGzJ9lgTIk3c5Aq00cgAAeavbbyw/exec';
function saveLead(form, data, formEl){
  if(!LEADS_URL) return false;
  const hp = formEl && formEl.querySelector('.hp');
  const body = new URLSearchParams(Object.assign({form, halaman: location.href, website: hp ? hp.value : ''}, data));
  try{ fetch(LEADS_URL, {method:'POST', mode:'no-cors', body, keepalive:true}); }catch(e){}
  return true;
}
function resultBox(box, text, saved){
  box.classList.remove('hidden');
  box.innerHTML = '<p class="font-semibold">'+(saved?'Terima kasih, data Anda sudah kami terima. Tim AGS akan segera menghubungi Anda.':'Pesan Anda siap dikirim.')+'</p><pre class="whitespace-pre-wrap font-sans text-graphite mt-3 text-[13px]"></pre><div class="flex flex-wrap gap-3 mt-4"><a class="btn btn-wa" target="_blank" rel="noopener">Kirim via WhatsApp</a><button type="button" class="btn btn-line text-ink" data-copy>Salin pesan</button></div><p class="text-xs text-steel mt-3">'+(saved?'Ingin respons lebih cepat? Kirim juga pesan di atas via WhatsApp.':'Belum terkirim sampai Anda menekan tombol WhatsApp. Atau kirim ke WA 0811-1221-1211 / alumindoglass@gmail.com.')+'</p>';
  box.querySelector('pre').textContent = text;
  box.querySelector('a').href = waLink(text);
  const cb = box.querySelector('[data-copy]');
  cb.addEventListener('click',async()=>{ try{ await navigator.clipboard.writeText(text); cb.textContent='Tersalin'; }catch(e){ cb.textContent='Salin manual dari kotak di atas'; } });
}
document.getElementById('visitForm').addEventListener('submit',e=>{
  e.preventDefault();
  const err = document.getElementById('v-err');
  if(!val('v-name')||!val('v-phone')||!val('v-date')){ err.textContent='Lengkapi nama, nomor WhatsApp, dan tanggal kunjungan.'; err.classList.remove('hidden'); return; }
  { const dw = new Date(val('v-date')+'T00:00:00').getDay();
    if(dw===0){ err.textContent='Showroom tutup pada hari Minggu. Silakan pilih Senin sampai Sabtu.'; err.classList.remove('hidden'); return; }
    if(dw===6 && !/^Pagi/.test(val('v-time'))){ err.textContent='Pada hari Sabtu showroom buka 08.00–12.00. Silakan pilih waktu Pagi.'; err.classList.remove('hidden'); return; } }
  err.classList.add('hidden');
  const t = 'Halo AGS, saya ingin menjadwalkan kunjungan ke TOSTEM Studio JGC.\n\nNama: '+val('v-name')+'\nNo. WA: '+val('v-phone')+'\nTanggal: '+val('v-date')+'\nWaktu: '+val('v-time')+'\nProfil: '+val('v-role')+'\nMinat produk: '+val('v-int')+(val('v-note')?'\nCatatan: '+val('v-note'):'');
  const sv = saveLead('showroom', {nama:val('v-name'), wa:val('v-phone'), tanggal:val('v-date'), jam:val('v-time'), profil:val('v-role'), minat:val('v-int'), catatan:val('v-note')}, e.target);
  resultBox(document.getElementById('v-ok'), t, sv);
});
document.getElementById('projForm').addEventListener('submit',e=>{
  e.preventDefault();
  const err = document.getElementById('p-err');
  if(!val('p-name')||!val('p-phone')){ err.textContent='Lengkapi nama dan nomor WhatsApp agar tim kami dapat menghubungi Anda.'; err.classList.remove('hidden'); return; }
  err.classList.add('hidden');
  const prio = [...document.querySelectorAll('#p-prio input:checked')].map(i=>i.value).join(', ');
  const t = 'Halo AGS, saya ingin konsultasi proyek.\n\nNama: '+val('p-name')+(val('p-co')?'\nPerusahaan: '+val('p-co'):'')+'\nNo. WA: '+val('p-phone')+'\nJenis proyek: '+val('p-type')+'\nLokasi: '+(val('p-loc')||'-')+'\nTahap: '+val('p-stage')+'\nJumlah bukaan: '+(val('p-units')||'-')+'\nTarget pasang: '+(val('p-target')||'-')+'\nPrioritas: '+(prio||'-')+'\nKebutuhan: '+(val('p-note')||'-');
  const sp = saveLead('konsultasi', {nama:val('p-name'), perusahaan:val('p-co'), wa:val('p-phone'), jenis:val('p-type'), lokasi:val('p-loc'), tahap:val('p-stage'), bukaan:val('p-units'), target:val('p-target'), prioritas:prio, kebutuhan:val('p-note')}, e.target);
  resultBox(document.getElementById('p-ok'), t, sp);
});
document.querySelectorAll('#p-prio input').forEach(i=>i.addEventListener('change',()=>i.parentElement.setAttribute('aria-pressed', i.checked)));

/* ---------- Mobile nav ---------- */
const mb = document.getElementById('menuBtn'), mn = document.getElementById('mobileNav');
mb.addEventListener('click',()=>{ const o = mn.classList.toggle('hidden'); mb.setAttribute('aria-expanded', !o); });
mn.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mn.classList.add('hidden');mb.setAttribute('aria-expanded','false');}));

document.getElementById('enqForm').addEventListener('submit',e=>{
  e.preventDefault();
  const n=document.getElementById('e-name').value.trim(), ph=val('e-phone'), err=document.getElementById('e-err');
  if(!n||!ph){ err.classList.remove('hidden'); return; } err.classList.add('hidden');
  const t='Halo AGS, saya ingin bertanya.\n\nNama: '+n+'\nNo. WA: '+ph+'\nKota: '+(document.getElementById('e-city').value.trim()||'-')+'\nProfil: '+pickedChip('e-role')+'\nKebutuhan: '+pickedChip('e-need')+'\nLayanan: '+pickedChip('e-svc')+'\nPesan: '+(document.getElementById('e-msg').value.trim()||'-');
  const se = saveLead('pertanyaan', {nama:n, wa:ph, kota:val('e-city'), profil:pickedChip('e-role'), kebutuhan:pickedChip('e-need'), layanan:pickedChip('e-svc'), pesan:val('e-msg')}, e.target);
  resultBox(document.getElementById('e-ok'), t, se);
});

/* ---------- Halaman Katalog (model ykkap.co.id/catalog) ----------
   File PDF disimpan di Google Drive AGS. driveId = ID file Drive (akses "siapa saja dengan link").
   gated:true  -> katalog lengkap, minta nama & WhatsApp dulu.
   soon:true   -> belum ada file, tombol minta via WhatsApp.
   flip        -> katalog web (flipbook) resmi pabrikan, dibuka di viewer AGS. */
const CATALOG = [
  { id:'tostem-umum', name:'Katalog Umum TOSTEM', baru:true, items:[
    { title:'TOSTEM Product Catalog 2026', sub:'Seluruh lini pintu & jendela TOSTEM', desc:'Ringkasan semua seri, sistem bukaan, dan pilihan warna dalam satu katalog.', meta:'PDF · 35 MB', driveId:'1pDCNCm4GL_jI_5Ch7P75yshPl71Yimkr', gated:true, cover:'https://drive.google.com/thumbnail?sz=w800&id=1pDCNCm4GL_jI_5Ch7P75yshPl71Yimkr', baru:true }
  ]},
  { id:'tostem-jendela-pintu', name:'Jendela & Pintu [TOSTEM]', items:[
    { title:'GRANTS', sub:'Seri unggulan', desc:'Bidang kaca lebih luas untuk pemandangan panorama.', meta:'PDF · 14 MB', driveId:'1SQ-asqRCBVUxUCqUnHKVhO9Tgmc8lDwi', gated:true, cover:'https://drive.google.com/thumbnail?sz=w800&id=1SQ-asqRCBVUxUCqUnHKVhO9Tgmc8lDwi' },
    { title:'ATIS', sub:'Seri premium', desc:'Bingkai jendela minimalis dengan perangkat tersembunyi.', meta:'PDF · 11 MB', driveId:'1um0r633-ZnWcNx8ss0Fr8NM1y0LkaoDg', gated:true, cover:'https://drive.google.com/thumbnail?sz=w800&id=1um0r633-ZnWcNx8ss0Fr8NM1y0LkaoDg' },
    { title:'WE PLUS', sub:'Seri gedung tinggi', desc:'Diuji ASTM, tinggi hingga 3 meter untuk bangunan bertingkat.', soon:true, series:'img/catalog/we-plus.jpg' },
    { title:'WE 70', sub:'Seri ekonomis', desc:'Kualitas TOSTEM untuk kebutuhan hunian sehari-hari.', soon:true, series:'img/catalog/we-70.jpg' },
    { title:'VIEW & VIEW PLUS', short:'VIEW', sub:'Kaca ganda hingga 28 mm', desc:'Visibilitas lapang dengan kualitas JIS.', soon:true, series:'img/view-bedroom.jpg' }
  ]},
  { id:'tostem-pintu-utama', name:'Pintu Utama [GIESTA]', items:[
    { title:'GIESTA', sub:'Katalog ringkas · 16 halaman', desc:'Desain, warna, dan spesifikasi pintu utama GIESTA.', meta:'PDF · 2,5 MB · EN', driveId:'1Kd8bmELIGY2xDGpAkn1rLXa_5yjNk7Kh', cover:'img/catalog/giesta-ringkas.jpg' },
    { title:'GIESTA', sub:'Katalog lengkap', desc:'Seluruh desain, handle, aksesori, dan data teknis.', meta:'PDF · 74 MB · EN', driveId:'1M-eHNXYV92fW-3ATVDrkECqJzls5a3n9', gated:true, series:'img/catalog/giesta-series.jpg' }
  ]},
  { id:'tostem-interior', name:'Interior [IN16]', baru:true, items:[
    { title:'IN16 Interior Innovations', sub:'22 halaman', desc:'Hanging door, swing door, dan fixed divider berprofil 16 mm.', meta:'PDF · 4 MB', driveId:'1LH-DdgUpbwWhTm6z-mDDkfAm-s42VllD', alt:{label:'EN', driveId:'1ylHNhFEGz1sV9LAOIZEJlmJGk4L9_Aeg'}, cover:'img/catalog/in16.jpg', baru:true }
  ]},
  { id:'tostem-ventilasi', name:'Ventilasi [AirFlow System]', items:[
    { title:'AirFlow System', sub:'7 halaman', desc:'Ventilasi alami terintegrasi pada pintu dan jendela TOSTEM.', meta:'PDF · 9 MB', driveId:'1XSoDP5AirS6VSFHh0dhxY0vqewJcvU14', cover:'img/catalog/airflow.jpg' }
  ]},
  { id:'ykk-nexsta', name:'Jendela & Pintu [NEXSTA]', items:[
    { title:'NEXSTA - L', sub:'600 Pa · untuk pengguna umum', desc:'Jendela dan pintu siap pasang dengan karakter elegan untuk hunian.', flip:'https://online.fliphtml5.com/imiiz/tmru/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2023/05/Nexsta-Low-Rise-GA.jpg' },
    { title:'NEXSTA - L', sub:'600 Pa · untuk arsitek & kontraktor', desc:'Versi teknis lengkap untuk perencanaan proyek. Edisi terbaru.', flip:'https://online.fliphtml5.com/imiiz/ksse/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2026/06/shot-1.jpg', baru:true },
    { title:'NEXSTA - H', sub:'850–1.600 Pa · untuk arsitek & kontraktor', desc:'Ketahanan tekanan angin tinggi untuk bangunan bertingkat. Edisi terbaru.', flip:'https://online.fliphtml5.com/imiiz/NEXSTA-PRO-H-updated-09july2026_rev/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2026/07/shot.jpg', baru:true },
    { title:'NEXSTA - Wide View Sliding', sub:'Pintu geser bukaan lebar', desc:'Bidang kaca lebar untuk menyatukan ruang dalam dan luar.', flip:'https://online.fliphtml5.com/imiiz/btbo/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2023/05/Nexsta-wide-sliding.jpg' },
    { title:'NEXSTA - High Ventilation Window', sub:'Jendela ventilasi', desc:'Sirkulasi udara alami tanpa mengorbankan keamanan.', flip:'https://online.fliphtml5.com/imiiz/vnkr/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2022/03/catalog_pic_nexsta_high_ventilation_window.jpg' },
    { title:'NEXSTA - Corner Sliding', sub:'Pintu geser sudut', desc:'Sudut ruangan terbuka penuh tanpa tiang di pojok.', flip:'https://online.fliphtml5.com/imiiz/kulc', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2025/04/shot-6.jpg' },
    { title:'NEXSTA - Wide View Sliding (Slim Series)', sub:'Profil ramping', desc:'Bingkai lebih tipis untuk pandangan yang lebih lapang.', flip:'https://online.fliphtml5.com/imiiz/ylaa/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2026/05/shot-1.jpg', baru:true },
    { title:'NEXSTA - Corner Fix', sub:'Brosur lipat', desc:'Kaca mati di sudut ruangan untuk panorama tanpa sekat.', flip:'https://online.fliphtml5.com/imiiz/FINAL-NEXSTA-CORNER-FIX---LEAFLET-FINAL/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2026/05/shot.jpg', baru:true }
  ]},
  { id:'ykk-madela', name:'Jendela & Pintu [MADELA]', items:[
    { title:'MADELA - L', sub:'600 Pa', desc:'Jendela dan pintu aluminium untuk hunian dan bangunan rendah.', flip:'https://online.fliphtml5.com/imiiz/MADELA-L-01102026/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2026/08/MADELA-L-Aug26.png', baru:true },
    { title:'MADELA - H', sub:'1.200 Pa', desc:'Ketahanan tekanan angin lebih tinggi untuk bangunan bertingkat.', flip:'https://online.fliphtml5.com/imiiz/MADELA-H-01102026/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2026/08/MADELA-H-Aug26.png', baru:true }
  ]},
  { id:'ykk-entrance', name:'Entrance Doors [YKK AP]', items:[
    { title:'FRONTERRA', sub:'Pintu masuk hybrid', desc:'Pintu utama berinsulasi dengan pilihan desain dan warna premium.', flip:'https://online.fliphtml5.com/imiiz/slnv/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2024/05/shot-1.jpg' },
    { title:'FRONTERRA', sub:'Brosur ringkas', desc:'Ringkasan desain dan fitur utama FRONTERRA.', flip:'https://online.fliphtml5.com/imiiz/uxjs/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2024/12/icon-fronterra-mini-brochure.jpg' },
    { title:'EXHIDO', sub:'Pintu masuk utama', desc:'Pintu utama aluminium dengan pilihan motif dan handle.', flip:'https://online.fliphtml5.com/imiiz/cmfh/', lang:'ID', cover:'https://www.ykkap.co.id/wp-content/uploads/2022/03/catalog_pic_exhido.jpg' }
  ]},
  { id:'ykk-exterior', name:'Exterior Products [YKK AP]', baru:true, items:[
    { title:'GRANROOF', sub:'Kanopi carport & teras', desc:'Kanopi aluminium dengan atap polikarbonat untuk carport dan teras.', flip:'https://online.fliphtml5.com/imiiz/GRANROOF-edited-16102026/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2026/04/granroof.jpg', baru:true },
    { title:'GRANROOF', sub:'Brosur ringkas', desc:'Ringkasan tipe, ukuran, dan warna GRANROOF.', flip:'https://online.fliphtml5.com/imiiz/lzql/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2024/12/icon-granroof-mini-brochure.jpg' },
    { title:'GRANROOF LITE', sub:'Kanopi ringkas', desc:'Versi ringkas GRANROOF untuk area yang lebih kecil.', flip:'https://online.fliphtml5.com/imiiz/GRANROOF-LITE-CATALOG-16102026/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2026/06/granroof-lite-1.jpg', baru:true }
  ]},
  { id:'curtain-wall', name:'Curtain Wall', items:[
    { title:"TOSTEM E'Z", sub:'Curtain wall storefront', desc:'Curtain wall ramping dengan sistem drainase untuk bangunan komersial.', soon:true, series:'img/catalog/ez.jpg' },
    { title:'YKK AP UCW-125', sub:'Unitized curtain wall', desc:'Sistem unitized untuk gedung tinggi dengan pemasangan cepat dan presisi pabrik.', flip:'https://online.fliphtml5.com/imiiz/ldnj/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2022/03/catalog_pic_ucw_125.jpg' },
    { title:'YKK AP KCW-75', sub:'Knock-down curtain wall', desc:'Sistem stick untuk fasad komersial dan bangunan menengah.', flip:'https://online.fliphtml5.com/imiiz/olil/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2022/03/catalog_pic_kcw_75.jpg' }
  ]},
  { id:'ykk-harmonized', name:'Harmonized Design Proposal [YKK AP]', items:[
    { title:'Sense of Unity', sub:'Inspirasi desain menyeluruh', desc:'Panduan memadukan jendela, pintu, dan eksterior YKK AP dalam satu bahasa desain.', flip:'https://online.fliphtml5.com/imiiz/ewsy/', lang:'EN', cover:'https://www.ykkap.co.id/wp-content/uploads/2024/06/shot-15.jpg' }
  ]},
  { id:'profil-ags', name:'Profil Perusahaan AGS', items:[
    { title:'Company Profile AGS', sub:'PT Alumindo Glass Solution · Aplikator resmi TOSTEM', desc:'Tentang AGS, visi & misi, layanan end-to-end, koleksi produk, alur pemesanan, portofolio, dan showroom TOSTEM Studio JGC.', meta:'PDF · 5,9 MB', driveId:'1Nx3R-AGe9F3-N0lLl9Dwo4hOQ3LBm8mq', cover:'https://drive.google.com/thumbnail?id=1Nx3R-AGe9F3-N0lLl9Dwo4hOQ3LBm8mq&sz=w1000', land:true, baru:true }
  ]}
];
const driveView = id => 'https://drive.google.com/file/d/'+id+'/view';
const driveDl = id => 'https://drive.google.com/uc?export=download&id='+id;
let gateUnlocked = false; try{ gateUnlocked = localStorage.getItem('ags_gate')==='1'; }catch(e){}

function catTile(brand,title){
  const d=document.createElement('div'); d.className='cat-tile';
  d.style.cssText='background:'+(brand==='TOSTEM'?'#1c1c1c':'#e9e8e4')+';color:'+(brand==='TOSTEM'?'#fff':'#2E2E2E');
  d.innerHTML='<span class="text-[10px] tracking-[.3em] opacity-70">'+brand+'</span><span class="font-bold tracking-[.06em] mt-2" style="font-size:18px;line-height:1.2">'+title.replace(/^(YKK AP|TOSTEM) /,'')+'</span><span class="text-[10px] tracking-[.2em] mt-3 opacity-60">KATALOG</span>';
  return d;
}
window.catTile = catTile;
/* Semua sampul ditampilkan seragam sebagai "buku" A4 tegak di tengah kotak;
   land:true untuk sampul mendatar (mis. company profile berformat slide). */
function catCover(it){
  const brand = it.title.includes('AGS') ? 'AGS' : (it.flip || it.title.startsWith('YKK')) ? 'YKK AP' : 'TOSTEM';
  if(it.series) return '<div class="cat-book cat-series"><img src="'+it.series+'" alt="Seri '+esc(it.title)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()"><div class="cat-series-txt"><span class="cs-brand">TOSTEM</span><span class="cs-name">'+esc(it.short||it.title.replace(/^(YKK AP|TOSTEM) /,''))+'</span><span class="cs-sub">'+esc(it.sub)+'</span></div></div>';
  const inner = it.cover
    ? '<img src="'+it.cover+'" alt="Sampul katalog '+esc(it.title)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.replaceWith(catTile(\''+brand+'\',\''+esc(it.title).replace(/'/g,'')+'\'))">'
    : catTile(brand, esc(it.title)).outerHTML;
  return '<div class="cat-book'+(it.land?' land':'')+'">'+inner+'</div>';
}
function catActions(it, gi, ii){
  const key = gi+'-'+ii;
  if(it.soon) return '<a class="more" target="_blank" rel="noopener" href="'+waLink('Halo AGS, saya ingin meminta katalog '+it.title+'.')+'">Minta via WhatsApp</a>';
  if(it.flip) return '<button type="button" class="more" data-view="'+key+'">'+(it.lang||'EN')+' | Jelajah Daring</button>';
  if(it.gated && !gateUnlocked) return '<button type="button" class="more" data-gate="'+key+'">Katalog Web</button><button type="button" class="more" data-gate="'+key+'">Unduh PDF</button>';
  let h = '<button type="button" class="more" data-view="'+key+'">Katalog Web</button><a class="more" href="'+driveDl(it.driveId)+'" target="_blank" rel="noopener">Unduh PDF</a>';
  if(it.alt) h += '<button type="button" class="text-xs font-bold tracking-[.06em] text-glass" data-view="'+key+'" data-alt="1">'+it.alt.label+' | Jelajah Daring</button>';
  return h;
}
/* Viewer katalog: flipbook / PDF dibuka di dalam website AGS */
const viewer = document.getElementById('catViewer');
function openViewer(key, useAlt){
  const [gi,ii]=key.split('-').map(Number); const it=CATALOG[gi].items[ii];
  const id = useAlt && it.alt ? it.alt.driveId : it.driveId;
  const src = it.flip ? it.flip : 'https://drive.google.com/file/d/'+id+'/preview';
  document.getElementById('cvTitle').textContent = (it.flip?'YKK AP ':'')+it.title.replace(/^YKK AP /,'');
  document.getElementById('cvSub').textContent = it.sub || '';
  const dl=document.getElementById('cvDl');
  if(it.driveId){ dl.href=driveDl(id); dl.hidden=false; } else { dl.hidden=true; }
  document.getElementById('cvWa').href = waLink('Halo AGS, saya sedang melihat katalog '+document.getElementById('cvTitle').textContent+' di website dan ingin konsultasi.');
  document.getElementById('cvFrame').src = src;
  viewer.showModal(); document.body.style.overflow='hidden';
}
function closeViewer(){ viewer.close(); }
viewer.addEventListener('close',()=>{ document.getElementById('cvFrame').src='about:blank'; document.body.style.overflow=''; });
document.getElementById('cvClose').addEventListener('click',closeViewer);
function renderCatalog(){
  document.getElementById('catTypes').innerHTML = CATALOG.map(g=>'<li><a href="#katalog-'+g.id+'" class="group flex flex-col items-start sm:items-center text-left sm:text-center"><span class="flex items-center gap-2 text-[17px] font-medium group-hover:text-glass">'+(g.baru?'<span class="bg-glass text-white text-[11px] font-bold px-1.5 py-0.5">Baru</span>':'')+esc(g.name)+'</span><svg width="16" height="10" viewBox="0 0 16 10" class="mt-1" aria-hidden="true"><path d="M1 1l7 7 7-7" fill="none" stroke="currentColor" stroke-width="1.2"/></svg></a></li>').join('');
  document.getElementById('catGroups').innerHTML = CATALOG.map((g,gi)=>'<section id="katalog-'+g.id+'" class="border-b border-[#E2E4E5]"><div class="max-w-7xl mx-auto px-5 lg:px-8 py-14"><h2 class="text-[26px] font-bold tracking-[.03em] flex items-center gap-3">'+esc(g.name)+(g.baru?'<span class="bg-glass text-white text-[11px] font-bold px-1.5 py-0.5">Baru</span>':'')+'</h2><div class="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">'+g.items.map((it,ii)=>'<article class="flex flex-col"><div class="relative aspect-[4/3] overflow-hidden bg-[#F7F7F7] border border-[#E2E4E5]">'+catCover(it)+(it.baru?'<span class="absolute top-3 left-3 bg-glass text-white text-[11px] font-bold px-1.5 py-0.5">Baru</span>':'')+(it.gated?'<span class="absolute top-3 right-3 bg-white/90 text-[10px] tracking-[.1em] uppercase px-2 py-1">Katalog lengkap</span>':'')+'</div><h3 class="text-lg font-bold mt-4">'+esc(it.title)+'</h3><p class="text-sm font-medium text-glass mt-1">'+esc(it.sub)+'</p><p class="text-sm text-steel mt-2">'+esc(it.desc)+'</p>'+(it.meta?'<p class="text-xs text-steel mt-2 num">'+esc(it.meta)+'</p>':'')+'<div class="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">'+catActions(it,gi,ii)+'</div></article>').join('')+'</div></div></section>').join('');
  document.querySelectorAll('[data-gate]').forEach(b=>b.addEventListener('click',()=>openGate(b.dataset.gate)));
  document.querySelectorAll('#catGroups [data-view]').forEach(b=>b.addEventListener('click',()=>openViewer(b.dataset.view, !!b.dataset.alt)));
}
const gate = document.getElementById('catGate'); let gateKey=null;
function openGate(key){
  gateKey=key; const [gi,ii]=key.split('-').map(Number); const it=CATALOG[gi].items[ii];
  document.getElementById('gateTitle').textContent = it.title;
  document.getElementById('g-ok').classList.add('hidden'); document.getElementById('g-err').classList.add('hidden');
  gate.showModal();
}
document.getElementById('gateClose').addEventListener('click',()=>gate.close());
gate.addEventListener('click',e=>{ if(e.target===gate) gate.close(); });
document.getElementById('gateForm').addEventListener('submit',e=>{
  e.preventDefault();
  const n=document.getElementById('g-name').value.trim(), ph=document.getElementById('g-phone').value.trim();
  if(!n||!ph){ document.getElementById('g-err').classList.remove('hidden'); return; }
  document.getElementById('g-err').classList.add('hidden');
  const [gi,ii]=gateKey.split('-').map(Number); const it=CATALOG[gi].items[ii];
  gateUnlocked=true; try{ localStorage.setItem('ags_gate','1'); }catch(err){}
  saveLead('katalog', {nama:n, wa:ph, profil:document.getElementById('g-role').value, katalog:it.title}, e.target);
  const msg='Halo AGS, saya mengunduh katalog '+it.title+' dari website.\n\nNama: '+n+'\nNo. WA: '+ph+'\nProfil: '+document.getElementById('g-role').value;
  const ok=document.getElementById('g-ok'); ok.classList.remove('hidden');
  ok.innerHTML='<p class="font-semibold">Terima kasih. Katalog siap dibuka.</p><div class="flex flex-wrap gap-3 mt-4"><button type="button" class="btn btn-dark" id="gateView">Katalog Web</button><a class="btn btn-line text-ink" target="_blank" rel="noopener" href="'+driveDl(it.driveId)+'">Unduh PDF</a><a class="btn btn-wa" target="_blank" rel="noopener" href="'+waLink(msg)+'">Kabari sales AGS</a></div><p class="text-xs text-steel mt-3">Tombol "Kabari sales AGS" mengirim data Anda lewat WhatsApp agar tim kami bisa membantu.</p>';
  document.getElementById('gateView').addEventListener('click',()=>{ gate.close(); openViewer(gateKey); });
  renderCatalog();
});

/* ---------- Proyek AGS: video referensi dari Drive "Project AGS" ---------- */
const PROJECTS = [
  { name:'TL House', city:'Bandung', type:'Rumah tinggal', poster:'img/proyek/tl-house.jpg', video:'1E5gATSvDx1JT5g8yf8Z6hWN_RBH5mBkt' },
  { name:'WH House', city:'Bekasi', type:'Rumah tinggal', poster:'img/proyek/wh-house.jpg', video:'1Vm1ZwZJNP2CEYdo4axhxS8xDAKF14TEg' },
  { name:'William', city:'Tangerang', type:'Rumah tinggal', poster:'img/proyek/william.jpg', video:'1-9-QHbe-feWuCipwUc6dMwTvDZYlMBco' }
];
function openVideo(i){
  const pr = PROJECTS[i];
  document.getElementById('cvTitle').textContent = 'Proyek AGS · '+pr.name;
  document.getElementById('cvSub').textContent = pr.type+' · '+pr.city;
  document.getElementById('cvDl').hidden = true;
  document.getElementById('cvWa').href = waLink('Halo AGS, saya melihat proyek '+pr.name+' ('+pr.city+') di website dan ingin konsultasi untuk hunian saya.');
  document.getElementById('cvFrame').src = 'https://drive.google.com/file/d/'+pr.video+'/preview';
  viewer.showModal(); document.body.style.overflow='hidden';
}
document.getElementById('projGrid').innerHTML = PROJECTS.map((pr,i)=>'<button type="button" class="proj-card group text-left" data-proj="'+i+'"><div class="proj-img"><img src="'+pr.poster+'" alt="Proyek AGS '+esc(pr.name)+', '+esc(pr.city)+'" loading="lazy"><span class="proj-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="proj-tag">Video proyek</span></div><div class="p-5"><p class="text-xs tracking-[.14em] uppercase text-steel">'+esc(pr.type)+' · '+esc(pr.city)+'</p><p class="text-xl font-bold mt-1">'+esc(pr.name)+'</p><p class="more mt-3">Putar video</p></div></button>').join('');
document.querySelectorAll('[data-proj]').forEach(b=>b.addEventListener('click',()=>openVideo(+b.dataset.proj)));

render(); renderPf(); paint(); renderCatalog(); route(); updateHeader();
})();
