/* ==========================================================================
   i18n — Türkçe / English
   Uygulama arayüz metinleri. İçerik metinleri (ESG standartları, program
   adları, form etiketleri) kendi veri dosyalarında {tr, en} olarak tutulur.
   ========================================================================== */

window.I18N = (function () {
  "use strict";

  var STRINGS = {
    tr: {
      "app.title": "Kalite Güvencesi Ajansı Başvuru Sistemi",
      "app.subtitle": "YÖKAK · Yetkilendirme ve Tanınma",
      "app.org": "Yükseköğretim Kalite Kurulu",

      "header.application": "Başvuru",
      "header.noType": "Başvuru türü seçilmedi",
      "header.lang": "Dil",
      "header.theme": "Tema",
      "header.themeLight": "Açık tema",
      "header.themeDark": "Koyu tema",
      "header.save": "Kaydet",
      "header.export": "Dışa aktar",
      "header.import": "İçe aktar",
      "header.reset": "Sıfırla",
      "header.print": "Yazdır",

      "save.saved": "Kaydedildi",
      "save.saving": "Kaydediliyor…",
      "save.never": "Henüz kaydedilmedi",
      "save.at": "Son kayıt",

      "nav.steps": "Adımlar",
      "nav.progress": "Tamamlanma",
      "nav.next": "Sonraki adım",
      "nav.prev": "Önceki adım",
      "nav.submit": "Başvuruyu Gönder",
      "nav.review": "Önizleme",

      "summary.title": "Başvuru Özeti",
      "summary.type": "Başvuru türü",
      "summary.agency": "Ajans",
      "summary.programmes": "Program",
      "summary.completed": "Tamamlanan",
      "summary.required": "Zorunlu alan",
      "summary.evidence": "Kanıt",
      "summary.evidenceLoose": "{n} tasnif dışı",
      "summary.evidenceLooseHint":
        "Hiçbir ESG standardına bağlanmamış kanıtlar. Koleksiyonda dururlar ama ESG adımlarına girmezler.",
      "summary.missing": "Eksik",

      "field.required": "zorunlu",
      "field.optional": "isteğe bağlı",
      "field.selectPlaceholder": "Seçiniz…",
      "field.chars": "karakter",
      "field.words": "kelime",
      "field.min": "en az",
      "field.max": "en fazla",

      "validate.required": "Bu alan zorunludur.",
      "validate.email": "Geçerli bir e-posta adresi giriniz.",
      "validate.url": "Geçerli bir adres giriniz (https:// ile başlamalı).",
      "validate.minLength": "En az {n} karakter giriniz.",
      "validate.maxLength": "En fazla {n} karakter girebilirsiniz.",
      "validate.minWords": "En az {n} kelime yazınız.",
      "validate.maxWords": "En fazla {n} kelime yazabilirsiniz.",
      "validate.pattern": "Girdiğiniz değer beklenen biçimde değil.",
      "validate.minItems": "En az {n} kayıt eklemelisiniz.",
      "validate.number": "Geçerli bir sayı giriniz.",
      "validate.year": "Geçerli bir yıl giriniz (1900–2100).",
      "validate.summary": "{n} alan düzeltilmeli",
      "validate.requireOneOf": "Dosya veya bağlantıdan en az birini sağlayınız.",
      "validate.stepIncomplete": "Bu adımda eksik veya hatalı alanlar var.",

      "repeater.add": "Ekle",
      "repeater.remove": "Kaldır",
      "repeater.empty": "Henüz kayıt eklenmedi.",
      "repeater.item": "Kayıt",
      "ysp.search": "Ölçüt ara (kod veya metin)",
      "ysp.none": "Henüz YÖKAK Program Akreditasyonu Ölçütü seçilmedi.",
      "ysp.open": "YÖKAK Program Akreditasyonu Ölçütü seç ({n} seçili)",
      "ysp.close": "Listeyi kapat",
      "ysp.noMatch": "Aramayla eşleşen ölçüt yok.",
      "cmap.intro": "Ölçütleriniz ile YÖKAK Program Akreditasyonu Ölçütleri arasındaki eşleme iki yönlü gösterilir. Soldaki bir ölçüte tıklayarak karşıladığı YÖKAK Program Akreditasyonu Ölçütlerini, sağdaki bir YÖKAK ölçütüne tıklayarak onu karşılayan ölçütlerinizi görebilirsiniz.",
      "cmap.statLeaves": "ölçütünüz eşlendi",
      "cmap.statYokak": "YÖKAK Program Akreditasyonu Ölçütü kapsanıyor",
      "cmap.statEsg": "ESG 1 standardı kapsanıyor",
      "cmap.empty": "Eşleme görünümü, yukarıda genel ölçüt ekledikçe dolar.",
      "cmap.filter": "Görünüm süzgeci",
      "cmap.all": "Tüm eşlemeler",
      "cmap.gaps": "Yalnızca boşluklar",
      "cmap.hint": "Bir öğeye tıklayın; Esc seçimi temizler.",
      "cmap.clear": "Seçimi temizle",
      "cmap.agency": "Genel ölçütleriniz",
      "cmap.yokak": "YÖKAK Program Akreditasyonu Ölçütleri",
      "cmap.unmapped": "Eşleme yok",
      "cmap.coversY": "Karşıladığı YÖKAK Program Akreditasyonu Ölçütleri",
      "cmap.coveredBy": "Bunu karşılayan ölçütleriniz",
      "cmap.noneY": "Bu ölçüt henüz hiçbir YÖKAK Program Akreditasyonu Ölçütüyle eşlenmedi.",
      "cmap.noneA": "Bu YÖKAK Program Akreditasyonu Ölçütünü karşılayan bir ölçütünüz yok.",

      "programme.search": "Program ara…",
      "programme.allLevels": "Tümü",
      "programme.selected": "seçili program",
      "programme.selectAll": "Tümünü seç",
      "programme.clearAll": "Temizle",
      "programme.none": "Bu alanda eşleşen program yok.",
      "programme.levelEmpty":
        "Bu öğretim düzeyi için program listesi henüz tanımlanmamıştır.",
      "programme.criteriaFor": "Programa özel ölçütler",
      "programme.generalTitle": "Genel Ölçütler",
      "programme.specificTitle": "Programa Özel Ölçütler",
      "programme.noSelection":
        "Ölçüt girebilmek için önce yukarıdan en az bir program seçiniz.",
      "programme.areaCount": "program",

      "evidence.accessHint":
        "Kanıta erişilebilmesi için bağlantı veya dosyadan en az biri verilmelidir; ikisi birden de eklenebilir.",
      "evidence.accessRequired": "Bağlantı veya dosyadan en az birini sağlayınız.",
      "evidence.cancel": "Vazgeç",
      "evidence.deleteTitle": "Kanıtı kaldır",
      "evidence.deleteLeadSingle":
        "Bu kanıt yalnızca {code} tasnifinde yer alıyor. Tasniften çıkarırsanız kanıt koleksiyonda Tasnif dışı olarak kalır.",
      "evidence.deleteLeadLinked":
        "Bu kanıt {code} dışında şu tasniflerde de yer alıyor: {list}. Tasniften çıkarmak yalnızca {code} bağını kaldırır; silmek kanıtı hepsinden düşürür.",
      "evidence.deleteLeadLoose":
        "Bu kanıt hiçbir ESG tasnifine bağlı değil. Silmek kanıtı koleksiyondan tamamen kaldırır.",
      "evidence.detachOnly": "Yalnızca {code} tasnifinden çıkar",
      "evidence.deleteAll": "Kanıtı tamamen sil",
      "evidence.edit": "Düzenle",
      "evidence.goToSource": "Girildiği adıma git",
      "evidence.sourceBadge": "Form adımından",
      "evidence.sourceNote":
        "Bu belgeler formun kendi adımlarında girilir; burada yalnızca listelenir. Değiştirmek için girildiği adıma gidiniz.",
      "evidence.editTitle": "Kanıtı düzenle",
      "evidence.itemsSuffix": "kanıt",
      "evidence.linkedTo": "Bu kanıt şu tasniflerde de yer alıyor: {list}",
      "evidence.newTitle": "Yeni kanıt",
      "evidence.otherFolder": "Tasnif dışı",
      "evidence.save": "Kaydet",
      "evidence.add": "Kanıt ekle",
      "evidence.addNew": "Yeni kanıt ekle",
      "evidence.addNewNote":
        "Eklediğiniz kanıt Belgeler bölümündeki koleksiyona da yazılır ve bu standarda bağlanır.",
      "evidence.addFile": "Dosya yükle",
      "evidence.clearFile": "Dosyayı kaldır",
      "evidence.createAndAttach": "Ekle ve bu standarda bağla",
      "evidence.detach": "Bu standarttan çıkar",
      "evidence.empty": "Henüz kanıt eklenmedi. Başvurunuzda kullanacağınız belgeleri buraya yükleyiniz.",
      "evidence.file": "Dosya",
      "evidence.link": "Bağlantıyı aç",
      "evidence.name": "Kanıt adı",
      "evidence.nameRequired": "Kanıt adı zorunludur.",
      "evidence.namePlaceholder": "ör. Değerlendirici Eğitim Yönergesi",
      "evidence.noAccess": "Bağlantı veya dosya eklenmedi",
      "evidence.noneForStandard": "Bu standarda henüz kanıt bağlanmadı.",
      "evidence.note": "Açıklama",
      "evidence.notePlaceholder": "ör. Md. 12, s. 4",
      "evidence.other": "Tasnif dışı",
      "evidence.otherGroup": "Sınıflandırma dışı",
      "evidence.pickFromLibrary": "Koleksiyondan seç",
      "evidence.remove": "Kanıtı sil",
      "evidence.replaceFile": "Dosyayı değiştir",
      "evidence.tagsHint":
        "Kanıtın hangi ESG standartlarını desteklediğini işaretleyiniz; kanıt o standartların adımlarına kendiliğinden yerleşir.",
      "evidence.tagsLabel": "Bu kanıt hangi standartları destekliyor?",
      "evidence.untagged": "etiketsiz",
      "evidence.url": "Bağlantı (URL)",
      "evidence.unnamed": "(adsız kanıt)",
      "evidence.migrated": "Önceki biçimdeki {n} kanıt koleksiyona taşındı.",

      "esg.standard": "Standart",
      "esg.guidance": "Rehber ilkeler",
      "esg.practice": "Ajansın uygulaması",
      "esg.evidence": "Kanıtlar",
      "esg.compliance": "Öz değerlendirme",
      "esg.coverage": "Kapsama biçimi",
      "evidence.suggestedTitle": "Önerilen kanıtlar",
      "evidence.suggestedHint":
        "Bu standart için sunulması önerilen kanıtlar. Liste bağlayıcı değildir; bilgilendirme amaçlıdır.",
      "esg1.mappedCriteria": "Bu standarda eşlenen genel ölçütleriniz",
      "esg1.noMapped":
        "Genel ölçütlerinizden hiçbiri bu standarda eşlenmemiş. ESG 2.1 bütüncül kapsama beklediğinden, bu standardın nasıl karşılandığını aşağıda açıklamanız gerekir.",

      "review.title": "Başvuru Önizlemesi",
      "review.empty": "— boş —",
      "review.download": "JSON olarak indir",
      "review.print": "Yazdır / PDF",

      "toast.saved": "Başvuru kaydedildi.",
      "toast.exported": "Başvuru dosyası indirildi.",
      "toast.imported": "Başvuru içe aktarıldı.",
      "toast.importError": "Dosya okunamadı. Geçerli bir başvuru dosyası seçiniz.",
      "toast.reset": "Form sıfırlandı.",
      "toast.stepBlocked": "Devam etmeden önce eksik alanları tamamlayınız.",
      "toast.submitted": "Başvuru tamamlandı. Dosyayı indirip YÖKAK'a iletiniz.",

      "type.yetkilendirme": "Yetkilendirme",
      "type.taninma": "Tanınma",

      "done.title": "Başvurunuz tamamlandı",
      "done.lead":
        "Başvurunuz için bir başvuru numarası oluşturuldu. Bu numarayı saklayınız; " +
        "YÖKAK ile yapacağınız tüm yazışmalarda kullanılacaktır.",
      "done.appNo": "Başvuru numarası",
      "done.copy": "Numarayı kopyala",
      "done.copied": "Başvuru numarası kopyalandı.",
      "done.fromMis": "MİS ön başvuru kaydı: {id}",
      "done.keepNote":
        "Başvurunuz yalnızca bu tarayıcıda saklanmaktadır. Kaydınızın kaybolmaması " +
        "için başvuru örneğini dışa aktarıp güvenli bir yerde saklayınız.",
      "done.export": "Başvuru örneğini dışa aktar",
      "done.exported": "Başvuru örneği indirildi.",
      "done.email": "E-postama gönder",
      "done.emailTarget":
        "E-posta, başvuruda belirttiğiniz {email} adresine hazırlanır. " +
        "Dışa aktardığınız dosyayı e-postaya eklemeyi unutmayınız.",
      "done.close": "Kapat",
      "done.mailSubject": "YÖKAK Kalite Güvencesi Ajansı Başvurusu — {no}",
      "done.mailGreeting": "Başvurunuz tamamlanmıştır. Özeti aşağıdadır.",
      "done.mailAgency": "Kuruluş",
      "done.mailType": "Başvuru türü",
      "done.mailDate": "Tamamlanma tarihi",
      "done.mailAttachNote":
        "Not: Başvurunun tam örneğini içeren JSON dosyasını bu e-postaya ekleyiniz.",

      "mis.applied": "MİS ön başvurusundan {n} alan dolduruldu.",
      "mis.keptExisting": "{n} alan zaten dolu olduğu için korundu.",
      "mis.invalid": "MİS ön başvuru verisi okunamadı: {reason}",

      "confirm.resetTitle": "Formu sıfırla",
      "confirm.resetBody":
        "Girilen tüm veriler silinecek. Bu işlem geri alınamaz. Devam etmek istiyor musunuz?",
      "confirm.cancel": "Vazgeç",
      "confirm.confirm": "Evet, sıfırla",

      "carried.badge": "Devralındı",
      "carried.title": "Bu bölüm önceki başvurunuzdan devralınır",
      "carried.body":
        "Kapsam genişletme başvurusunda bu bölümü yeniden doldurmanız gerekmez; bilgiler yürürlükteki başvurunuzdan gelir. Değişen bir husus varsa güncelleyiniz. Önceki başvurunuz yüklü değilse üst çubuktaki İçe aktar ile ekleyiniz.",
      "exempt.badge": "Muaf",
      "exempt.title": "Bu bölüm muaf tutulmuştur",
      "exempt.body":
        "EQAR'a kayıtlı bir ajans ({agency}) tarafından yapılan dış değerlendirme raporunu sunduğunuz için bu bölümü doldurmanız zorunlu değildir. İsterseniz yine de doldurabilirsiniz; alanlar tamamlanma oranına dâhil edilmez.",

      "a11y.skip": "Ana içeriğe geç",
      "a11y.tabs": "Başvuru bölümleri",
      "a11y.steps": "Bölüm adımları",
      "a11y.remove": "Kaydı kaldır",
    },

    en: {
      "app.title": "Quality Assurance Agency Application System",
      "app.subtitle": "YÖKAK · Authorisation & Recognition",
      "app.org": "Higher Education Quality Council of Türkiye",

      "header.application": "Application",
      "header.noType": "No application type selected",
      "header.lang": "Language",
      "header.theme": "Theme",
      "header.themeLight": "Light theme",
      "header.themeDark": "Dark theme",
      "header.save": "Save",
      "header.export": "Export",
      "header.import": "Import",
      "header.reset": "Reset",
      "header.print": "Print",

      "save.saved": "Saved",
      "save.saving": "Saving…",
      "save.never": "Not saved yet",
      "save.at": "Last saved",

      "nav.steps": "Steps",
      "nav.progress": "Completion",
      "nav.next": "Next step",
      "nav.prev": "Previous step",
      "nav.submit": "Submit application",
      "nav.review": "Review",

      "summary.title": "Application summary",
      "summary.type": "Application type",
      "summary.agency": "Agency",
      "summary.programmes": "Programmes",
      "summary.completed": "Completed",
      "summary.required": "Required fields",
      "summary.evidence": "Evidence",
      "summary.evidenceLoose": "{n} unclassified",
      "summary.evidenceLooseHint":
        "Evidence not linked to any ESG standard. It stays in the collection but does not appear in the ESG steps.",
      "summary.missing": "Missing",

      "field.required": "required",
      "field.optional": "optional",
      "field.selectPlaceholder": "Select…",
      "field.chars": "characters",
      "field.words": "words",
      "field.min": "min",
      "field.max": "max",

      "validate.required": "This field is required.",
      "validate.email": "Enter a valid e-mail address.",
      "validate.url": "Enter a valid address (must start with https://).",
      "validate.minLength": "Enter at least {n} characters.",
      "validate.maxLength": "Enter no more than {n} characters.",
      "validate.minWords": "Write at least {n} words.",
      "validate.maxWords": "Write no more than {n} words.",
      "validate.pattern": "The value is not in the expected format.",
      "validate.minItems": "Add at least {n} entries.",
      "validate.number": "Enter a valid number.",
      "validate.year": "Enter a valid year (1900–2100).",
      "validate.summary": "{n} field(s) need attention",
      "validate.requireOneOf": "Provide at least a file or a link.",
      "validate.stepIncomplete": "This step has missing or invalid fields.",

      "repeater.add": "Add",
      "repeater.remove": "Remove",
      "repeater.empty": "No entries added yet.",
      "repeater.item": "Entry",
      "ysp.search": "Search criteria (code or text)",
      "ysp.none": "No YÖKAK Programme Accreditation Criterion selected yet.",
      "ysp.open": "Select YÖKAK Programme Accreditation Criteria ({n} selected)",
      "ysp.close": "Close list",
      "ysp.noMatch": "No criterion matches your search.",
      "cmap.intro": "The mapping between your criteria and the YÖKAK Programme Accreditation Criteria is shown in both directions. Click a criterion on the left to see the YÖKAK Programme Accreditation Criteria it addresses, or a YÖKAK criterion on the right to see which of your criteria address it. The YÖKAK Programme Accreditation Criteria are published in Turkish only.",
      "cmap.statLeaves": "of your criteria mapped",
      "cmap.statYokak": "YÖKAK Programme Accreditation Criteria covered",
      "cmap.statEsg": "ESG 1 standards covered",
      "cmap.empty": "The mapping view fills in as you add general criteria above.",
      "cmap.filter": "View filter",
      "cmap.all": "All mappings",
      "cmap.gaps": "Gaps only",
      "cmap.hint": "Click an item; Esc clears the selection.",
      "cmap.clear": "Clear selection",
      "cmap.agency": "Your general criteria",
      "cmap.yokak": "YÖKAK Programme Accreditation Criteria",
      "cmap.unmapped": "Not mapped",
      "cmap.coversY": "YÖKAK Programme Accreditation Criteria addressed",
      "cmap.coveredBy": "Your criteria addressing it",
      "cmap.noneY": "This criterion is not yet mapped to any YÖKAK Programme Accreditation Criterion.",
      "cmap.noneA": "None of your criteria addresses this YÖKAK Programme Accreditation Criterion.",

      "programme.search": "Search programmes…",
      "programme.allLevels": "All levels",
      "programme.selected": "programmes selected",
      "programme.selectAll": "Select all",
      "programme.clearAll": "Clear",
      "programme.none": "No matching programmes in this field.",
      "programme.levelEmpty":
        "The programme list for this degree level has not been defined yet.",
      "programme.criteriaFor": "Programme-specific criteria",
      "programme.generalTitle": "General criteria",
      "programme.specificTitle": "Programme-specific criteria",
      "programme.noSelection":
        "Select at least one programme above before entering criteria.",
      "programme.areaCount": "programmes",

      "evidence.accessHint":
        "To make the evidence reachable, provide a link or a file — you may add both.",
      "evidence.accessRequired": "Provide at least a link or a file.",
      "evidence.cancel": "Cancel",
      "evidence.deleteTitle": "Remove evidence",
      "evidence.deleteLeadSingle":
        "This evidence appears only under {code}. Detaching it leaves the evidence in the library as Unclassified.",
      "evidence.deleteLeadLinked":
        "Besides {code}, this evidence also appears under: {list}. Detaching removes only the {code} link; deleting removes it from all of them.",
      "evidence.deleteLeadLoose":
        "This evidence is not attached to any ESG classification. Deleting removes it from the library entirely.",
      "evidence.detachOnly": "Detach from {code} only",
      "evidence.deleteAll": "Delete the evidence entirely",
      "evidence.edit": "Edit",
      "evidence.goToSource": "Go to the step",
      "evidence.sourceBadge": "From a form step",
      "evidence.sourceNote":
        "These documents are entered in their own form steps and only listed here. Go to that step to change them.",
      "evidence.editTitle": "Edit evidence",
      "evidence.itemsSuffix": "items",
      "evidence.linkedTo": "This evidence also appears under: {list}",
      "evidence.newTitle": "New evidence",
      "evidence.otherFolder": "Unclassified",
      "evidence.save": "Save",
      "evidence.add": "Add evidence",
      "evidence.addNew": "Add new evidence",
      "evidence.addNewNote":
        "Anything you add is also written to the library in the Documents section and attached to this standard.",
      "evidence.addFile": "Upload file",
      "evidence.clearFile": "Remove file",
      "evidence.createAndAttach": "Add and attach to this standard",
      "evidence.detach": "Detach from this standard",
      "evidence.empty": "No evidence yet. Upload the documents you will use in your application here.",
      "evidence.file": "File",
      "evidence.link": "Open link",
      "evidence.name": "Evidence name",
      "evidence.nameRequired": "The evidence name is required.",
      "evidence.namePlaceholder": "e.g. Reviewer Training Regulation",
      "evidence.noAccess": "No link or file provided",
      "evidence.noneForStandard": "No evidence attached to this standard yet.",
      "evidence.note": "Note",
      "evidence.notePlaceholder": "e.g. Art. 12, p. 4",
      "evidence.other": "Unclassified",
      "evidence.otherGroup": "Outside the classification",
      "evidence.pickFromLibrary": "Choose from the library",
      "evidence.remove": "Delete evidence",
      "evidence.replaceFile": "Replace file",
      "evidence.tagsHint":
        "Tick the ESG standards this evidence supports; it will then appear automatically in those steps.",
      "evidence.tagsLabel": "Which standards does this evidence support?",
      "evidence.untagged": "untagged",
      "evidence.url": "Link (URL)",
      "evidence.unnamed": "(unnamed evidence)",
      "evidence.migrated": "{n} evidence items from the previous format were moved into the library.",

      "esg.standard": "Standard",
      "esg.guidance": "Guidelines",
      "esg.practice": "The agency's practice",
      "esg.evidence": "Evidence",
      "esg.compliance": "Self-assessment",
      "esg.coverage": "How it is covered",
      "evidence.suggestedTitle": "Suggested evidence",
      "evidence.suggestedHint":
        "Evidence suggested for this standard. The list is indicative and provided for guidance only.",
      "esg1.mappedCriteria": "Your general criteria mapped to this standard",
      "esg1.noMapped":
        "None of your general criteria is mapped to this standard. As ESG 2.1 expects holistic coverage, explain below how this standard is addressed.",

      "review.title": "Application preview",
      "review.empty": "— empty —",
      "review.download": "Download as JSON",
      "review.print": "Print / PDF",

      "toast.saved": "Application saved.",
      "toast.exported": "Application file downloaded.",
      "toast.imported": "Application imported.",
      "toast.importError": "Could not read the file. Select a valid application file.",
      "toast.reset": "Form has been reset.",
      "toast.stepBlocked": "Complete the missing fields before continuing.",
      "toast.submitted":
        "Application complete. Download the file and submit it to YÖKAK.",

      "type.yetkilendirme": "Authorisation",
      "type.taninma": "Recognition",

      "done.title": "Your application is complete",
      "done.lead":
        "An application number has been generated. Keep it — it will be used in " +
        "all correspondence with YÖKAK.",
      "done.appNo": "Application number",
      "done.copy": "Copy the number",
      "done.copied": "Application number copied.",
      "done.fromMis": "MİS pre-application record: {id}",
      "done.keepNote":
        "Your application is stored only in this browser. Export a copy and keep " +
        "it somewhere safe so your record is not lost.",
      "done.export": "Export a copy of the application",
      "done.exported": "Copy of the application downloaded.",
      "done.email": "Send to my e-mail",
      "done.emailTarget":
        "The e-mail is prepared for {email}, the address given in your application. " +
        "Remember to attach the file you exported.",
      "done.close": "Close",
      "done.mailSubject": "YÖKAK Quality Assurance Agency Application — {no}",
      "done.mailGreeting": "Your application is complete. A summary follows.",
      "done.mailAgency": "Organisation",
      "done.mailType": "Application type",
      "done.mailDate": "Completed on",
      "done.mailAttachNote":
        "Note: attach the JSON file containing the full copy of the application to this e-mail.",

      "mis.applied": "{n} fields were filled from the MİS pre-application.",
      "mis.keptExisting": "{n} fields already had values and were kept.",
      "mis.invalid": "The MİS pre-application data could not be read: {reason}",

      "confirm.resetTitle": "Reset form",
      "confirm.resetBody":
        "All entered data will be deleted. This cannot be undone. Continue?",
      "confirm.cancel": "Cancel",
      "confirm.confirm": "Yes, reset",

      "carried.badge": "Carried over",
      "carried.title": "This section is carried over from your previous application",
      "carried.body":
        "In a scope extension application you do not need to complete this section again; the information comes from your application in force. Update it if anything has changed. If your previous application is not loaded, add it using Import in the top bar.",
      "exempt.badge": "Exempt",
      "exempt.title": "This section is exempted",
      "exempt.body":
        "Because you submitted an external review report by an EQAR-registered agency ({agency}), completing this section is not required. You may still fill it in; its fields are excluded from the completion rate.",

      "a11y.skip": "Skip to main content",
      "a11y.tabs": "Application sections",
      "a11y.steps": "Section steps",
      "a11y.remove": "Remove entry",
    },
  };

  var current = "tr";
  var listeners = [];

  /* ==================================================================
     {ajans} imi — kuruluşun kısaltmasıyla değişen metinler
     ==================================================================
     Yardım metinlerinde kuruluşun kendisinden söz edilen yerler, kullanıcı
     Kısaltma alanını doldurduğunda o kısaltmayla anılır:

       "{Ajans:in} bu standarda ilişkin uygulaması"
         kısaltma yokken  → "Ajansın bu standarda ilişkin uygulaması"
         MÜDEK girilince  → "MÜDEK'in bu standarda ilişkin uygulaması"

     İm yalnızca başvuru sahibi kuruluşu anlatan cümlelere konur. Başka
     ajanslardan söz eden metinler (ESG standart metinleri, EQAR'a kayıtlı
     değerlendirici ajans) imsizdir ve olduğu gibi kalır.

     Hâller: {ajans} yalın · :in tamlayan · :e yönelme · :i belirtme
             :de bulunma · :den ayrılma. İngilizcede yalnızca :s (iyelik).
     Büyük harfle yazılan im ({Ajans}), kısaltma yokken cümle başına uygun
     büyük harfli karşılığı verir; kısaltma zaten büyük harflidir.

     Ek, kısaltmanın son ünlüsüne göre uyum sağlar ve kesme işaretiyle
     ayrılır (MÜDEK'in, SABAK'ın, TEPDAD'a, ODTÜ'nün). Harf harf okunan
     kısaltmalarda uyum okunuşa göre değişebilir; burada yazılış esastır.
     ================================================================== */

  var TR_UNLU = "aeıioöuü";
  var TR_SERT = "pçtkfhsş";
  /* son ünlüye göre dar (ı i u ü) ve geniş (a e) ek ünlüsü */
  var DAR = { a: "ı", "ı": "ı", e: "i", i: "i", o: "u", u: "u", "ö": "ü", "ü": "ü" };
  var GENIS = { a: "a", "ı": "a", o: "a", u: "a", e: "e", i: "e", "ö": "e", "ü": "e" };

  var TR_KARSILIK = {
    "": "ajans", in: "ajansın", e: "ajansa", i: "ajansı",
    de: "ajansta", den: "ajanstan",
  };
  var EN_KARSILIK = { "": "the agency", s: "the agency's" };

  function trKucuk(s) {
    return s.replace(/I/g, "ı").replace(/İ/g, "i").toLowerCase();
  }

  function sonUnlu(s) {
    var k = trKucuk(s);
    for (var i = k.length - 1; i >= 0; i--) {
      if (TR_UNLU.indexOf(k.charAt(i)) !== -1) return k.charAt(i);
    }
    return "a"; // ünlüsüz kısaltma (ör. TRT) — kalın sayılır
  }

  function trEk(kisa, hal) {
    if (!hal) return "";
    var k = trKucuk(kisa);
    var son = k.charAt(k.length - 1);
    var unluBitisi = TR_UNLU.indexOf(son) !== -1;
    var u = sonUnlu(kisa);
    var d = TR_SERT.indexOf(son) !== -1 ? "t" : "d";
    if (hal === "in") return "'" + (unluBitisi ? "n" : "") + DAR[u] + "n";
    if (hal === "e") return "'" + (unluBitisi ? "y" : "") + GENIS[u];
    if (hal === "i") return "'" + (unluBitisi ? "y" : "") + DAR[u];
    if (hal === "de") return "'" + (unluBitisi ? "d" : d) + GENIS[u];
    if (hal === "den") return "'" + (unluBitisi ? "d" : d) + GENIS[u] + "n";
    return "";
  }

  function kisaltma() {
    var S = window.Store;
    var v = S && typeof S.get === "function" ? S.get("agency.acronym", "") : "";
    return typeof v === "string" ? v.trim() : "";
  }

  function ajansImleri(metin) {
    return metin.replace(/\{(ajans|Ajans|agency|Agency)(?::([a-z]+))?\}/g,
      function (tam, im, hal) {
        var kisa = kisaltma();
        var ingilizce = im.toLowerCase() === "agency";
        hal = hal || "";
        if (kisa) {
          return ingilizce
            ? kisa + (hal === "s" ? "'s" : "")
            : kisa + trEk(kisa, hal);
        }
        var karsilik = ingilizce ? EN_KARSILIK[hal] : TR_KARSILIK[hal];
        if (karsilik === undefined) return tam; // tanınmayan hâl: ime dokunma
        return im.charAt(0) === im.charAt(0).toUpperCase()
          ? karsilik.charAt(0).toLocaleUpperCase("tr") + karsilik.slice(1)
          : karsilik;
      });
  }
  return {
    get lang() {
      return current;
    },

    /** Dili ayarla / set language */
    set: function (lang) {
      if (lang !== "tr" && lang !== "en") return;
      current = lang;
      document.documentElement.lang = lang;
      listeners.forEach(function (fn) {
        fn(lang);
      });
    },

    /** Dil değişimini dinle / subscribe to language change */
    onChange: function (fn) {
      listeners.push(fn);
    },

    /** Anahtar çevir / translate a key. t('validate.minLength', {n: 50}) */
    t: function (key, params) {
      var table = STRINGS[current] || STRINGS.tr;
      var s = table[key];
      if (s === undefined) s = (STRINGS.tr[key] !== undefined ? STRINGS.tr[key] : key);
      if (params) {
        Object.keys(params).forEach(function (k) {
          s = s.replace(new RegExp("\\{" + k + "\\}", "g"), params[k]);
        });
      }
      return s;
    },

    /**
     * {tr, en} nesnesinden geçerli dildeki değeri döndürür.
     * Düz string verilirse olduğu gibi döner.
     * Metindeki {ajans}/{agency} imleri kuruluşun kısaltmasıyla değişir.
     */
    pick: function (value) {
      if (value === null || value === undefined) return "";
      var s = typeof value === "string"
        ? value
        : value[current] !== undefined ? value[current] : value.tr || value.en || "";
      return s.indexOf("{") === -1 ? s : ajansImleri(s);
    },

    /** Test ve doğrulama için: imleri tek başına çözer. */
    ajans: ajansImleri,
  };

})();
