export interface Disease {
  id: string;
  name: string;
  nameCy: string;
  symptoms: string;
  symptomsCy: string;
  medicine: string;
  applicationType: "PURKASH" | "OQIZISH";
  dosage: string;
  dosageCy: string;
  time: string;
  timeCy: string;
}

export const WARNING_UZ =
  "⚠️ DIQQAT: Idishdagi yo'riqnomani albatta o'qing!";
export const WARNING_CY =
  "⚠️ ДИҚҚАТ: Идишдаги йўриқномани албатта ўқинг!";

export const diseasesByCrop: Record<string, Disease[]> = {
  tarvuz: [
    {
      id: "t1",
      name: "Unli shudring (Powdery Mildew)",
      nameCy: "Унли шудринг (Powdery Mildew)",
      symptoms:
        "Barg yuzasida oq un singari qoplama. Barglar sarg'ayib burishadi, hosil kamayadi.",
      symptomsCy:
        "Барг юзасида оқ ун сингари қоплама. Баргlar сарғайиб буришади, ҳосил камаяди.",
      medicine: "TOPAZ 100 EC",
      applicationType: "PURKASH",
      dosage:
        "10 ml preparatni 15–20 litr suvga qo'shib purkang. 10–12 kunda bir marta, 2–3 marta takrorlang.",
      dosageCy:
        "10 ml препаратни 15–20 литр сувга қўшиб пуркang. 10–12 кунда бир марта, 2–3 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "t2",
      name: "Downy Mildew (Peronosporoz)",
      nameCy: "Даунли милдю (Пероноспороз)",
      symptoms:
        "Barg ustida sariq-qo'ng'ir dog'lar, tagi binafsha-kulrang qoplama. Nam havoda tez tarqaladi.",
      symptomsCy:
        "Барг устида сариқ-қўнғир доғлар, тагида бинафша-кулранг қоплама. Нам ҳавода тез тарқалади.",
      medicine: "RIDOMIL GOLD MZ 68 WG",
      applicationType: "PURKASH",
      dosage:
        "25 g preparatni 15 litr suvga eritib purkang. 7–10 kunda bir marta, 3 marta takrorlang.",
      dosageCy:
        "25 g препаратни 15 литр сувга эритиб пуркang. 7–10 кунда бир марта, 3 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "t3",
      name: "Fuzarioz so'lishi",
      nameCy: "Фузариоз сўлиши",
      symptoms:
        "O'simlik to'satdan so'lib qoladi. Poya kesimida qo'ng'ir rang ko'rinadi. Ildiz chiriydi.",
      symptomsCy:
        "Ўсимлик тўсатдан сўлиб қолади. Поя кесимида қўнғир ранг кўринади. Илдиз чириди.",
      medicine: "PREVIKUR ENERGY",
      applicationType: "OQIZISH",
      dosage:
        "3 ml/litr suvga eritib, har bir tubga 0.5 litr eritma quyish. Gektariga 3–4 litr preparat.",
      dosageCy:
        "3 ml/литр сувга эритиб, ҳар бир тубга 0.5 литр эритма қуйиш. Гектарига 3–4 литр препарат.",
      time: "Soat 06:00–08:00",
      timeCy: "Соат 06:00–08:00",
    },
    {
      id: "t4",
      name: "Antraknoز (Colletotrichum)",
      nameCy: "Антракноз (Colletotrichum)",
      symptoms:
        "Barglarda yumaloq qo'ng'ir dog'lar. Meva ustida botgan yaralar hosil bo'ladi, mevachirishadi.",
      symptomsCy:
        "Барглards yumaloq qo'ng'ir dog'lar. Mева устида ботган яралар ҳосил бўлади.",
      medicine: "QUADRIS (Azoksistrobin 250 g/l)",
      applicationType: "PURKASH",
      dosage:
        "6 ml preparatni 10 litr suvga eritib purkang. 12–14 kunda bir marta, 2 marta takrorlang.",
      dosageCy:
        "6 ml препаратни 10 литр сувга эритиб пуркang. 12–14 кунда бир марта, 2 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "t5",
      name: "Alternarioz (Qora dog'lik)",
      nameCy: "Альтернариоз (Қора доғлик)",
      symptoms:
        "Barglarda qo'ng'ir-qora oval dog'lar, sariq hoshiya bilan o'ralgan. Barg qurib tushadi.",
      symptomsCy:
        "Барглarda qo'ng'ir-qora oval doğlar, sariq hoshiya bilan o'ralgan. Barг qurib tushadi.",
      medicine: "SKOR 250 EC (Difenokonazol)",
      applicationType: "PURKASH",
      dosage:
        "8 ml preparatni 15 litr suvga eritib purkang. 10–12 kunda bir marta, 2–3 marta takrorlang.",
      dosageCy:
        "8 ml препаратни 15 литр сувга эритиб пуркang. 10–12 кунда бир марта, 2–3 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "t6",
      name: "Baqterioz (Pseudomonas)",
      nameCy: "Бактериоз (Pseudomonas)",
      symptoms:
        "Barglarda moysimon, suv singari dog'lar. Keyinchalik qo'ng'irlanadi, qurib qoladi.",
      symptomsCy:
        "Barglarda moysimon, suv singari doğlar. Keyinchalik qo'ng'irlanadi, qurib qoladi.",
      medicine: "MIS SULFAT (1% Bordosskaya aralashma)",
      applicationType: "PURKASH",
      dosage:
        "100 g mis sulfat + 100 g ohak → 10 litr suvga. 7 kunda bir marta, 2–3 marta purkang.",
      dosageCy:
        "100 g mis sulfat + 100 g ohak → 10 litr suvga. 7 kunda bir marta, 2–3 marta purkang.",
      time: "Soat 06:00–08:00",
      timeCy: "Соат 06:00–08:00",
    },
    {
      id: "t7",
      name: "Mozaika virusi (CMV)",
      nameCy: "Мозаика вируси (CMV)",
      symptoms:
        "Barglarda sariq-yashil mozaika naqsh. O'sish to'xtaydi, mevalar burishib deformatsiyalanadi.",
      symptomsCy:
        "Barglarda sariq-yashil mozaika naqsh. O'sish to'xtaydi, mevalar burishib deformatsiyalanadi.",
      medicine: "AKTARA 25 WG (Tiametoksam) — vektorga qarshi",
      applicationType: "PURKASH",
      dosage:
        "4 g preparatni 20 litr suvga eritib purkang. Bit va oq kapalakka qarshi 10–12 kunda bir marta.",
      dosageCy:
        "4 g препаратни 20 литр сувга эритиб пуркang. Бит ва оқ капалакка қарши 10–12 кунда бир марта.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "t8",
      name: "O'simlik biti (Tarvuz biti, Aphid)",
      nameCy: "Ўсимлик бити (Тарвуз бити, Aphid)",
      symptoms:
        "Yosh barglar burishadi. Barg tagida mayda yashil-qora hasharotlar. Shira ajratadi, qora qurum hosil bo'ladi.",
      symptomsCy:
        "Yosh barglar burishadi. Barg tagida mayda yashil-qora hasharotlar. Shira ajratadi.",
      medicine: "KONFIDOR EXTRA 70 WG (Imidakloprid)",
      applicationType: "PURKASH",
      dosage:
        "2 g preparatni 10 litr suvga eritib purkang. 14–20 kunda bir marta, kerak bo'lsa takrorlang.",
      dosageCy:
        "2 g препаратни 10 литр сувга эритиб пуркang. 14–20 кунда бир марта, керак бўлса такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "t9",
      name: "O'rgimchak kana (Spider Mite)",
      nameCy: "Ўргимчак кана (Spider Mite)",
      symptoms:
        "Barglarda mayda sariq nuqtalar. Barg tagi nozik to'r bilan qoplangan. Barg qovjirab qoladi.",
      symptomsCy:
        "Barglarda mayda sariq nuqtalar. Barg tagi nozik to'r bilan qoplangan. Barg qovjirab qoladi.",
      medicine: "VERTIMEK 018 EC (Abamektin)",
      applicationType: "PURKASH",
      dosage:
        "10 ml preparatni 10 litr suvga eritib, barg tagini to'liq namlang. 7–10 kunda bir marta, 2 marta takrorlang.",
      dosageCy:
        "10 ml препаратни 10 литр сувга эритиб, barg tagini to'liq namlang. 7–10 кунда бир марта, 2 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "t10",
      name: "Trips (Frankliniella occidentalis)",
      nameCy: "Трипс (Frankliniella occidentalis)",
      symptoms:
        "Barglarda kumush rang dog'lar, gullarda deformatsiya. Ingichka, uzun hasharotlar ko'rinadi.",
      symptomsCy:
        "Barglarda kumush rang doğlar, gullarda deformatsiya. Ingichka, uzun hasharotlar ko'rinadi.",
      medicine: "ALFA GARD (Alfa-tsipmetrin)",
      applicationType: "PURKASH",
      dosage:
        "5 ml preparatni 10 litr suvga eritib purkang. 7–10 kunda bir marta, 2–3 marta takrorlang.",
      dosageCy:
        "5 ml препаратни 10 литр сувга эритиб пуркang. 7–10 кунда бир марта, 2–3 марта такрорланг.",
      time: "Soat 18:00 dan keyin (qorong'uda)",
      timeCy: "Соат 18:00 дан кейин (қоронғуда)",
    },
    {
      id: "t11",
      name: "Oq kapalak (Bemisia tabaci)",
      nameCy: "Оқ капалак (Bemisia tabaci)",
      symptoms:
        "Barg tagida mayda oq hasharotlar. Barg silkitilganda uchib ketadi. Barg pastga egiladi.",
      symptomsCy:
        "Barg tagida mayda oq hasharotlar. Barg silkitilganda uchib ketadi. Barg pastga egiladi.",
      medicine: "MOVENTO 150 SC (Spirotetramat)",
      applicationType: "PURKASH",
      dosage:
        "8 ml preparatni 10 litr suvga eritib purkang. 14 kunda bir marta, 2 marta takrorlang.",
      dosageCy:
        "8 ml препаратни 10 литр сувга эритиб пуrkang. 14 кунда бир марта, 2 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "t12",
      name: "Tuproq qurtlari (Wire Worm)",
      nameCy: "Тупроқ қуртлари (Wire Worm)",
      symptoms:
        "Ko'chatlar to'satdan so'lib qoladi yoki nobud bo'ladi. Ildiz va poya asosi kemirilib ketgan.",
      symptomsCy:
        "Ko'chatlar to'satdan so'lib qoladi yoki nobud bo'ladi. Ildiz va poya asosi kemirilib ketgan.",
      medicine: "FORCE 1.5 G (Teflutrin)",
      applicationType: "OQIZISH",
      dosage:
        "Ekish oldidan 5 kg/gektarga tuproqqa qo'shing. Yoki har 10 kv.m ga 50 g solish.",
      dosageCy:
        "Ekish oldidan 5 kg/gektarga tuproqqa qo'shing. Yoki har 10 kv.m ga 50 g solish.",
      time: "Soat 06:00–08:00 (ekish oldidan)",
      timeCy: "Соат 06:00–08:00 (экиш олдидан)",
    },
    {
      id: "t13",
      name: "Tarvuz chivin (Melon Fly)",
      nameCy: "Тарвуз чивин (Melon Fly)",
      symptoms:
        "Meva ustida ingichka teshiklar. Ichida qurt bor, meva chiriydi. Tushib qolgan mevalar ko'p.",
      symptomsCy:
        "Meva ustida ingichka teshiklar. Ichida qurt bor, meva chiriydi. Tushib qolgan mevalar ko'p.",
      medicine: "KARATE ZEON 050 CS (Lambda-tsigalotrin)",
      applicationType: "PURKASH",
      dosage:
        "4 ml preparatni 10 litr suvga eritib, meva atrofini purkang. 7 kunda bir marta, hosil olish oldidan 14 kun to'xtating.",
      dosageCy:
        "4 ml препаратни 10 литр сувга эритиб, meva atrofini purkang. 7 кунда бир марта, ҳосил олиш олдидан 14 кун тўхтатинг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "t14",
      name: "Ildiz chirishi (Pythium spp.)",
      nameCy: "Илдиз чириши (Pythium spp.)",
      symptoms:
        "Ildiz bo'g'zida qo'ng'ir dog'lar va yumshoqlik. O'simlik asta-sekin so'liydi. Tuproq haddan ziyod nam.",
      symptomsCy:
        "Ilдиз бўғзида қўнғир доғлар ва юмшоқлик. Ўсимлик аста-секин сўлийди. Тупроқ ҳаддан зиёд нам.",
      medicine: "PREVIKUR ENERGY (Propamocarb + Fosetyl)",
      applicationType: "OQIZISH",
      dosage:
        "3 ml/litr eritma tayyorlab, har bir tubga 0.3–0.5 litr quyish. 10–14 kunda bir marta.",
      dosageCy:
        "3 ml/litr eritma tayyorlab, har bir tubga 0.3–0.5 litr quyish. 10–14 kunda bir marta.",
      time: "Soat 07:00–09:00",
      timeCy: "Соат 07:00–09:00",
    },
    {
      id: "t15",
      name: "Qovun tunlami (Cotton Bollworm)",
      nameCy: "Қовун тунлами (Cotton Bollworm)",
      symptoms:
        "Gul va yosh mevalarda teshiklar. Kechasi faol bo'ladi. Mevalar ichidan kemirilib qoladi.",
      symptomsCy:
        "Гул ва yosh mevalarda teshiklar. Kechasi faol bo'ladi. Мевалар ичидан кемириб қолади.",
      medicine: "LEPIDOTSID BTU-202 (Bacillus thuringiensis)",
      applicationType: "PURKASH",
      dosage:
        "20–25 ml preparatni 10 litr suvga eritib purkang. 5–7 kunda bir marta, biopreparatdir — xavfsiz.",
      dosageCy:
        "20–25 ml препаратни 10 литр сувга эритиб пуркang. 5–7 кунда бир марта, биопрепаратдир — хавфсиз.",
      time: "Soat 18:00 dan keyin (qurt faol vaqtda)",
      timeCy: "Соат 18:00 дан кейин (қурт фаол вақтда)",
    },
  ],

  qovun: [
    {
      id: "q1",
      name: "Unli shudring (Powdery Mildew)",
      nameCy: "Унли шудринг (Powdery Mildew)",
      symptoms:
        "Barg yuzasida oq, un singari qoplama. Barglar qovjirab, hosil miqdori keskin kamayadi.",
      symptomsCy:
        "Барг юзасида оқ, ун сингари қоплама. Баргlar қовжираб, ҳосил миqdori keskin kamayadi.",
      medicine: "TIOVIT JET (Oltingugurt 80% WG)",
      applicationType: "PURKASH",
      dosage:
        "30–40 g preparatni 10 litr suvga eritib purkang. 7–10 kunda bir marta, 3–4 marta takrorlang.",
      dosageCy:
        "30–40 g препаратни 10 литр сувга эритиб пуркang. 7–10 кунда бир марта, 3–4 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin (havo +28°C dan past bo'lganda)",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин (ҳаво +28°C дан паст бўлганда)",
    },
    {
      id: "q2",
      name: "Downy Mildew (Peronosporoz)",
      nameCy: "Даунли милдю (Пероноспороз)",
      symptoms:
        "Barg ustida yashil-sariq burchakli dog'lar, tagida kulrang-binafsha qoplama. Nam ob-havo paytida avj oladi.",
      symptomsCy:
        "Барг устида яшил-сариқ бурчакли доғлар, тагида кулранг-бинафша қоплама. Нам об-ҳаво пайтида авж олади.",
      medicine: "ACROBAT MZ (Dimetomorf + Mankozeb)",
      applicationType: "PURKASH",
      dosage:
        "20 g preparatni 10 litr suvga eritib purkang. 7–10 kunda bir marta, 3 marta takrorlang.",
      dosageCy:
        "20 g препаратни 10 литр сувга эритиб пуркang. 7–10 кунда бир марта, 3 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "q3",
      name: "Fuzarioz so'lishi",
      nameCy: "Фузариоз сўлиши",
      symptoms:
        "O'simlik to'satdan so'lib qoladi, ildiz kesimida qo'ng'ir rangli chirishish ko'rinadi.",
      symptomsCy:
        "Ўсимлик тўсатдан сўлиб қолади, ildiz kesimida qo'ng'ir rangli chirishish ko'rinadi.",
      medicine: "PREVIKUR ENERGY (Propamocarb + Fosetyl)",
      applicationType: "OQIZISH",
      dosage:
        "3 ml/litr suvga eritib, har bir tubga 0.5 litr quyish. Ko'chat ekishdan 3–5 kun oldin ham qo'llash mumkin.",
      dosageCy:
        "3 ml/litr suvga eritib, har bir tubga 0.5 litr quyish. Ko'chat ekishdan 3–5 kun oldin ham qo'llash mumkin.",
      time: "Soat 06:00–08:00",
      timeCy: "Соат 06:00–08:00",
    },
    {
      id: "q4",
      name: "Alternarioz",
      nameCy: "Альтернариоз",
      symptoms:
        "Barglarda qo'ng'ir oval dog'lar, sariq hoshiya. Eskirgan barglardan boshlanadi, yuqoriga ko'tariladi.",
      symptomsCy:
        "Barglarda qo'ng'ir oval doğlar, sariq hoshiya. Eskirgan barglardan boshlanadi, yuqoriga ko'tariladi.",
      medicine: "ROVRAL AQUAFLO (Iprodion 500 SC)",
      applicationType: "PURKASH",
      dosage:
        "10 ml preparatni 10 litr suvga eritib purkang. 10–14 kunda bir marta, 2 marta takrorlang.",
      dosageCy:
        "10 ml препаратни 10 литр сувга эритиб пуркang. 10–14 кунда бир марта, 2 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "q5",
      name: "Baqterioz (Angular Leaf Spot)",
      nameCy: "Бактериоз (Angular Leaf Spot)",
      symptoms:
        "Barglarda to'g'ri burchakli, suv singari dog'lar. Keyin sariqlanib quriydi. Meva ustida yara hosil bo'ladi.",
      symptomsCy:
        "Barglarda to'g'ri burchakli, suv singari doğlar. Кейин sариқланиб қурийди. Мева устида яра ҳосил бўлади.",
      medicine: "MIS OKSIXLORID (Xlorokis, 77% WP)",
      applicationType: "PURKASH",
      dosage:
        "30–40 g preparatni 10 litr suvga eritib purkang. 7 kunda bir marta, 2–3 marta.",
      dosageCy:
        "30–40 g препаратни 10 литр сувга эритиб пуркang. 7 кунда бир марта, 2–3 марта.",
      time: "Soat 06:00–08:00",
      timeCy: "Соат 06:00–08:00",
    },
    {
      id: "q6",
      name: "Ildiz chirishi (Rhizoctonia)",
      nameCy: "Илдиз чириши (Rhizoctonia)",
      symptoms:
        "Ildiz bo'g'zida to'q qo'ng'ir halqasimon chirishish. Ko'chat joyida qurib qoladi.",
      symptomsCy:
        "Ilдиз бўғзида тўқ қўнғир ҳалқасимон чириш. Ko'chat joyida qurib qoladi.",
      medicine: "FUNDAZOL 50 WP (Benomil)",
      applicationType: "OQIZISH",
      dosage:
        "10 g preparatni 10 litr suvga eritib, 1 kv.m ga 2–3 litr quyish. Ekish oldidan tuproqni dezinfektsiya qiling.",
      dosageCy:
        "10 g препаратни 10 литр сувга эритиб, 1 кв.м га 2–3 литр қуйиш. Экиш олдидан тупроқни дезинфекция қилинг.",
      time: "Soat 07:00–09:00",
      timeCy: "Соат 07:00–09:00",
    },
    {
      id: "q7",
      name: "Mozaika virusi (CMV, WMV)",
      nameCy: "Мозаика вируси (CMV, WMV)",
      symptoms:
        "Barglarda sariq-yashil dag'al naqsh. Meva deformatsiyalanadi, holsiz o'sadi.",
      symptomsCy:
        "Barglarda sariq-yashil dag'al naqsh. Мева деформацияланади, ҳолсиз ўсади.",
      medicine: "AKTARA 25 WG — bit vektorini yo'qotish uchun",
      applicationType: "PURKASH",
      dosage:
        "4 g preparatni 20 litr suvga eritib purkang. 14–21 kunda bir marta, 2 marta takrorlang.",
      dosageCy:
        "4 g препаратни 20 литр сувга эритиб пуркang. 14–21 кунда бир марта, 2 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "q8",
      name: "O'simlik biti (Aphis gossypii)",
      nameCy: "Ўсимлик бити (Aphis gossypii)",
      symptoms:
        "Yosh poyalar va barglar burishadi. Barg tagida koloniyalar. Shira ajratib qora quroum hosil qiladi.",
      symptomsCy:
        "Yosh poyalar va barglar burishadi. Barg tagida koloniyalar. Shira ajratib qora qurum hosil qiladi.",
      medicine: "KONFIDOR EXTRA 70 WG (Imidakloprid)",
      applicationType: "PURKASH",
      dosage:
        "2 g preparatni 10 litr suvga eritib purkang. 14–21 kunda bir marta takrorlang.",
      dosageCy:
        "2 g препаратни 10 литр сувга эритиб пуркang. 14–21 кунда бир марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "q9",
      name: "O'rgimchak kana (Tetranychus urticae)",
      nameCy: "Ўргимчак кана (Tetranychus urticae)",
      symptoms:
        "Barglarda nuqtasimon sarg'ayish. Barg tagi nozik to'r bilan qoplangan. Issiq quruq havoda ko'payadi.",
      symptomsCy:
        "Barglarda nuqtasimon sarğayish. Barg tagi nozik to'r bilan qoplangan. Issiq quruq havoda ko'payadi.",
      medicine: "VERTIMEK 018 EC (Abamektin)",
      applicationType: "PURKASH",
      dosage:
        "10 ml preparatni 10 litr suvga eritib, barg tagiga to'liq purkang. 7–10 kunda bir marta, 2 marta.",
      dosageCy:
        "10 ml препаратни 10 литр сувга эритиб, barg tagiga to'liq purkang. 7–10 кунда бир марта, 2 марта.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "q10",
      name: "Oq kapalak (Whitefly)",
      nameCy: "Оқ капалак (Whitefly)",
      symptoms:
        "Barg tagida mayda oq hasharotlar. Barg yopishqoq bo'lib qoladi, qurum bilan qoplanadi.",
      symptomsCy:
        "Barg tagida mayda oq hasharotlar. Barg yopishqoq bo'lib qoladi, qurum bilan qoplanadi.",
      medicine: "ALFA GARD (Alfa-tsipmetrin) + MOVENTO",
      applicationType: "PURKASH",
      dosage:
        "5 ml ALFA GARD + 8 ml MOVENTO ni 15 litr suvga eritib purkang. 10–14 kunda bir marta.",
      dosageCy:
        "5 ml ALFA GARD + 8 ml MOVENTO ni 15 litr suvga eritib purkang. 10–14 kunda bir marta.",
      time: "Soat 18:00 dan keyin",
      timeCy: "Соат 18:00 дан кейин",
    },
    {
      id: "q11",
      name: "Trips (Thrips tabaci)",
      nameCy: "Трипс (Thrips tabaci)",
      symptoms:
        "Gullarda deformatsiya, barglarda kumush dog'lar. Hasharotlar juda kichik, sariq-jigarrang.",
      symptomsCy:
        "Gullarda deformatsiya, barglarda kumush doğlar. Hasharotlar juda kichik, sariq-jigarrang.",
      medicine: "KARATE ZEON 050 CS (Lambda-tsigalotrin)",
      applicationType: "PURKASH",
      dosage:
        "4 ml preparatni 10 litr suvga eritib purkang. 7 kunda bir marta, 2–3 marta takrorlang.",
      dosageCy:
        "4 ml препаратни 10 литр сувга эритиб пуркang. 7 кунда бир марта, 2–3 марта такрорланг.",
      time: "Soat 18:00 dan keyin (qorong'uda)",
      timeCy: "Соат 18:00 дан кейин (қоронғуда)",
    },
    {
      id: "q12",
      name: "Tuproq qurtlari (Agrotis spp.)",
      nameCy: "Тупроқ қуртлари (Agrotis spp.)",
      symptoms:
        "Ko'chatlar yer yuzasida kesilgan holda topiladi. Kechasi faol. Tuproqda g'ovak ko'rinadi.",
      symptomsCy:
        "Ko'chatlar yer yuzasida kesilgan holda topiladi. Kechasi faol. Tупроқда ғовак кўринади.",
      medicine: "DURSBAN 480 EC (Xlorpirifos)",
      applicationType: "OQIZISH",
      dosage:
        "20 ml preparatni 10 litr suvga eritib, 1 kv.m ga 1–2 litr quyish. Kechasi qo'llang.",
      dosageCy:
        "20 ml препаратни 10 литр сувга эритиб, 1 кв.м га 1–2 литр қуйиш. Кечаси қўлланг.",
      time: "Soat 20:00 dan keyin (kechasi)",
      timeCy: "Соат 20:00 дан кейин (кечаси)",
    },
    {
      id: "q13",
      name: "Qovun tunlami (Helicoverpa armigera)",
      nameCy: "Қовун тунлами (Helicoverpa armigera)",
      symptoms:
        "Meva va gullarda teshiklar. Kechasi faol. Qurti yashil yoki jigarrang, yirik.",
      symptomsCy:
        "Mева ва гулларда тешиклар. Кечаси фаол. Қурти яшил ёки жигарранг, йирик.",
      medicine: "MATCH 050 EC (Lufenuron) — qurti tuxumdan chiqishiga yo'l qo'ymaydi",
      applicationType: "PURKASH",
      dosage:
        "8 ml preparatni 10 litr suvga eritib purkang. 14 kunda bir marta, 2 marta takrorlang.",
      dosageCy:
        "8 ml препаратни 10 литр сувга эритиб пуркang. 14 кунда бир марта, 2 марта такрорланг.",
      time: "Soat 18:00 dan keyin",
      timeCy: "Соат 18:00 дан кейин",
    },
    {
      id: "q14",
      name: "Septorioz (Yaprog'i dog'ligi)",
      nameCy: "Септориоз (Япроғи доғлиги)",
      symptoms:
        "Barglarda kichik oq-kulrang dumaloq dog'lar, to'q hoshiya bilan. Kuchli zararlaganda barg qurib tushadi.",
      symptomsCy:
        "Barglarda kichik oq-kulrang dumaloq doğlar, to'q hoshiya bilan. Kuchli zararlaganda barg qurib tushadi.",
      medicine: "SKOR 250 EC (Difenokonazol)",
      applicationType: "PURKASH",
      dosage:
        "8 ml preparatni 15 litr suvga eritib purkang. 10–12 kunda bir marta, 2–3 marta.",
      dosageCy:
        "8 ml препаратни 15 литр сувга эритиб пуркang. 10–12 кунда бир марта, 2–3 марта.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "q15",
      name: "Koldarioz (Collar Rot)",
      nameCy: "Колдариоз (Collar Rot)",
      symptoms:
        "Poya asosi tuproq yuzasida to'q jigarrang bo'lib chiriydi. Ko'chat yiqilib tushadi.",
      symptomsCy:
        "Поя асоси тупроқ юзасида тўқ жигарранг бўлиб чириди. Ko'chat yiqilib tushadi.",
      medicine: "RIDOMIL GOLD MZ 68 WG",
      applicationType: "OQIZISH",
      dosage:
        "25 g preparatni 10 litr suvga eritib, har bir tubga 0.5 litr quyish. 10–14 kunda bir marta.",
      dosageCy:
        "25 g препаратни 10 литр сувга эритиб, ҳар бир тубга 0.5 литр қуйиш. 10–14 кунда бир марта.",
      time: "Soat 07:00–09:00",
      timeCy: "Соат 07:00–09:00",
    },
  ],

  pomidor: [
    {
      id: "p1",
      name: "Fitoftoroz (Late Blight)",
      nameCy: "Фитофтороз (Late Blight)",
      symptoms:
        "Barglarda qo'ng'ir dog'lar, barg tagi oq qoplama. Mevalar ko'kimtir-qo'ng'ir rang olib chiriydi.",
      symptomsCy:
        "Barglarda qo'ng'ir doğlar, barg tagi oq qoplama. Мевалар кўкимтир-қўнғир ранг olib chiriydi.",
      medicine: "RIDOMIL GOLD MZ 68 WG (Metalaksil-M + Mankozeb)",
      applicationType: "PURKASH",
      dosage:
        "25 g preparatni 10 litr suvga eritib purkang. 7–10 kunda bir marta, 3–4 marta takrorlang.",
      dosageCy:
        "25 g препаратни 10 литр сувга эритиб пуркang. 7–10 кунда бир марта, 3–4 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "p2",
      name: "Alternarioz (Early Blight)",
      nameCy: "Альтернариоз (Early Blight)",
      symptoms:
        "Barglarda konsentrik halqali to'q qo'ng'ir dog'lar. Pastki eskirgan barglardan boshlanadi.",
      symptomsCy:
        "Barglarda konsentrik halqali to'q qo'ng'ir doğlar. Pastki eskirgan barglardan boshlanadi.",
      medicine: "SKOR 250 EC (Difenokonazol)",
      applicationType: "PURKASH",
      dosage:
        "8 ml preparatni 15 litr suvga eritib purkang. 10–12 kunda bir marta, 2–3 marta takrorlang.",
      dosageCy:
        "8 ml препаратни 15 литр сувга эритиб пуркang. 10–12 кунда бир марта, 2–3 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "p3",
      name: "Fuzarioz so'lishi",
      nameCy: "Фузариоз сўлиши",
      symptoms:
        "Pastki barglar sarg'ayib so'lib qoladi. Poya kesimida qo'ng'ir tomirlar ko'rinadi.",
      symptomsCy:
        "Pastki barglar sarg'ayib so'lib qoladi. Поя кесимида қўнғир томирлар кўринади.",
      medicine: "PREVIKUR ENERGY",
      applicationType: "OQIZISH",
      dosage:
        "3 ml/litr eritma tayyorlab, har bir tubga 0.5 litr quyish. Kasallik ko'rinishida darhol qo'llang.",
      dosageCy:
        "3 ml/litr eritma tayyorlab, har bir tubga 0.5 litr quyish. Касаллик кўринишида дарҳол қўлланг.",
      time: "Soat 06:00–08:00",
      timeCy: "Соат 06:00–08:00",
    },
    {
      id: "p4",
      name: "Baqterioz (Clavibacter michiganensis)",
      nameCy: "Бактериоз (Clavibacter michiganensis)",
      symptoms:
        "Barglarda yog'li ko'rinishli dog'lar. Poya bo'ylab jigarrang chiziq. Meva deformatsiyalanadi.",
      symptomsCy:
        "Barglarda yog'li ko'rinishli doğlar. Поя бўйлаб жигарранг чизиқ. Мева деформацияланади.",
      medicine: "FITOLAVIN 300 (Fitobakteriomitsin)",
      applicationType: "PURKASH",
      dosage:
        "20 ml preparatni 10 litr suvga eritib purkang. 7–10 kunda bir marta, 2–3 marta.",
      dosageCy:
        "20 ml препаратни 10 литр сувга эритиб пуркang. 7–10 кунда бир марта, 2–3 марта.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "p5",
      name: "Tomato Yellow Leaf Curl Virus (TYLCV)",
      nameCy: "Томат TYLCV вируси",
      symptoms:
        "Barglar yuqoriga burishadi, sariqlanadi. O'simlik kichik va holsiz ko'rinadi.",
      symptomsCy:
        "Barglar yuqoriga burishadi, sariqlanadi. Ўсимлик kichik va holsiz ko'rinadi.",
      medicine: "AKTARA 25 WG — oq kapalak vektorga qarshi",
      applicationType: "PURKASH",
      dosage:
        "4 g preparatni 20 litr suvga eritib purkang. 14 kunda bir marta, 2–3 marta takrorlang.",
      dosageCy:
        "4 g препаратни 20 литр сувга эритиб пуркang. 14 кунда бир марта, 2–3 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "p6",
      name: "Blossom End Rot (Cho'qqi chirishi)",
      nameCy: "Blossom End Rot (Чўққи чириши)",
      symptoms:
        "Meva tagi qoraya boshlaydi. Quruq, qattiq qoraygan joy hosil bo'ladi. Kalsiy yetishmasligi.",
      symptomsCy:
        "Meva tagi qoraya boshlaydi. Quruq, qattiq qoraygan joy hosil bo'ladi. Кальций yetishmasligi.",
      medicine: "KALSIY NITRAT (Calcium Nitrate 15.5% N)",
      applicationType: "OQIZISH",
      dosage:
        "20–25 g/10 litr suvga eritib, har bir tubga 1 litr quyish. 10–14 kunda bir marta.",
      dosageCy:
        "20–25 g/10 litr suvga eritib, har bir tubga 1 litr quyish. 10–14 кунda бир марта.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "p7",
      name: "Verticillyoz so'lishi",
      nameCy: "Вертициллёз сўлиши",
      symptoms:
        "O'simlik asta-sekin so'liydi, pastki barglar sarg'ayadi. Issiq tushganda so'liydi, sovuganda tiklanadi.",
      symptomsCy:
        "Ўсимлик аста-секин сўлийди, pastki barglar sarg'ayadi. Issiq tushganda so'liydi, sovuganda tiklanadi.",
      medicine: "TRICHODERMIN (Trichoderma harzianum) — biologik",
      applicationType: "OQIZISH",
      dosage:
        "10 g preparatni 10 litr suvga eritib, har bir tubga 0.5–1 litr quyish. 2 haftada bir marta.",
      dosageCy:
        "10 g препаратни 10 литр сувга эритиб, ҳар бир тубга 0.5–1 литр қуйиш. 2 ҳафтада бир марта.",
      time: "Soat 07:00–09:00",
      timeCy: "Соат 07:00–09:00",
    },
    {
      id: "p8",
      name: "Oq kapalak (Bemisia tabaci)",
      nameCy: "Оқ капалак (Bemisia tabaci)",
      symptoms:
        "Barg tagida mayda oq hasharotlar. Barg silkitilganda uchib ketadi. Virus tarqatuvchi.",
      symptomsCy:
        "Barg tagida mayda oq hasharotlar. Barg silkitilganda uchib ketadi. Вирус тарқатувчи.",
      medicine: "MOVENTO 150 SC (Spirotetramat)",
      applicationType: "PURKASH",
      dosage:
        "8 ml preparatni 10 litr suvga eritib purkang. 14 kunda bir marta, 2 marta takrorlang.",
      dosageCy:
        "8 ml препаратни 10 литр сувга эритиб пуrkang. 14 кунда бир марта, 2 марта такрорланг.",
      time: "Soat 18:00 dan keyin",
      timeCy: "Соат 18:00 дан кейин",
    },
    {
      id: "p9",
      name: "O'rgimchak kana (Spider Mite)",
      nameCy: "Ўргимчак кана (Spider Mite)",
      symptoms:
        "Barglarda nuqtasimon sarg'ayish. Barg tagi to'r. Issiq, quruq ob-havoda tez ko'payadi.",
      symptomsCy:
        "Barglarda nuqtasimon sarğayish. Barg tagi to'r. Issiq, quruq ob-havoda tez ko'payadi.",
      medicine: "VERTIMEK 018 EC (Abamektin)",
      applicationType: "PURKASH",
      dosage:
        "10 ml preparatni 10 litr suvga eritib, barg tagiga yaxshilab purkang. 7–10 kunda bir marta.",
      dosageCy:
        "10 ml препаратни 10 литр сувга эритиб, barg tagiga yaxshilab purkang. 7–10 кунда бир марта.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "p10",
      name: "Paxta tunlami (Helicoverpa armigera)",
      nameCy: "Пахта тунлами (Helicoverpa armigera)",
      symptoms:
        "Meva ichida qurt, kirib ketgan teshik ko'rinadi. Meva chiriydi yoki tushib qoladi.",
      symptomsCy:
        "Meva ichida qurt, kirib ketgan teshik ko'rinadi. Мева чириди yoki tushib qoladi.",
      medicine: "LEPIDOTSID BTU-202 (Bacillus thuringiensis) — biologik",
      applicationType: "PURKASH",
      dosage:
        "25–30 ml preparatni 10 litr suvga eritib purkang. 5–7 kunda bir marta, 3–4 marta.",
      dosageCy:
        "25–30 ml препаратни 10 литр сувга эритиб пуrkang. 5–7 кунда бир марта, 3–4 марта.",
      time: "Soat 18:00 dan keyin (qurt faol vaqtda)",
      timeCy: "Соат 18:00 дан кейин (қурт фаол вақтда)",
    },
    {
      id: "p11",
      name: "Trips (Thrips tabaci)",
      nameCy: "Трипс (Thrips tabaci)",
      symptoms:
        "Barglarda kumush rang dog'lar. Gullarda deformatsiya. Mayda ingichka hasharotlar.",
      symptomsCy:
        "Barglarda kumush rang doğlar. Gullarda deformatsiya. Майда ингичка ҳашаротлар.",
      medicine: "ALFA GARD (Alfa-tsipmetrin 100 EC)",
      applicationType: "PURKASH",
      dosage:
        "5 ml preparatni 10 litr suvga eritib purkang. 7–10 kunda bir marta, 2–3 marta.",
      dosageCy:
        "5 ml препаратни 10 литр сувга эритиб пуркang. 7–10 кунда бир марта, 2–3 марта.",
      time: "Soat 18:00 dan keyin (qorong'uda)",
      timeCy: "Соат 18:00 дан кейин (қоронғуда)",
    },
    {
      id: "p12",
      name: "O'simlik biti (Macrosiphum euphorbiae)",
      nameCy: "Ўсимлик бити (Macrosiphum euphorbiae)",
      symptoms:
        "Yosh barglar burishadi. Poyada va bargda koloniyalar. Virusni tarqatadi.",
      symptomsCy:
        "Yosh barglar burishadi. Поя ва bargda koloniyalar. Virusni tarqatadi.",
      medicine: "KONFIDOR EXTRA 70 WG (Imidakloprid)",
      applicationType: "PURKASH",
      dosage:
        "2 g preparatni 10 litr suvga eritib purkang. 14–21 kunda bir marta takrorlang.",
      dosageCy:
        "2 g препаратни 10 литр сувга эритиб пуркang. 14–21 кунда бир марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "p13",
      name: "Septorioz (Barg dog'ligi)",
      nameCy: "Септориоз (Барг доғлиги)",
      symptoms:
        "Barglarda oq markazli, to'q jigarrang hoshiyali kichik dumaloq dog'lar. Barg qurib tushadi.",
      symptomsCy:
        "Barglarda oq markazli, to'q jigarrang hoshiyali kichik dumaloq doğlar. Barg qurib tushadi.",
      medicine: "SWITCH 62.5 WG (Tsiprodil + Fludioxonil)",
      applicationType: "PURKASH",
      dosage:
        "8 g preparatni 10 litr suvga eritib purkang. 10–14 kunda bir marta, 2 marta.",
      dosageCy:
        "8 g препаратни 10 литр сувга эритиб пуркang. 10–14 кунда бир марта, 2 марта.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "p14",
      name: "Kuchala (Nematoda — Meloidogyne)",
      nameCy: "Кучала (Нематода — Meloidogyne)",
      symptoms:
        "Ildizlarda g'o'la (gall) shakllari. O'simlik holsiz, sarg'ayib o'sadi. Hosil kamayadi.",
      symptomsCy:
        "Ildizlarda g'o'la (gall) shakllari. Ўсимлик ҳолсиз, сарғайиб ўсади. Ҳосил камаяди.",
      medicine: "RUGBY 10 G (Kadusafos) yoki NEMATOFAGIN-M",
      applicationType: "OQIZISH",
      dosage:
        "NEMATOFAGIN-M: 1 l/10 l suvga eritib, 0.5 l/tub quyish. Yoki RUGBY 10G: 5 kg/gektarga tuproqqa.",
      dosageCy:
        "NEMATOFAGIN-M: 1 l/10 l suvga eritib, 0.5 l/tub quyish. Yoki RUGBY 10G: 5 kg/гектарга тупроқга.",
      time: "Soat 06:00–08:00 (ekish oldidan yoki vegetatsiya davrida)",
      timeCy: "Соат 06:00–08:00 (экиш олдидан ёки вегетация даврида)",
    },
    {
      id: "p15",
      name: "Tuproq bitlari (Springtail — Collembola)",
      nameCy: "Тупроқ битлари (Springtail — Collembola)",
      symptoms:
        "Ildiz va poya asosida mayda kemiriqlar. Ko'chat nobud bo'ladi. Haddan ziyod namlik sharoitida ko'payadi.",
      symptomsCy:
        "Ildiz va poya asosida mayda kemiriqlar. Ko'chat nobud bo'ladi. Ҳаддан зиёд намлик sharoitida ko'payadi.",
      medicine: "DURSBAN 480 EC (Xlorpirifos)",
      applicationType: "OQIZISH",
      dosage:
        "20 ml preparatni 10 litr suvga eritib, 1 kv.m ga 1–2 litr quyish. Namlikni tartibga soling.",
      dosageCy:
        "20 ml препаратни 10 литр сувга эритиб, 1 кв.м га 1–2 литр қуйиш. Намликни тартибга солинг.",
      time: "Soat 06:00–08:00",
      timeCy: "Соат 06:00–08:00",
    },
  ],

  bodring: [
    {
      id: "b1",
      name: "Unli shudring (Powdery Mildew)",
      nameCy: "Унли шудринг (Powdery Mildew)",
      symptoms:
        "Barglarda oq un qoplama. Barglar qovjirab sariqlanadi, hosil miqdori kamayadi.",
      symptomsCy:
        "Barglarda oq un qoplama. Баргlar қовжираб сарiqlanadi, hosil miqdori kamayadi.",
      medicine: "TIOVIT JET (Oltingugurt 80% WG)",
      applicationType: "PURKASH",
      dosage:
        "30–40 g preparatni 10 litr suvga eritib purkang. 7–10 kunda bir marta, 3–4 marta.",
      dosageCy:
        "30–40 g препаратни 10 литр сувга эритиб пуrkang. 7–10 кунда бир марта, 3–4 марта.",
      time: "Soat 06:00–08:00 (havo +28°C dan past bo'lganda)",
      timeCy: "Соат 06:00–08:00 (ҳаво +28°C дан паст бўлганда)",
    },
    {
      id: "b2",
      name: "Downy Mildew (Peronosporoz)",
      nameCy: "Пероноспороз (Downy Mildew)",
      symptoms:
        "Barg ustida sariq-yashil dog'lar, tagida binafsha-kulrang qoplama. Nam havo va shudringda ko'payadi.",
      symptomsCy:
        "Barg ustida sariq-yashil doğlar, tagida binafsha-kulrang qoplama. Nam havo va shudringda ko'payadi.",
      medicine: "ACROBAT MZ WG (Dimetomorf + Mankozeb)",
      applicationType: "PURKASH",
      dosage:
        "20 g preparatni 10 litr suvga eritib purkang. 7–10 kunda bir marta, 3 marta takrorlang.",
      dosageCy:
        "20 g препаратни 10 литр сувга эритиб пуrkang. 7–10 кунда бир марта, 3 марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "b3",
      name: "Anguljar dog'lik (Baqterioz, Pseudomonas)",
      nameCy: "Ангуляр доғлик (Бактериоз, Pseudomonas)",
      symptoms:
        "Barglarda burchakli, suv singari dog'lar. Keyinchalik qo'ng'irlanadi va qurib tushadi.",
      symptomsCy:
        "Barglarda burchakli, suv singari doğlar. Keyinchalik qo'ng'irlanadi va qurib tushadi.",
      medicine: "MIS OKSIXLORID 77% WP (Xlorokis)",
      applicationType: "PURKASH",
      dosage:
        "30–40 g preparatni 10 litr suvga eritib purkang. 7 kunda bir marta, 2–3 marta.",
      dosageCy:
        "30–40 g препаратни 10 литр сувга эритиб пуrkang. 7 кунда бир марта, 2–3 марта.",
      time: "Soat 06:00–08:00",
      timeCy: "Соат 06:00–08:00",
    },
    {
      id: "b4",
      name: "Ildiz chirishi (Pythium/Fusarium)",
      nameCy: "Илдиз чириши (Pythium/Fusarium)",
      symptoms:
        "Ildiz bo'g'zida qo'ng'ir halqasimon chirishish. Ko'chat qurib qoladi. Haddan ziyod namlik sabab.",
      symptomsCy:
        "Ilдиз бўғзида qo'ng'ir halqasimon chirishish. Ko'chat qurib qoladi. Ҳаддан зиёд намлик сабаб.",
      medicine: "PREVIKUR ENERGY (Propamocarb + Fosetyl-Al)",
      applicationType: "OQIZISH",
      dosage:
        "3 ml/litr eritma tayyorlab, har bir tubga 0.3–0.5 litr quyish. 10–14 kunda bir marta.",
      dosageCy:
        "3 ml/litr eritma tayyorlab, ҳар бир тубга 0.3–0.5 литр қуйиш. 10–14 кунда бир марта.",
      time: "Soat 07:00–09:00",
      timeCy: "Соат 07:00–09:00",
    },
    {
      id: "b5",
      name: "Alternarioz",
      nameCy: "Альтернариоз",
      symptoms:
        "Barglarda qo'ng'ir oval dog'lar, sariq hoshiya bilan. Eskirgan barglardan boshlanadi.",
      symptomsCy:
        "Barglarda qo'ng'ir oval doğlar, sariğ hoshiya bilan. Eskirgan barglardan boshlanadi.",
      medicine: "ROVRAL AQUAFLO (Iprodion 500 SC)",
      applicationType: "PURKASH",
      dosage:
        "10 ml preparatni 10 litr suvga eritib purkang. 10–14 kunda bir marta, 2 marta.",
      dosageCy:
        "10 ml препаратни 10 литр сувга эритиб пуrkang. 10–14 кунда бир марта, 2 марта.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "b6",
      name: "Mozaika virusi (CMV, CVYV)",
      nameCy: "Мозаика вируси (CMV, CVYV)",
      symptoms:
        "Barglarda sariq-yashil mozaika naqsh. O'simlik holsiz, mevalar deformatsiyalanadi.",
      symptomsCy:
        "Barglarda sariq-yashil mozaika naqsh. Ўсимлик ҳолсиз, мевалар деформацияланади.",
      medicine: "AKTARA 25 WG — bit va trips vektoriga qarshi",
      applicationType: "PURKASH",
      dosage:
        "4 g preparatni 20 litr suvga eritib purkang. 14–21 kunda bir marta, 2–3 marta.",
      dosageCy:
        "4 g препаратни 20 литр сувга эритиб пуrkang. 14–21 кунда бир марта, 2–3 марта.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "b7",
      name: "O'rgimchak kana (Spider Mite)",
      nameCy: "Ўргимчак кана (Spider Mite)",
      symptoms:
        "Barglarda mayda sariq nuqtalar. Barg tagi nozik to'r bilan qoplangan. Issiq quruq havoda avj oladi.",
      symptomsCy:
        "Barglarda mayda sariq nuqtalar. Barg tagi nozik to'r bilan qoplangan. Issiq quruq havoda avj oladi.",
      medicine: "VERTIMEK 018 EC (Abamektin 18 g/l)",
      applicationType: "PURKASH",
      dosage:
        "10 ml preparatni 10 litr suvga eritib, barg tagiga to'liq purkang. 7–10 kunda bir marta, 2 marta.",
      dosageCy:
        "10 ml препаратни 10 литр сувга эритиб, barg tagiga to'liq purkang. 7–10 кунда бир марта, 2 марта.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "b8",
      name: "O'simlik biti (Aphis gossypii)",
      nameCy: "Ўсимлик бити (Aphis gossypii)",
      symptoms:
        "Yosh barglar burishadi. Barg tagida yashil-qora koloniyalar. Virusni tarqatadi.",
      symptomsCy:
        "Yosh barglar burishadi. Barg tagida yashil-qora koloniyalar. Virusni tarqatadi.",
      medicine: "KONFIDOR EXTRA 70 WG (Imidakloprid)",
      applicationType: "PURKASH",
      dosage:
        "2 g preparatni 10 litr suvga eritib purkang. 14–21 kunda bir marta takrorlang.",
      dosageCy:
        "2 g препаратни 10 литр сувга эритиб пуrkang. 14–21 кунда бир марта такрорланг.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "b9",
      name: "Oq kapalak (Trialeurodes vaporariorum)",
      nameCy: "Оқ капалак (Trialeurodes vaporariorum)",
      symptoms:
        "Barg tagida mayda oq hasharotlar va ularning pupin qobiqlari. Barg yopishqoq bo'lib qoladi.",
      symptomsCy:
        "Barg tagida mayda oq hasharotlar va ularning pupin qobiqlari. Barg yopishqoq bo'lib qoladi.",
      medicine: "MOVENTO 150 SC (Spirotetramat)",
      applicationType: "PURKASH",
      dosage:
        "8 ml preparatni 10 litr suvga eritib purkang. 14 kunda bir marta, 2 marta takrorlang.",
      dosageCy:
        "8 ml препаратни 10 литр сувга эритиб пуrkang. 14 кунда бир марта, 2 марта такрорланг.",
      time: "Soat 18:00 dan keyin",
      timeCy: "Соат 18:00 дан кейин",
    },
    {
      id: "b10",
      name: "Trips (Thrips tabaci)",
      nameCy: "Трипс (Thrips tabaci)",
      symptoms:
        "Barglarda kumush rang dog'lar. Gullarda deformatsiya. Ingichka sariq-qo'ng'ir hasharotlar.",
      symptomsCy:
        "Barglarda kumush rang doğlar. Gullarda deformatsiya. Ingichka sariq-qo'ng'ir hasharotlar.",
      medicine: "ALFA GARD (Alfa-tsipmetrin 100 EC)",
      applicationType: "PURKASH",
      dosage:
        "5 ml preparatni 10 litr suvga eritib purkang. 7–10 kunda bir marta, 2–3 marta.",
      dosageCy:
        "5 ml препаратни 10 литр сувга эритиб пуркang. 7–10 кунда бир марта, 2–3 марта.",
      time: "Soat 18:00 dan keyin (qorong'uda)",
      timeCy: "Соат 18:00 дан кейин (қоронғуда)",
    },
    {
      id: "b11",
      name: "Tuproq qurtlari (Agrotis spp.)",
      nameCy: "Тупроқ қуртлари (Agrotis spp.)",
      symptoms:
        "Ko'chatlar yer yuzasida kesilgan holda topiladi. Kechasi faol. Ko'chat kesilgan.",
      symptomsCy:
        "Ko'chatlar yer yuzasida kesilgan holda topiladi. Kechasi faol. Ko'chat kesilgan.",
      medicine: "DURSBAN 480 EC (Xlorpirifos)",
      applicationType: "OQIZISH",
      dosage:
        "20 ml preparatni 10 litr suvga eritib, 1 kv.m ga 1–2 litr quyish. Kechasi qo'llang.",
      dosageCy:
        "20 ml препаратни 10 литр сувга эритиб, 1 кв.м га 1–2 литр қуйиш. Кечаси қўлланг.",
      time: "Soat 20:00 dan keyin (kechasi)",
      timeCy: "Соат 20:00 дан кейин (кечаси)",
    },
    {
      id: "b12",
      name: "Kuchala (Nematoda — Meloidogyne)",
      nameCy: "Кучала (Нематода — Meloidogyne)",
      symptoms:
        "Ildizlarda g'o'la (gall) shakllari. O'simlik sarg'ayib holsiz o'sadi.",
      symptomsCy:
        "Ildizlarda g'o'la (gall) shakllari. Ўсимлик сарғайиб ҳолсиз ўсади.",
      medicine: "NEMATOFAGIN-M (Arthrobotrys oligospora) — biologik",
      applicationType: "OQIZISH",
      dosage:
        "1 litr preparatni 10 litr suvga eritib, har bir tubga 0.5–1 litr quyish. 2 haftada bir marta.",
      dosageCy:
        "1 litr препаратни 10 литр сувга эритиб, ҳар бир тубга 0.5–1 литр қуйиш. 2 ҳафтада бир марта.",
      time: "Soat 07:00–09:00",
      timeCy: "Соат 07:00–09:00",
    },
    {
      id: "b13",
      name: "Bodring tunlami (Autographa gamma)",
      nameCy: "Бодринг тунлами (Autographa gamma)",
      symptoms:
        "Barglarda teshiklar. Qurt yashil, tez harakatlanadi. Kechasi faol bo'ladi.",
      symptomsCy:
        "Barglarda teshiklar. Qurt yashil, tez harakatlanadi. Kechasi faol bo'ladi.",
      medicine: "LEPIDOTSID BTU-202 (Bacillus thuringiensis) — biologik",
      applicationType: "PURKASH",
      dosage:
        "20–25 ml preparatni 10 litr suvga eritib purkang. 5–7 kunda bir marta, 3–4 marta.",
      dosageCy:
        "20–25 ml препаратни 10 литр сувга эритиб пуrkang. 5–7 кунда бир марта, 3–4 марта.",
      time: "Soat 18:00 dan keyin (qurt faol vaqtda)",
      timeCy: "Соат 18:00 дан кейин (қурт фаол вақтда)",
    },
    {
      id: "b14",
      name: "Septorioz",
      nameCy: "Септориоз",
      symptoms:
        "Barglarda oq markazli, to'q jigarrang hoshiyali kichik dumaloq dog'lar. Barg sarg'ayib tushadi.",
      symptomsCy:
        "Barglarda oq markazli, to'q jigarrang hoshiyali kichik dumaloq doğlar. Barg sarg'ayib tushadi.",
      medicine: "SWITCH 62.5 WG (Tsiprodil + Fludioxonil)",
      applicationType: "PURKASH",
      dosage:
        "8 g preparatni 10 litr suvga eritib purkang. 10–14 kunda bir marta, 2 marta.",
      dosageCy:
        "8 g препаратни 10 литр сувга эритиб пуrkang. 10–14 кунда бир марта, 2 марта.",
      time: "Soat 06:00–08:00 yoki 18:00 dan keyin",
      timeCy: "Соат 06:00–08:00 ёки 18:00 дан кейин",
    },
    {
      id: "b15",
      name: "Tuproq kanalari (Bulb Mite — Rhizoglyphus)",
      nameCy: "Тупроқ каналари (Bulb Mite — Rhizoglyphus)",
      symptoms:
        "Ildiz va poya asosi kemirilib maydalangan. Ko'chat nobud bo'ladi. Nam tuproqda ko'payadi.",
      symptomsCy:
        "Ilдиз ва поя асоси кемириб майдаланган. Ko'chat nobud bo'ladi. Нам тупроқда кўпаяди.",
      medicine: "APOLLO 500 SC (Klofentezin) yoki VERTIMEK",
      applicationType: "OQIZISH",
      dosage:
        "VERTIMEK: 10 ml ni 10 litr suvga eritib, 1 kv.m ga 1 litr quyish. 10–14 kunda bir marta.",
      dosageCy:
        "VERTIMEK: 10 ml ni 10 litr suvga eritib, 1 kv.m ga 1 litr quyish. 10–14 кунda бир марта.",
      time: "Soat 07:00–09:00",
      timeCy: "Соат 07:00–09:00",
    },
  ],
};

export function getDiseasesByCrop(cropId: string): Disease[] {
  return diseasesByCrop[cropId] ?? [];
}
