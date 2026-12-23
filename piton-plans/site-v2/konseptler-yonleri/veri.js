// kare: medya/<slug>-<i>.jpg içinden kullanılacak kareler. video: medya/<slug>.mp4
const K=[
{s:'grail',ad:'Grail',tur:'Mobil uygulama tanıtımı',dene:'Bronz baykuşu sürükleyin',ne:'three.js kart destesi ve fizikle dağılan istatistikler',url:'https://grail-konsept.vercel.app/',video:1,kare:[0,1,2,4,5]},
{s:'horizonte',ad:'Horizonte',tur:'Gayrimenkul',dene:'Kaydırın, bina kare kare ilerlesin',ne:'Kaydırmaya bağlı kare dizisi ve etkileşimli genel plan',url:'https://horizonte-opal.vercel.app/',video:1,kare:[0,1,2,3,4,5]},
{s:'favori',ad:'Favori',tur:'Lüks mücevher',dene:'Taşı tutup çevirin',ne:'Kaplandan yüzüğe dönüşen parçacıklar',url:'https://favori-konsept.vercel.app/',kare:[4,5,3]},
{s:'marisland',ad:'Marisland',tur:'İnteraktif 3D',dene:'Araziyi fırçayla şekillendirin',ne:'Tamamı kodla üretilen yaşayan bir takımada',url:'https://omergungor11.github.io/marisland/',kare:[1]},
{s:'karga',ad:'Karga',tur:'Fotoğraf portfolyosu',dene:'Sayfa değiştirin, panjur dönsün',ne:'Döner panjurlu açılış ve sayfa geçişleri',url:'https://karga-konsept.vercel.app/',video:1,kare:[0,1,2,3,4,5]},
{s:'31-for-31',ad:'31 for 31',tur:'Film arşivi',dene:'Raftan bir kaset seçin',ne:'three.js kaset rafı ve VHS oynatıcı',url:'https://31-nine-gules.vercel.app/',kare:[0,1,3,4,5]},
{s:'jefferson',ad:'Jefferson',tur:'Sporcu portfolyosu',dene:'Kariyer kartlarını sürükleyin',ne:'Kaydırdıkça anlatılan bir kariyer',url:'https://jefferson-sooty-psi.vercel.app/',video:1,kare:[0,1,2,4,5]},
{s:'apekon',ad:'Apekon',tur:'Dijital ürün stüdyosu',dene:'Küreyi sürükleyin',ne:'Sese tepki veren sahne ve rehberli tur',url:'https://apekon-konsept.vercel.app/'},
{s:'3monkeys-bozuyuk',ad:'3Monkeys',tur:'Restoran',dene:'Kaydırın, burger katman katman birleşsin',ne:'Gerçek zamanlı WebGL duman',url:'https://3monkeysbozuyuk.vercel.app/',kare:[0,2,3,4]},
{s:'coffi',ad:'Coffi',tur:'Kahve markası',dene:'Kahve testini çözün',ne:'Rive ve Lottie animasyonları',url:'https://coffi-konsept.vercel.app/en',kare:[0,2,4,5]},
{s:'daily-food',ad:'Daily Food',tur:'Gıda ihracatı',dene:'3B ambalajı çevirin',ne:'Kaydırmaya bağlı video sahneleri',url:'https://daily-food-konsept.vercel.app/'},
{s:'cinetic',ad:'Cinetic',tur:'Film prodüksiyon',dene:'Galeriyi sürükleyin',ne:'Giriş filmi ve kaydırmayla geçen kategori filmleri',url:'https://cinetic-konsept.vercel.app/',kare:[0,1,2,3,4]},
{s:'evolve',ad:'Evolve',tur:'Teknoloji ajansı',dene:'Tanı akışını yanıtlayın',ne:'WebGL küre ve kaydırmaya bağlı metot sahnesi',url:'https://evolve-konsept.vercel.app/',kare:[0,1,3,4,5]},
{s:'kabizzu',ad:'Kabizzu',tur:'Mimarlık',dene:'Kaydırın, odadan odaya geçin',ne:'Katmanlı fotoğraflar ve yatay mekân geçişi',url:'https://kabizzu.vercel.app/',kare:[0,1,2,3,4,5]},
{s:'maurice',ad:'Maurice',tur:'Yaratıcı portfolyo',dene:'Koi balıklarına dokunun',ne:'Sıvı tipografi ve dalga biçimli müzik oynatıcı',url:'https://maurice-konsept.vercel.app/'},
{s:'futurist',ad:'Futurist',tur:'Yapay zekâ danışmanlığı',dene:'Parçacıkların akışını izleyin',ne:'Parçacık zemini ve bölüm geçişleri',url:'https://futurist-konsept.vercel.app/',kare:[0,1,2,3]},
{s:'neuneu',ad:'Neuneu',tur:'Dijital stüdyo',dene:'Süreç sahnesinde kaydırın',ne:'Büyük tipografi ve portfolyo sahneleri',url:'https://neuneu-konsept.vercel.app/',kare:[0,1,2,3,5]},
{s:'naiben',ad:'Naiben',tur:'Yaratıcı stüdyo',dene:'Hareketli başlıkları kaydırın',ne:'Video zeminler ve tipografi',url:'https://neiden-konsept.vercel.app/'},
{s:'blue',ad:'Blue',tur:'LED ekran teknolojisi',dene:'Kaydırın, paneller açılsın',ne:'GSAP ile kurulmuş panel geçişleri',url:'https://blue-konsept.vercel.app/',kare:[0,1,3,4,5]}];
const R=s=>`../../../public/v2/images/river/${s}.webp`,F=(x,i)=>`medya/${x.s}-${i}.jpg`,$=q=>document.querySelector(q);
const NOT='Gerçek sitelerden yola çıkan bağımsız denemeler. Müşteri işi değiller.';
