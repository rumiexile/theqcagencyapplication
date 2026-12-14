/* ==========================================================================
   YÖKAK Program Akreditasyon Ölçütleri — Ana Ölçütler
   YÖKAK Programme Accreditation Criteria — Main criteria
   --------------------------------------------------------------------------
   Kaynak: "program_akred_ölçütleri_Geri_Bildirim.xlsx",
           "Değerlendirme Ölçütleri" sayfası, "Ana ölçüt" sütunu.

   9 ana ölçüt, ESG 2027 (Draft 3) Bölüm 1'in 9 standardıyla birebir
   örtüşmektedir; `esg1` alanı bu karşılığı taşır.

   Alt ölçütler: "program_ulusal_ölçütler.xlsx", "Alt ölçüt" sütunu
   (9 ana ölçüt altında 56 alt ölçüt). Ajansların genel ölçütleri bu alt
   ölçütlerle eşlenir. Alt ölçüt metinleri yalnızca Türkçe yayımlanmıştır;
   İngilizce arayüzde de Türkçe metin gösterilir.
   ========================================================================== */

window.YOKAK_CRITERIA = (function () {
  "use strict";

  var main = [
    {
      code: "1",
      esg1: "1.1",
      subs: [
        { code: "1.1", tr: "Programın kalite güvencesi süreçleri kurumun stratejik karar alma ve yönetişim mekanizmalarıyla ilişkilendirilmiştir." },
        { code: "1.2", tr: "Program düzeyinde görev, yetki ve sorumluluklar tanımlıdır." },
        { code: "1.3", tr: "Öğrenciler, mezunlar, öğretim elemanları, işverenler ve ilgili dış paydaşlar kalite güvencesi ve karar süreçlerine sistematik ve etkili bir şekilde katılır." },
        { code: "1.4", tr: "Program kalite güvencesi süreçlerinin sonuçları ilgili paydaşlarla paylaşılır." },
        { code: "1.5", tr: "Programda akademik özgürlük, akademik dürüstlük, kamu sorumluluğu, ayrımcılıkla mücadele ve sosyal kapsayıcılık ilkeleri gözetilir." },
        { code: "1.6", tr: "Program kapsamındaki staj, işyeri eğitimi, uygulamalı eğitim ve benzeri öğrenme ortamları kalite güvencesi kapsamındadır (Bu alt ölçüt staj ve uygulamalı eğitimin olduğu programlar için geçerlidir)." },
      ],
      name: {
        tr: "Kalite Güvencesi Politikası ve Yönetişim",
        en: "Quality Assurance Policy and Governance",
      },
    },
    {
      code: "2",
      esg1: "1.2",
      subs: [
        { code: "2.1", tr: "Program amaçları, mezun profili ve program öğrenme çıktıları açıkça tanımlanmıştır." },
        { code: "2.2", tr: "Programın yeterlilikleri ilgili ulusal ve uluslararası yeterlilik çerçeveleriyle ilişkilendirilmiştir." },
        { code: "2.3", tr: "Dersler, öğrenme çıktıları, öğrenci iş yükü ve ölçme-değerlendirme yapısı program bütünlüğünü destekler." },
        { code: "2.4", tr: "Program tasarımı güncel, akademik, mesleki, toplumsal ve sektörel gelişmelerle ilişkilidir." },
        { code: "2.5", tr: "Program tasarımı, onayı ve gözden geçirilmesi süreçlerine öğrenciler ve ilgili paydaşlar etkili biçimde katılır." },
        { code: "2.6", tr: "Programın tasarım, onay ve güncelleme süreçleri tanımlı ve kurumsal karar mekanizmalarıyla güvence altındadır." },
        { code: "2.7", tr: "Programın güncelliği ve amacına uygunluğu periyodik olarak gözden geçirilir." },
      ],
      name: {
        tr: "Programın Tasarımı, Onayı, İzlenmesi ve Güncellenmesi",
        en: "Design, Approval, Monitoring and Updating of the Programme",
      },
    },
    {
      code: "3",
      esg1: "1.3",
      subs: [
        { code: "3.1", tr: "Program, öğrencilerin öğrenme sürecinde aktif rol almalarını destekler." },
        { code: "3.2", tr: "Program, öğrenci çeşitliliğini ve farklı öğrenme ihtiyaçlarını dikkate alır." },
        { code: "3.3", tr: "Programda kullanılan öğretim yöntemleri ve sunum biçimleri öğrenme çıktılarıyla uyumludur." },
        { code: "3.4", tr: "Program, öğrenci özerkliğini, akademik rehberlik, danışmanlık ve öğrenme sürecinde karşılıklı saygıyı destekler." },
        { code: "3.5", tr: "Ölçme-değerlendirme yöntemleri öğrenme çıktılarıyla uyumludur." },
        { code: "3.6", tr: "Ölçme-değerlendirme süreçleri şeffaf, adil, güvenilir ve tutarlı biçimde yürütülür." },
        { code: "3.7", tr: "Öğrencilere öğrenmelerini geliştirecek nitelikte geri bildirim sağlanır." },
        { code: "3.8", tr: "Öğrenci şikâyet ve itiraz süreçleri görünür, erişilebilir ve işlevseldir." },
      ],
      name: {
        tr: "Öğrenci Merkezli Öğrenme, Öğretme ve Ölçme-Değerlendirme",
        en: "Student-Centred Learning, Teaching and Assessment",
      },
    },
    {
      code: "4",
      esg1: "1.4",
      subs: [
        { code: "4.1", tr: "Programa kabul, kayıt ve yerleştirme süreçleri önceden tanımlanmış, yayımlanmış ve şeffaf biçimde yürütülür." },
        { code: "4.2", tr: "Öğrencilerin programa uyumu ve öğrenim sürecine başlangıcı desteklenir." },
        { code: "4.3", tr: "Öğrenci ilerlemesi ve akademik gelişimi tanımlı süreçlerle takip edilir." },
        { code: "4.4", tr: "Öğrenci hareketliliği, geçişler ve önceki öğrenmelerin tanınması adil ve tutarlı biçimde yürütülür." },
        { code: "4.5", tr: "Mezuniyet koşulları ve yeterliliklerin belgelendirilmesi açık ve güvenilirdir." },
        { code: "4.6", tr: "Öğrenci yaşam döngüsüne ilişkin kurallar öğrencilere açık, erişilebilir ve güncel biçimde sunulur." },
      ],
      name: {
        tr: "Öğrenci Kabulü, İlerlemesi, Tanınma ve Mezuniyet",
        en: "Student Admission, Progression, Recognition and Graduation",
      },
    },
    {
      code: "5",
      esg1: "1.5",
      subs: [
        { code: "5.1", tr: "Programın öğretim kadrosu nicelik ve nitelik bakımından programın amaçları ve öğrenme çıktılarıyla uyumludur." },
        { code: "5.2", tr: "Programın öğretim kadrosu ihtiyacının belirlenmesi ve öğretim elemanlarının görevlendirilmesi süreçleri adil, şeffaf ve tanımlı esaslara dayanır." },
        { code: "5.3", tr: "Öğretim elemanlarının eğitim-öğretim yetkinlikleri desteklenir." },
        { code: "5.4", tr: "Öğretim elemanlarının akademik, mesleki ve bilimsel gelişimi programın niteliğini destekler." },
        { code: "5.5", tr: "Öğretim elemanlarının eğitim-öğretim performansı çoklu geri bildirim kaynaklarıyla değerlendirilir." },
        { code: "5.6", tr: "Eğitim-öğretimi destekleyen idari, teknik ve uygulama personeli programın ihtiyaçlarını karşılayacak yeterliliktedir." },
        { code: "5.7", tr: "Staj, işyeri eğitimi, klinik uygulama, okul deneyimi, mesleki uygulama, saha çalışması veya benzeri süreçlerde görev alan eğiticilerin, uygulama sorumluları ve mesleki paydaşların yeterliliği güvence altındadır. (Bu alt ölçüt staj ve uygulamalı eğitimin olduğu programlar için geçerlidir.)" },
      ],
      name: {
        tr: "Öğretim Kadrosu ve Eğitim-Öğretimi Destekleyen Personel",
        en: "Teaching Staff and Staff Supporting Education",
      },
    },
    {
      code: "6",
      esg1: "1.6",
      subs: [
        { code: "6.1", tr: "Programın fiziksel, dijital ve teknolojik öğrenme altyapısı program amaçlarıyla uyumludur." },
        { code: "6.2", tr: "Programın öğrenme kaynakları yeterli, güncel ve erişilebilirdir." },
        { code: "6.3", tr: "Programın uygulamalı eğitim ortamları güvenli, yeterli ve öğrenme çıktılarıyla uyumludur. (Bu alt ölçüt uygulamalı eğitimin olduğu programlar için geçerlidir.)" },
        { code: "6.4", tr: "Öğrenci kaynakları ve destek hizmetleri öğrenci ihtiyaçlarıyla uyumludur ve öğrenciler bu hizmetlerden düzenli olarak haberdar edilir." },
        { code: "6.5", tr: "Öğrenme ortamı farklı öğrenci profilleri için erişilebilir ve kapsayıcıdır." },
        { code: "6.6", tr: "Program, öğrenci hareketliliği süreçlerini destekleyen hizmetlere sahiptir." },
      ],
      name: {
        tr: "Öğrenme Ortamı, Kaynaklar ve Öğrenci Desteği",
        en: "Learning Environment, Resources and Student Support",
      },
    },
    {
      code: "7",
      esg1: "1.7",
      subs: [
        { code: "7.1", tr: "Program düzeyinde karar alma süreçlerini destekleyen ilgili ve güvenilir veriler tanımlanmıştır." },
        { code: "7.2", tr: "Program verileri düzenli olarak toplanır, analiz edilir ve yorumlanır." },
        { code: "7.3", tr: "Öğrenci, mezun, öğretim elemanı, işveren ve dış paydaş geri bildirimleri sistematik biçimde değerlendirilir." },
        { code: "7.4", tr: "Programda veriye dayalı karar alma ve program iyileştirme mekanizmaları işletilir." },
        { code: "7.5", tr: "Alınan iyileştirme kararlarının sonuçları izlenir ve etkililiği değerlendirilir." },
        { code: "7.6", tr: "Program bilgi yönetimi süreçlerinde veri güvenliği, gizlilik ve etik ilkeler gözetilir." },
      ],
      name: {
        tr: "Bilgi Yönetimi ve Sürekli İyileştirme",
        en: "Information Management and Continuous Improvement",
      },
    },
    {
      code: "8",
      esg1: "1.8",
      subs: [
        { code: "8.1", tr: "Program bilgileri kamuoyuna açık, doğru, güncel ve erişilebilir biçimde sunulur." },
        { code: "8.2", tr: "Program amaçları, öğrenme çıktıları ve yeterlilikleri açık biçimde yayımlanır." },
        { code: "8.3", tr: "Dersler, öğretim yöntemleri, ölçme-değerlendirme ve öğrenci iş yüküne ilişkin bilgiler erişilebilirdir." },
        { code: "8.4", tr: "Öğrenme kaynakları, öğrenci destek hizmetleri ve başvuru yolları hakkında bilgi sağlanır." },
        { code: "8.5", tr: "Programın kalite güvencesi süreçleri ve temel çıktıları kamuoyuyla uygun düzeyde paylaşılır." },
        { code: "8.6", tr: "Kamuoyuna sunulan bilgiler nesnel, tutarlı ve yanıltıcı olmayan bir dille hazırlanır." },
        { code: "8.7", tr: "Kamuoyunu bilgilendirme süreçlerinin sorumlulukları ve güncelleme mekanizmaları tanımlıdır." },
      ],
      name: {
        tr: "Kamuoyunu Bilgilendirme ve Şeffaflık",
        en: "Public Information and Transparency",
      },
    },
    {
      code: "9",
      esg1: "1.9",
      subs: [
        { code: "9.1", tr: "Program, dış kalite güvencesi (kurumsal ve/veya program) ve akreditasyon süreçlerine ilişkin yükümlülüklerini tanımlar ve takip eder." },
        { code: "9.2", tr: "Program, dış değerlendirme (kurumsal ve/veya program) ve akreditasyon süreçlerine kanıta dayalı biçimde hazırlanır." },
        { code: "9.3", tr: "Dış değerlendirme (kurumsal ve/veya program) raporları, kararları ve gelişmeye açık alanlar program düzeyinde ele alınır." },
        { code: "9.4", tr: "Program, dış kalite güvencesi (kurumsal ve/veya program) süreçlerinden doğan iyileştirme eylemlerini izler. (Hakkında daha önce program veya kurum düzeyinde dış değerlendirme bulgusu bulunmayan programlar için geçerli değildir)" },
      ],
      name: {
        tr: "Dış Kalite Güvencesi (Kurumsal ve/veya Program) ve Akreditasyon Döngüsü",
        en: "External Quality Assurance (Institutional and/or Programme) and the Accreditation Cycle",
      },
    },
  ];

  /* Düz alt ölçüt dizini: kod → { code, tr, main } */
  var subIndex = {};
  var allSubs = [];
  main.forEach(function (m) {
    (m.subs || []).forEach(function (sc) {
      var rec = { code: sc.code, tr: sc.tr, main: m };
      subIndex[sc.code] = rec;
      allSubs.push(rec);
    });
  });

  return {
    main: main,

    /** Tüm alt ölçütler, sırayla / every sub-criterion, in order */
    subs: allSubs,

    /** Kod ile alt ölçüt bul (ör. "3.5") / find a sub-criterion by code */
    findSub: function (code) {
      return subIndex[String(code)] || null;
    },

    /** Kod ile ana ölçüt bul / find a main criterion by code */
    find: function (code) {
      for (var i = 0; i < main.length; i++) {
        if (main[i].code === String(code)) return main[i];
      }
      return null;
    },

    /** ESG 1 standardına karşılık gelen ana ölçüt / criterion for an ESG 1 code */
    byEsg1: function (esgCode) {
      for (var i = 0; i < main.length; i++) {
        if (main[i].esg1 === esgCode) return main[i];
      }
      return null;
    },

    /**
     * Seçim listesi seçenekleri. Etiket, ana ölçüt başlığını ve karşılık
     * geldiği ESG 1 standardını birlikte gösterir.
     */
    options: function () {
      return main.map(function (c) {
        return {
          value: c.code,
          label: {
            tr: c.code + ". " + c.name.tr + "  (ESG " + c.esg1 + ")",
            en: c.code + ". " + c.name.en + "  (ESG " + c.esg1 + ")",
          },
        };
      });
    },
  };
})();
