export type Treatment = {
  slug: string;
  name: string;
  pageTitle: string;
  description: string;
  eyebrow: string;
  introduction: string;
  sections: Array<{
    title: string;
    paragraphs: string[];
  }>;
  suitability: string[];
  process: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
};

export const TREATMENTS: Treatment[] = [
  {
    slug: "implant-tedavisi-nizip",
    name: "İmplant Tedavisi",
    pageTitle: "Nizip İmplant Tedavisi",
    description:
      "Nizip’te implant tedavisinin kimler için değerlendirilebileceği, planlama, iyileşme ve implant üstü diş süreci hakkında Dt. Burak Bozkurt’tan genel bilgiler.",
    eyebrow: "EKSİK DİŞLER İÇİN PLANLAMA",
    introduction:
      "Dental implantlar, eksik dişlerin yerine çene kemiğine yerleştirilen ve üzerine sabit ya da hareketli protez planlanabilen yapay köklerdir. Her eksik diş için aynı yaklaşım uygun değildir; kemik miktarı, diş eti sağlığı, genel sağlık durumu ve kişinin beklentileri birlikte değerlendirilir.",
    sections: [
      {
        title: "İmplant planlamasında neler değerlendirilir?",
        paragraphs: [
          "Planlama ağız içi muayene ile başlar. Eksik diş bölgesindeki kemik ve yumuşak dokular, komşu dişler, kapanış ilişkisi ve ağız hijyeni değerlendirilir. Gerekli görüldüğünde panoramik film veya üç boyutlu görüntüleme istenebilir.",
          "Kullanılan ilaçlar, diyabet gibi sistemik durumlar, sigara kullanımı ve daha önce uygulanan tedaviler hekimle paylaşılmalıdır. Bu bilgiler işlemin zamanlamasını ve iyileşme takibini etkileyebilir.",
        ],
      },
      {
        title: "İmplant ve üst yapı aynı gün yapılır mı?",
        paragraphs: [
          "Bazı uygun vakalarda geçici diş aynı gün planlanabilir; ancak bu her hasta için geçerli değildir. İmplantın ilk stabilitesi, bölgenin yük taşıma koşulları ve kemik yapısı bu kararda belirleyicidir.",
          "Birçok vakada implantın kemikle bütünleşmesi için bekleme dönemi gerekir. Kalıcı üst yapının türü ve zamanı, klinik kontroller sonrasında kişiye özel belirlenir.",
        ],
      },
      {
        title: "Uzun dönem bakım neden önemlidir?",
        paragraphs: [
          "İmplant çevresindeki dokular da düzenli bakıma ihtiyaç duyar. Etkili fırçalama, uygun arayüz temizliği ve önerilen kontrol aralıklarına uyulması; diş eti iltihabı ve çevre doku kaybı riskinin azaltılmasına yardımcı olur.",
          "İmplantın kullanım süresi için kesin bir yıl garantisi verilemez. Ağız bakımı, sigara, sıkma alışkanlığı, sistemik sağlık ve düzenli takip uzun dönem sonucu etkileyen başlıca faktörlerdir.",
        ],
      },
    ],
    suitability: [
      "Tek diş eksikliği bulunan kişiler",
      "Birden fazla dişi eksik olan ve sabit seçenekleri değerlendirmek isteyen kişiler",
      "Tam dişsizlikte protez tutuculuğunu artıracak seçenek arayan kişiler",
      "Kemik ve genel sağlık durumu implant planlamasına uygun bulunan kişiler",
    ],
    process: [
      "Ağız içi muayene ve gerekli görüntülemelerin değerlendirilmesi",
      "Alternatiflerle birlikte kişisel tedavi planının açıklanması",
      "Uygun koşullarda implantın yerleştirilmesi ve iyileşme takibi",
      "İmplant üstü dişin hazırlanması, uyum kontrolü ve bakım önerileri",
    ],
    faqs: [
      {
        question: "İmplant işlemi ağrılı mıdır?",
        answer:
          "İşlem genellikle lokal anestezi altında uygulanır. Sonrasında oluşabilecek ağrı ve şişlik kişiye ve işlemin kapsamına göre değişir; reçete ve bakım önerileri hekim tarafından belirlenir.",
      },
      {
        question: "Kemik yetersizse implant yapılamaz mı?",
        answer:
          "Kemik yetersizliğinin düzeyi görüntüleme ile değerlendirilir. Bazı vakalarda kemik artırma işlemleri düşünülebilir; bazı vakalarda ise farklı protez seçenekleri daha uygun olabilir.",
      },
      {
        question: "İmplant tedavisi ne kadar sürer?",
        answer:
          "Toplam süre implant sayısı, kemik yapısı, ek işlem gereksinimi ve iyileşmeye göre değişir. Kişisel zamanlama ancak muayene ve görüntüleme sonrasında açıklanabilir.",
      },
    ],
  },
  {
    slug: "kanal-tedavisi-nizip",
    name: "Kanal Tedavisi",
    pageTitle: "Nizip Kanal Tedavisi",
    description:
      "Nizip’te kanal tedavisi; belirtiler, muayene, işlem aşamaları ve tedavi sonrası dikkat edilmesi gerekenler hakkında Dt. Burak Bozkurt’tan genel bilgiler.",
    eyebrow: "DOĞAL DİŞİ KORUMAYA YÖNELİK TEDAVİ",
    introduction:
      "Kanal tedavisi, dişin içindeki pulpa dokusunun geri dönüşümsüz biçimde etkilendiği veya enfekte olduğu durumlarda uygulanabilir. Amaç enfekte dokuyu uzaklaştırmak, kök kanallarını temizleyip doldurmak ve uygun üst restorasyonla dişin ağızda işlev görmesini desteklemektir.",
    sections: [
      {
        title: "Hangi belirtiler kanal tedavisi ihtimalini düşündürür?",
        paragraphs: [
          "Kendiliğinden başlayan veya gece artan ağrı, sıcak-soğuk sonrası uzun süren hassasiyet, çiğneme sırasında ağrı, diş renginde değişim ya da diş eti üzerinde şişlik görülebilir. Bununla birlikte bazı enfekte dişler belirgin şikâyet vermeyebilir.",
          "Bu belirtiler tek başına tanı koydurmaz. Çürük, çatlak, diş eti problemi veya kapanış travması benzer yakınmalara yol açabileceği için klinik muayene ve radyografik değerlendirme gerekir.",
        ],
      },
      {
        title: "Kanal tedavisi nasıl uygulanır?",
        paragraphs: [
          "Lokal anestezi sonrasında dişin iç dokusuna ulaşılır. Kök kanalları uygun aletler ve yıkama solüsyonlarıyla temizlenir, şekillendirilir ve sızdırmaz biçimde doldurulmaya çalışılır. Enfeksiyonun ve dişin durumuna göre işlem tek veya birden fazla seansta tamamlanabilir.",
          "Kök kanal işlemi bittikten sonra dişin üst kısmının dayanıklı biçimde restore edilmesi önemlidir. Madde kaybının miktarına göre dolgu, onlay veya kaplama seçenekleri değerlendirilebilir.",
        ],
      },
      {
        title: "Tedavi sonrasında neler beklenebilir?",
        paragraphs: [
          "İlk günlerde çiğneme sırasında hassasiyet görülebilir. Hekimin önerdiği ilaç ve bakım planına uyulmalı; geçici dolgu varsa sert gıdalardan kaçınılmalıdır. Şiddetlenen ağrı, belirgin şişlik veya geçmeyen yakınmalarda klinikle iletişime geçilmelidir.",
          "Kanal tedavili dişler de çürüyebilir ve çevre dokularında sorun gelişebilir. Düzenli ağız bakımı ile kontrol muayeneleri tedavinin takibi açısından gereklidir.",
        ],
      },
    ],
    suitability: [
      "Dişin canlı dokusuna ulaşan derin çürüğü bulunan kişiler",
      "Travma veya çatlak nedeniyle pulpa dokusu zarar gören kişiler",
      "Kök ucunda enfeksiyon bulgusu saptanan dişler",
      "Eski kanal tedavisinin yeniden değerlendirilmesi gereken durumlar",
    ],
    process: [
      "Şikâyetin dinlenmesi, ağız içi muayene ve gerekli röntgen",
      "Dişin kurtarılabilirliğinin ve tedavi seçeneklerinin değerlendirilmesi",
      "Kanalların temizlenmesi, şekillendirilmesi ve doldurulması",
      "Kalıcı üst restorasyon ve kontrol planının oluşturulması",
    ],
    faqs: [
      {
        question: "Kanal tedavisi ağrılı bir işlem midir?",
        answer:
          "İşlem çoğunlukla lokal anestezi altında yapılır. Enfeksiyonun durumu ve kişisel hassasiyet deneyimi etkileyebilir; işlem sonrası yakınmalar hekim önerileriyle takip edilir.",
      },
      {
        question: "Kanal tedavili diş tekrar ağrır mı?",
        answer:
          "Tedavi sonrasında kısa süreli hassasiyet olabilir. Uzun süre sonra yeni çürük, çatlak, sızıntı veya çevre doku sorunları gelişirse diş yeniden belirti verebilir ve değerlendirme gerekir.",
      },
      {
        question: "Her ağrıyan dişe kanal tedavisi gerekir mi?",
        answer:
          "Hayır. Ağrının kaynağı çürük, diş eti, sıkma, çatlak veya başka bir durum olabilir. Kanal tedavisi kararı muayene ve gerekli testlerden sonra verilir.",
      },
    ],
  },
  {
    slug: "zirkonyum-kaplama-nizip",
    name: "Zirkonyum Kaplama",
    pageTitle: "Nizip Zirkonyum Diş Kaplama",
    description:
      "Nizip’te zirkonyum diş kaplama seçenekleri, planlama, hazırlık, prova ve bakım süreci hakkında Dt. Burak Bozkurt’tan genel bilgiler.",
    eyebrow: "ESTETİK VE İŞLEVSEL RESTORASYON",
    introduction:
      "Zirkonyum destekli restorasyonlar; madde kaybı, kırık, renk veya biçim sorunları bulunan dişlerde değerlendirilebilen kaplama seçeneklerinden biridir. Doğal görünüme yaklaşmak kadar diş eti sağlığı, kapanış, dayanıklılık ve temizlenebilirlik de planlamanın parçasıdır.",
    sections: [
      {
        title: "Zirkonyum kaplama hangi durumlarda düşünülebilir?",
        paragraphs: [
          "Geniş madde kaybı bulunan, büyük dolgularla zayıflamış veya biçim ve renk açısından restorasyon gerektiren dişlerde kaplama gündeme gelebilir. Eksik diş bölgelerinde köprü planlamasının bir parçası olarak da kullanılabilir.",
          "Sağlam diş dokusunun korunması esastır. Yalnızca renk değişikliği bulunan her dişin kaplanması gerekmez; beyazlatma, bonding veya yaprak porselen gibi daha koruyucu seçenekler uygun vakalarda değerlendirilir.",
        ],
      },
      {
        title: "Planlama ve prova süreci",
        paragraphs: [
          "Diş ve diş eti sağlığı, kapanış ilişkileri ve estetik beklentiler muayenede değerlendirilir. Gerekli tedaviler tamamlandıktan sonra dişler kontrollü biçimde hazırlanır, ölçü veya dijital kayıt alınır ve geçici restorasyon uygulanabilir.",
          "Provalarda kenar uyumu, temaslar, kapanış ve görünüm kontrol edilir. Renk seçiminde komşu dişler, ışık koşulları ve kişinin beklentileri dikkate alınır; sonuçlar ağız yapısına göre değişir.",
        ],
      },
      {
        title: "Zirkonyum kaplamaların bakımı",
        paragraphs: [
          "Kaplama yüzeyi çürümese de altındaki diş ve kaplama kenarındaki diş eti bakıma ihtiyaç duyar. Günde iki kez fırçalama, diş arası temizliği ve köprü altında uygun yardımcıların kullanılması önemlidir.",
          "Diş sıkma veya gıcırdatma varsa restorasyonlara binen yük artabilir. Bu durum muayenede değerlendirilmeli ve gerekli görülürse koruyucu gece plağı planlanmalıdır.",
        ],
      },
    ],
    suitability: [
      "Geniş dolgulu veya madde kaybı fazla olan dişler",
      "Kırık ya da yapısal olarak zayıflamış dişler",
      "Uygun vakalarda biçim ve renk düzenlemesi gereken dişler",
      "Köprü veya implant üstü sabit restorasyon planlanan durumlar",
    ],
    process: [
      "Muayene, fotoğraf ve gerekli radyografik değerlendirme",
      "Alternatiflerin, diş dokusu kaybının ve beklentilerin görüşülmesi",
      "Diş hazırlığı, ölçü/dijital kayıt ve geçici restorasyon",
      "Prova, kapanış kontrolü, yapıştırma ve bakım bilgilendirmesi",
    ],
    faqs: [
      {
        question: "Zirkonyum kaplama doğal görünür mü?",
        answer:
          "Malzemenin optik özellikleri doğal görünüme yardımcı olabilir. Sonuç; altyapı, diş rengi, diş eti, laboratuvar çalışması ve renk-form planlamasına göre değişir.",
      },
      {
        question: "Zirkonyum kaplama diş etinde renklenme yapar mı?",
        answer:
          "Zirkonyum metal içermeyen bir altyapıdır. Ancak diş eti görünümü yalnızca malzemeye değil; kenar uyumu, ağız bakımı, diş eti kalınlığı ve mevcut hastalıklara da bağlıdır.",
      },
      {
        question: "Kaplamanın ömrü ne kadardır?",
        answer:
          "Kesin bir kullanım süresi verilemez. Dişin durumu, kapanış kuvvetleri, sıkma alışkanlığı, ağız bakımı ve düzenli kontroller restorasyonun kullanım süresini etkiler.",
      },
    ],
  },
  {
    slug: "dis-beyazlatma-nizip",
    name: "Diş Beyazlatma",
    pageTitle: "Nizip Diş Beyazlatma",
    description:
      "Nizip’te diş beyazlatma seçenekleri, uygunluk muayenesi, hassasiyet ve renk koruma süreci hakkında Dt. Burak Bozkurt’tan genel bilgiler.",
    eyebrow: "HEKİM KONTROLÜNDE RENK AÇMA",
    introduction:
      "Diş beyazlatma, doğal dişlerin rengini uygun ajanlarla açmayı amaçlayan estetik bir uygulamadır. Her renklenme aynı şekilde yanıt vermez; işlem öncesinde çürük, çatlak, hassasiyet, diş eti sağlığı ve mevcut dolgu ya da kaplamalar değerlendirilmelidir.",
    sections: [
      {
        title: "Ofis tipi ve ev tipi beyazlatma arasındaki fark",
        paragraphs: [
          "Ofis tipi uygulama klinikte, diş eti koruması sağlandıktan sonra hekim kontrolünde gerçekleştirilir. Ev tipi uygulamada ise kişiye özel plaklar ve önerilen jel, belirlenen süre ve sıklıkta kullanılır.",
          "Bazı kişilerde iki yöntem birlikte planlanabilir. Uygun yöntem; başlangıç rengi, hassasiyet öyküsü, günlük alışkanlıklar ve beklenen değişim görüşülerek belirlenir.",
        ],
      },
      {
        title: "Beyazlatma öncesi muayene neden gerekir?",
        paragraphs: [
          "Aktif çürük, sızdıran dolgu, diş eti çekilmesi veya çatlak gibi durumlar hassasiyeti artırabilir ve önce tedavi gerektirebilir. Yüzeysel diş taşı ve lekeler varsa profesyonel temizlik sonrası gerçek diş rengi daha doğru değerlendirilir.",
          "Dolgu, kaplama ve porselen restorasyonların rengi beyazlatma ile açılmaz. Görünür bölgede bu restorasyonlar varsa sonrasında renk uyumu için ayrıca planlama gerekebilir.",
        ],
      },
      {
        title: "Renk değişimi kalıcı mıdır?",
        paragraphs: [
          "Beyazlatma sonucu kişiden kişiye değişir ve ömür boyu sabit kalmaz. Çay, kahve, tütün ürünleri ve renk verici gıdalar zaman içinde yeniden renklenmeye katkıda bulunabilir.",
          "Düzenli ağız bakımı, profesyonel kontroller ve hekim önerisine uygun yenileme uygulamaları rengin korunmasına yardımcı olabilir. Kontrolsüz ve sık ürün kullanımı önerilmez.",
        ],
      },
    ],
    suitability: [
      "Doğal diş renginden memnun olmayan yetişkinler",
      "Çay, kahve veya yaşa bağlı renklenmesi bulunan kişiler",
      "Ağız ve diş eti sağlığı işlem için uygun olan kişiler",
      "Beyazlatmanın sınırları ve olası hassasiyet hakkında bilgilendirilen kişiler",
    ],
    process: [
      "Ağız-diş muayenesi ve başlangıç renginin kaydedilmesi",
      "Gerekliyse temizlik, çürük veya diş eti tedavilerinin tamamlanması",
      "Uygun ofis, ev tipi veya birleşik yöntemin uygulanması",
      "Hassasiyet yönetimi ve renk koruma önerilerinin paylaşılması",
    ],
    faqs: [
      {
        question: "Diş beyazlatma diş minesine zarar verir mi?",
        answer:
          "Hekim kontrolünde, uygun ürün ve sürelerle planlanan uygulamalarda amaç diş dokusunu koruyarak renk açmaktır. İşlem öncesi uygunluk muayenesi ve talimatlara uyum önemlidir.",
      },
      {
        question: "Beyazlatma hassasiyet yapar mı?",
        answer:
          "Geçici sıcak-soğuk hassasiyeti görülebilir. Başlangıç hassasiyeti, uygulama yoğunluğu ve kişisel yapı etkili olduğundan koruyucu ürün ve uygulama aralığı kişiye göre belirlenir.",
      },
      {
        question: "Kaplamalar ve dolgular beyazlar mı?",
        answer:
          "Hayır. Kompozit dolgular, porselen ve zirkonyum restorasyonlar beyazlatma ajanlarıyla renk değiştirmez; renk uyumu ayrıca değerlendirilir.",
      },
    ],
  },
  {
    slug: "gulus-tasarimi-nizip",
    name: "Gülüş Tasarımı",
    pageTitle: "Nizip Gülüş Tasarımı",
    description:
      "Nizip’te gülüş tasarımı; diş, diş eti, yüz oranları, tedavi seçenekleri ve kişiye özel planlama hakkında Dt. Burak Bozkurt’tan genel bilgiler.",
    eyebrow: "KİŞİYE ÖZEL ESTETİK PLANLAMA",
    introduction:
      "Gülüş tasarımı tek bir işlem değil; dişlerin biçimi, rengi, dizilimi, diş eti görünümü, dudak desteği ve yüz oranlarının birlikte değerlendirildiği bir planlama yaklaşımıdır. Hedef yalnızca görünüm değil, sağlıklı dokularla uyumlu ve temizlenebilir bir sonuç oluşturmaktır.",
    sections: [
      {
        title: "Gülüş tasarımı hangi kayıtlarla planlanır?",
        paragraphs: [
          "Ağız içi muayeneye ek olarak fotoğraflar, ölçüler veya dijital taramalar ve gerekli radyografiler kullanılabilir. Dişlerin kapanışı, çiğneme hareketleri ve diş eti seviyeleri değerlendirilmeden yalnızca ön görünüşe göre karar verilmez.",
          "Kişinin beğenileri, değiştirmek istediği noktalar ve korunmasını istediği doğal özellikler görüşülür. Uygun vakalarda planlanan değişiklikler geçici materyaller veya dijital görseller üzerinden önceden değerlendirilebilir.",
        ],
      },
      {
        title: "Hangi işlemler planın parçası olabilir?",
        paragraphs: [
          "Profesyonel temizlik, beyazlatma, bonding, diş eti düzenlemesi, ortodontik hareket, yaprak porselen veya kaplama gibi farklı seçenekler gündeme gelebilir. Her kişinin bütün bu işlemlere ihtiyacı yoktur.",
          "Mümkün olan en koruyucu seçeneği belirlemek için sağlam diş dokusu, diş eti sağlığı ve uzun dönem bakım koşulları dikkate alınır. Tedavi sırası biyolojik gereksinimlere göre oluşturulur.",
        ],
      },
      {
        title: "Doğal görünüm nasıl korunur?",
        paragraphs: [
          "Dişlerin birbirinin aynı yapılması yerine yüzle uyumlu oranlar, küçük doğal farklılıklar, yüzey dokusu ve renk geçişleri değerlendirilir. Beklenen sonuç, mevcut diş ve diş eti koşullarına göre kişiden kişiye değişir.",
          "Tedavi sonrası ağız bakımı, diş eti kontrolleri ve varsa sıkma alışkanlığının yönetimi görünümün ve restorasyonların korunmasına katkı sağlar.",
        ],
      },
    ],
    suitability: [
      "Diş rengi, biçimi veya diziliminden rahatsız olan kişiler",
      "Eski ön bölge restorasyonlarının yenilenmesi gereken kişiler",
      "Diş eti görünümü ile diş oranlarının birlikte değerlendirilmesini isteyen kişiler",
      "İşlev, korunabilir diş dokusu ve estetik beklentileri birlikte planlamak isteyen kişiler",
    ],
    process: [
      "Beklentilerin dinlenmesi ve kapsamlı ağız-diş muayenesi",
      "Fotoğraf, ölçü/dijital tarama ve gerekli görüntülemelerin alınması",
      "Koruyucu seçeneklerden başlayarak alternatif planların görüşülmesi",
      "Tedavilerin uygun sırayla uygulanması ve bakım programı",
    ],
    faqs: [
      {
        question: "Gülüş tasarımı herkeste diş kesimi gerektirir mi?",
        answer:
          "Hayır. Bazı kişilerde beyazlatma, bonding veya ortodonti gibi daha koruyucu işlemler yeterli olabilir. Gereken işlem mevcut klinik duruma göre belirlenir.",
      },
      {
        question: "Sonucu önceden görmek mümkün mü?",
        answer:
          "Uygun vakalarda dijital görseller veya ağızda geçici deneme uygulamaları planı anlamaya yardımcı olabilir. Bunlar yaklaşık öngörü sağlar; nihai sonuç için garanti anlamına gelmez.",
      },
      {
        question: "Gülüş tasarımı ne kadar sürer?",
        answer:
          "Süre yalnızca beyazlatma gibi kısa bir işlemden; diş eti, ortodonti ve restorasyonların birlikte yürütüldüğü daha uzun bir plana kadar değişebilir.",
      },
    ],
  },
  {
    slug: "yaprak-porselen-nizip",
    name: "Yaprak Porselen",
    pageTitle: "Nizip Yaprak Porselen (Lamine)",
    description:
      "Nizip’te yaprak porselen (lamine veneer) uygulaması, uygun vakalar, prova, yapıştırma ve bakım hakkında Dt. Burak Bozkurt’tan genel bilgiler.",
    eyebrow: "İNCE PORSELEN RESTORASYONLAR",
    introduction:
      "Yaprak porselen veya porselen lamine veneer, uygun vakalarda ön dişlerin görünen yüzeyine bağlanan ince seramik restorasyonlardır. Biçim, renk ve küçük konum sorunlarının düzenlenmesinde değerlendirilebilir; ancak her estetik beklenti için doğru seçenek değildir.",
    sections: [
      {
        title: "Yaprak porselen için uygunluk nasıl belirlenir?",
        paragraphs: [
          "Diş minesinin miktarı, mevcut dolgular, diş eti sağlığı, kapanış ilişkisi ve sıkma alışkanlığı muayenede değerlendirilir. İleri çapraşıklık, büyük madde kaybı veya etkin diş eti hastalığında önce farklı tedaviler gerekebilir.",
          "Renk değişiminin türü ve beklenen açıklık da materyal seçimini etkiler. Beyazlatma veya bonding gibi daha az girişimsel seçenekler uygun olduğunda bunlar da planlama sırasında açıklanır.",
        ],
      },
      {
        title: "Hazırlık ve yapıştırma süreci",
        paragraphs: [
          "Fotoğraf, ölçü veya dijital tarama ile dişlerin biçimi planlanır. Uygun vakalarda sonuç geçici bir deneme ile değerlendirilebilir. Diş yüzeyinden hiç aşındırma yapılmayan durumlar sınırlıdır; çoğu vakada restorasyonun taşkın olmaması için kontrollü hazırlık gerekir.",
          "Laboratuvar üretimi sonrasında renk, biçim, temaslar ve kapanış prova edilir. Onaylanan restorasyonlar uygun yüzey işlemleri ve adeziv sistemlerle dişe bağlanır.",
        ],
      },
      {
        title: "Yaprak porselen sonrası bakım",
        paragraphs: [
          "Günlük fırçalama ve diş ipi kullanımı restorasyon kenarlarının ve diş etinin sağlığı için sürdürülmelidir. Sert cisimleri dişle kırmak, tırnak yemek veya ön dişlere kontrolsüz yük bindirmek kırık riskini artırabilir.",
          "Diş sıkma öyküsü varsa gece plağı önerilebilir. Düzenli kontrollerde restorasyonların kenar uyumu, diş eti sağlığı ve kapanış ilişkileri değerlendirilir.",
        ],
      },
    ],
    suitability: [
      "Ön dişlerinde sınırlı biçim veya boyut düzenlemesi gereken kişiler",
      "Uygun diş ve diş eti koşullarında kalıcı renklenmesi bulunan kişiler",
      "Küçük aralık veya konum değişiklikleri için seçenek arayan kişiler",
      "Yeterli mine dokusu ve uygun kapanış ilişkisi bulunan kişiler",
    ],
    process: [
      "Muayene, fotoğraflar ve kapanış değerlendirmesi",
      "Alternatiflerle birlikte biçim ve renk planlaması",
      "Kontrollü diş hazırlığı, ölçü/dijital tarama ve geçici dönem",
      "Prova, adeziv yapıştırma ve düzenli kontrol önerileri",
    ],
    faqs: [
      {
        question: "Yaprak porselen için dişler kesilir mi?",
        answer:
          "Hazırlık miktarı vakaya göre değişir. Bazı uygun dişlerde çok sınırlı aşındırma yeterli olabilir; hiç aşındırmasız uygulama ise her vaka için uygun değildir.",
      },
      {
        question: "Yaprak porselen düşer veya kırılır mı?",
        answer:
          "Uygun planlama ve bağlama dayanıklılığı destekler; ancak hiçbir restorasyon kırılmaz değildir. Kapanış, sıkma alışkanlığı, travma ve kullanım biçimi riski etkiler.",
      },
      {
        question: "Yaprak porselen renk değiştirir mi?",
        answer:
          "Porselen yüzeyler renklenmeye karşı dirençlidir. Bununla birlikte kenarlardaki doğal diş dokusu ve diş eti görünümü ağız bakımından etkilenebilir.",
      },
    ],
  },
];

export function getTreatment(slug: string) {
  return TREATMENTS.find((treatment) => treatment.slug === slug);
}
