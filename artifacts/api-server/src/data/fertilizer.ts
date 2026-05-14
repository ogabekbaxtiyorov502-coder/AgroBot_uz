export interface FertilizerStage {
  stage: string;
  stageCy: string;
  timing: string;
  timingCy: string;
  recipe: string;
  recipeCy: string;
  tip: string;
  tipCy: string;
}

export interface CropFertilizer {
  cropId: string;
  cropName: string;
  cropNameCy: string;
  emoji: string;
  stages: FertilizerStage[];
}

export const fertilizerData: CropFertilizer[] = [
  {
    cropId: "tarvuz",
    cropName: "TARVUZ",
    cropNameCy: "ТАРВУЗ",
    emoji: "🍉",
    stages: [
      {
        stage: "1. Ekish oldidan (Tuproq tayyorlash)",
        stageCy: "1. Экиш олдидан (Тупроқ тайёрлаш)",
        timing: "Ekishdan 2–3 hafta oldin",
        timingCy: "Экишдан 2–3 ҳафта олдин",
        recipe:
          "Gektariga: 25–30 t go'ng + 200–300 kg superfosfat (P₂O₅) + 100–150 kg kaliy sulfat. Tuproqqa chuqur qorib haydang.",
        recipeCy:
          "Гектарига: 25–30 т гўнг + 200–300 кг суперфосфат (P₂O₅) + 100–150 кг калий сульфат. Тупроқга чуқур қориб ҳайданг.",
        tip: "💡 Go'ngni toza ko'rinishda soling — chala chirimagan go'ng tarvuzga zarar keltiradi.",
        tipCy: "💡 Гўнгni toza ko'rinishda soling — chala chirimagan go'ng tarvuzga zarar keltiradi.",
      },
      {
        stage: "2. Ko'chat chiqgandan so'ng (O'sish bosqichi)",
        stageCy: "2. Кўчат чиqqandan so'ng (Ўсиш bosqichi)",
        timing: "4–6 barg chiqqanda",
        timingCy: "4–6 барг чиqqanda",
        recipe:
          "Gektariga: 100–120 kg ammiakli selitra (N 34%) yoki Karbamid 80 kg. OQIZISH orqali: 10 g/litr eritma.",
        recipeCy:
          "Гектарига: 100–120 кг аммиакли селитра (N 34%) ёки Карбамид 80 кг. OQIZISH орқали: 10 г/литр эритма.",
        tip: "💡 Azotni meyor bilan bering — ortiqcha azot meva pishishini kechiktiradi va kasallikni oshiradi.",
        tipCy: "💡 Азотni meyor bilan bering — ortiqcha azot meva pishishini kechiktiradi.",
      },
      {
        stage: "3. Gullash oldidan (Fosfor-Kaliy bosqichi)",
        stageCy: "3. Гуллаш олдидан (Фосфор-Калий босқичи)",
        timing: "Birinchi gul chiqqanda",
        timingCy: "Birinchi gul chiqqanda",
        recipe:
          "Gektariga: 150 kg superfosfat + 120 kg kaliy sulfat. PURKASH: Monofosfokaliy 5 g/litr (yaprog'ga).",
        recipeCy:
          "Гектарига: 150 кг суперфосфат + 120 кг калий сульфат. PURKASH: Монофосфокалий 5 г/литр (баргга).",
        tip: "💡 Gullash davrida azotni to'xtating — o'simlik gul va mevaga e'tibor bersin.",
        tipCy: "💡 Гуллаш даврида азотни тўхтатинг — ўсимлик гул ва мевага эъtibor bersin.",
      },
      {
        stage: "4. Meva o'sish davri (Kaliy bilan to'yintirish)",
        stageCy: "4. Meva o'sish davri (Kaliy bilan to'yintirish)",
        timing: "Meva katta limon hajmiga yetganda",
        timingCy: "Meva katta limon hajmiga yetganda",
        recipe:
          "OQIZISH: Kaliy sulfat 150–200 kg/ga. PURKASH: Kalimagneziya 20 g/litr. Kalsiy nitrat 15 g/litr ham qo'shing.",
        recipeCy:
          "OQIZISH: Kaliy sulfat 150–200 кг/га. PURKASH: Калимагнезия 20 г/литр. Кальций нитрат 15 г/литр ҳам қўшинг.",
        tip: "💡 Kaliyli o'g'it tarvuz mazasini oshiradi va po'stini mustahkamlaydi — transport uchun muhim.",
        tipCy: "💡 Калийли ўғит тарвуз мазасini oshiradi va po'stini mustahkamlaydi.",
      },
      {
        stage: "5. Pishishdan oldin (Oxirgi muolaja)",
        stageCy: "5. Пишишдан oldin (Охирги муолажа)",
        timing: "Pishishdan 3–4 hafta oldin",
        timingCy: "Пишишдан 3–4 ҳафта олдин",
        recipe:
          "PURKASH (bargga): Bor kislota 2 g/litr + Sink sulfat 5 g/litr. Barcha azot o'g'itlarini to'xtating.",
        recipeCy:
          "PURKASH (баргга): Бор кислота 2 г/литр + Цинк сульфат 5 г/литр. Барча азот ўғитlarini to'xtating.",
        tip: "💡 Bor gullash va urug' shakllanishini yaxshilaydi. Sink xloroz (sariqlik)ni oldini oladi.",
        tipCy: "💡 Бор гуллаш ва уруғ шаклланишini yaxshilaydi. Цинк хлорозни олдини oladi.",
      },
    ],
  },
  {
    cropId: "qovun",
    cropName: "QOVUN",
    cropNameCy: "ҚОВУН",
    emoji: "🍈",
    stages: [
      {
        stage: "1. Ekish oldidan (Tuproq tayyorlash)",
        stageCy: "1. Экиш олдидан (Тупроқ тайёрлаш)",
        timing: "Ekishdan 3–4 hafta oldin",
        timingCy: "Экишдан 3–4 ҳафта олдин",
        recipe:
          "Gektariga: 20–25 t go'ng + 250 kg superfosfat + 100 kg kaliy xlorid. Kislotalik pH 6.5–7.5 bo'lsin.",
        recipeCy:
          "Гектарига: 20–25 т гўнг + 250 кг суперфосфат + 100 кг калий хлорид. pH 6.5–7.5 бўлсин.",
        tip: "💡 Qovun tuzli tuproqda yaxshi o'smaydi — elektroprovodnost EC 2 dS/m dan oshmasin.",
        tipCy: "💡 Қовун тузли тупроқда яхши ўсмайdi — EC 2 dS/m дан ошмасин.",
      },
      {
        stage: "2. Ildiztutish va o'sish davri",
        stageCy: "2. Илдиртутиш ва ўсиш даври",
        timing: "Ekishdan 10–15 kun keyin",
        timingCy: "Экишдан 10–15 кун кейин",
        recipe:
          "OQIZISH: NPK 10:10:10 — 15 g/litr, har tubga 1 litr. Yoki ammiakli selitra 10 g/10 litr suvga.",
        recipeCy:
          "OQIZISH: NPK 10:10:10 — 15 г/литр, ҳар тубга 1 литр. Ёки аммиакли селитра 10 г/10 литр сувга.",
        tip: "💡 Ildizni shoshilinch oziqlantirmang — avval o'simlik mustahkamlansin (15–20 kun).",
        tipCy: "💡 Илдизni shoshilinch oziqlantirmang — avval o'simlik mustahkamlansin (15–20 кун).",
      },
      {
        stage: "3. Poya o'sishi (Intensiv azot davri)",
        stageCy: "3. Поя ўсиши (Интенсив азот даври)",
        timing: "5–7 barg chiqqanda",
        timingCy: "5–7 барг чиqqanda",
        recipe:
          "PURKASH: Karbamid (Mochevina) 20 g/10 litr suvga — bargga purkang. Gektariga: 80–100 kg ammiakli selitra.",
        recipeCy:
          "PURKASH: Карбамид (Мочевина) 20 г/10 литр сувга — баргга пурканг. Гектарига: 80–100 кг аммиакли селитра.",
        tip: "💡 Karbamidni namlik kam bo'lganda bargga purkmang — barg kuyadigan bo'ladi.",
        tipCy: "💡 Карбамидni namlik kam bo'lganda bargga purkmang — barg kuyadigan bo'ladi.",
      },
      {
        stage: "4. Gullash va hosil qo'yish",
        stageCy: "4. Гуллаш ва ҳосил қўйиш",
        timing: "Birinchi gullar chiqqanda",
        timingCy: "Birinchi gullar chiqqanda",
        recipe:
          "PURKASH (bargga): Monofosfokaliy (MKP) — 5 g/litr. OQIZISH: Kaliy sulfat 10 g/litr, har tubga 0.5 litr.",
        recipeCy:
          "PURKASH (баргга): Монофосфокалий (MKP) — 5 г/литр. OQIZISH: Калий сульфат 10 г/литр.",
        tip: "💡 Gullash davrida pollinatsiya uchun asalari uyasini dalaga yaqin qo'ying — hosil 30% ortadi.",
        tipCy: "💡 Гуллаш даврида полинация учун асалари уясини далага яқин қўйинг — ҳосил 30% ортади.",
      },
      {
        stage: "5. Meva pishishi (Shakar to'plash)",
        stageCy: "5. Мева пишиши (Шакар тўплаш)",
        timing: "Mevalar ko'zga tashlanagandan keyin",
        timingCy: "Mevalar ko'zga tashlanagandan keyin",
        recipe:
          "PURKASH: Kalimagneziya 20 g/10 litr + Bor kislota 2 g/10 litr. Azotni mutlaqo to'xtating.",
        recipeCy:
          "PURKASH: Калимагнезия 20 г/10 литр + Бор кислота 2 г/10 литр. Азотни мутлақо тўхтатинг.",
        tip: "💡 Pishishdan 2 hafta oldin sug'orishni keskin kamaytiring — qovun mazasi va aromati oshadi.",
        tipCy: "💡 Пишишдан 2 ҳафта олдин суғоришни кескин камайтиринг — қовун mazasi va aromati oshadi.",
      },
    ],
  },
  {
    cropId: "pomidor",
    cropName: "POMIDOR",
    cropNameCy: "ПОМИДОР",
    emoji: "🍅",
    stages: [
      {
        stage: "1. Ko'chat uchun (Urug'dan chiqish)",
        stageCy: "1. Кўчат учун (Уруғдан чиқиш)",
        timing: "Ikki haqiqiy barg chiqqanda",
        timingCy: "Ikki haqiqiy barg chiqqanda",
        recipe:
          "PURKASH: NPK 5:10:5 (20 g/10 litr). Yoki Rastvorin 20 g/10 litr. 7–10 kunda bir marta.",
        recipeCy:
          "PURKASH: NPK 5:10:5 (20 г/10 литр). Yoki Rastvorin 20 г/10 литр. 7–10 kunda bir marta.",
        tip: "💡 Ko'chatni ko'proq fosfor bilan oziqlantiring — kuchli ildiz tizimi shakllanadi.",
        tipCy: "💡 Кўчатни кўпроқ фосфор билан oziqlantiring — kuchli ildiz tizimi shakllanadi.",
      },
      {
        stage: "2. Dalaga o'tkazgandan keyin (O'rnatish davri)",
        stageCy: "2. Далага ўтkazgandan keyin (Ўрнатиш даври)",
        timing: "O'tkazgandan 10–14 kun keyin",
        timingCy: "Ўtkazgandan 10–14 kun keyin",
        recipe:
          "OQIZISH: NPK 16:16:16 — 20 g/litr eritma, har tubga 0.5–1 litr. Kalsiy nitrat ham qo'shing: 10 g/litr.",
        recipeCy:
          "OQIZISH: NPK 16:16:16 — 20 г/литр эритма, ҳар тубга 0.5–1 литр. Кальций нитрат ҳам қўшинг: 10 г/литр.",
        tip: "💡 O'tkazgandan keyin birinchi haftada o'g'it bermang — ko'chat ildiztutish bilan band.",
        tipCy: "💡 Ўtkazgandan keyin birinchi haftada o'g'it bermang — кўчат ildiztutish bilan band.",
      },
      {
        stage: "3. Vegetatsiya (O'sish bosqichi)",
        stageCy: "3. Вегетация (Ўсиш босқичи)",
        timing: "Ko'chat 30–40 sm bo'lganda",
        timingCy: "Кўчат 30–40 sm bо'lganda",
        recipe:
          "Gektariga: 100 kg ammiakli selitra + 50 kg kaliy sulfat + 50 kg superfosfat. PURKASH: Karbamid 10 g/10 litr.",
        recipeCy:
          "Гектарига: 100 кг аммиакли селитра + 50 кг калий сульфат + 50 кг суперфосфат.",
        tip: "💡 Magniy yetishmasa barg orasida sariqlik paydo bo'ladi — Epsom tuzi (MgSO₄) 15 g/litr bering.",
        tipCy: "💡 Магний yetishmasa barg orasida sariqlik paydo bo'ladi — Epsom tuzi 15 г/литр беринг.",
      },
      {
        stage: "4. Gullash (Fosfor-Kaliy)",
        stageCy: "4. Гуллаш (Фосфор-Калий)",
        timing: "Birinchi gul kistasi chiqqanda",
        timingCy: "Birinchi gul kistasi chiqqanda",
        recipe:
          "PURKASH: Bor kislota 2 g/10 litr (gullashni yaxshilaydi). OQIZISH: MKP (Monofosfokaliy) 10 g/litr.",
        recipeCy:
          "PURKASH: Бор кислота 2 г/10 литр (гуллашni yaxshilaydi). OQIZISH: MKP 10 г/литр.",
        tip: "💡 Bor kislota kistadan gul tushishini oldini oladi — hosildorlik 25–30% ga ortadi.",
        tipCy: "💡 Бор кислота кистадан гул тушишini oldini oladi — hosildorlik 25–30% ga ortadi.",
      },
      {
        stage: "5. Meva o'sishi (Kalsiy — eng muhim bosqich)",
        stageCy: "5. Мева ўсиши (Кальций — энг муҳим босқич)",
        timing: "Mevalar yong'oq hajmida bo'lganda",
        timingCy: "Mevalar yong'oq hajmida bo'lganda",
        recipe:
          "OQIZISH: Kalsiy nitrat 20 g/litr, har tubga 1 litr. PURKASH: Brexsil Ca yoki Kalsiy xlorid 5 g/litr.",
        recipeCy:
          "OQIZISH: Кальций нитрат 20 г/литр, ҳар тубга 1 литр. PURKASH: Кальций хлорид 5 г/литр.",
        tip: "💡 Kalsiy yetishmaslik — cho'qqi chirishi (Blossom End Rot)ning asosiy sababi. Muntazam bering!",
        tipCy: "💡 Кальций yetishmaslik — чўqqи чириши (BER)нинг асосий сабаби. Мунтазам беринг!",
      },
    ],
  },
  {
    cropId: "bodring",
    cropName: "BODRING",
    cropNameCy: "БОДРИНГ",
    emoji: "🥒",
    stages: [
      {
        stage: "1. Ekish oldidan (Tuproq tayyorlash)",
        stageCy: "1. Экиш олдидан (Тупроқ тайёрлаш)",
        timing: "Ekishdan 2–3 hafta oldin",
        timingCy: "Экишдан 2–3 ҳафта олдин",
        recipe:
          "Gektariga: 20–25 t go'ng + 200 kg superfosfat + 80 kg kaliy sulfat. Tuproq pH: 6.0–6.8 bo'lsin.",
        recipeCy:
          "Гектарига: 20–25 т гўнг + 200 кг суперфосфат + 80 кг калий сульфат. Тупроқ pH: 6.0–6.8.",
        tip: "💡 Bodring uchun eng yaxshi o'g'it — chirigan go'ng. Yangi go'ng ammiak ajratib o'ldiradi.",
        tipCy: "💡 Бодринг учун энг яхши ўғит — чириган гўнг. Yangi go'ng ammiak ajratib o'ldiradi.",
      },
      {
        stage: "2. Unib chiqish davri (Erta o'sish)",
        stageCy: "2. Унib chiqish davri (Эрта ўсиш)",
        timing: "2–3 haqiqiy barg chiqqanda",
        timingCy: "2–3 ҳақиқий барг чиqqanda",
        recipe:
          "OQIZISH: Ammiakli selitra 5 g/litr, har tubga 0.5 litr. PURKASH: NPK 15:15:15 eritma 15 g/10 litr.",
        recipeCy:
          "OQIZISH: Аммиакли селитра 5 г/литр, ҳар тубга 0.5 литр. PURKASH: NPK 15:15:15 эритма.",
        tip: "💡 Bodring ko'p azot sevinadi, lekin meva shakllanishida kamaytiring — to'q yashil barg bo'lsa azot yetarli.",
        tipCy: "💡 Бодринг кўп азот sevinadi, lekin meva shakllanishida kamaytiring.",
      },
      {
        stage: "3. O'sish va poya uzayishi",
        stageCy: "3. Ўсиш ва поя узайиши",
        timing: "Har 10–12 kunda",
        timingCy: "Ҳар 10–12 кунда",
        recipe:
          "OQIZISH: Karbamid 10 g + Superfosfat 15 g + Kaliy sulfat 10 g = 10 litr suvga. Har tubga 1 litr.",
        recipeCy:
          "OQIZISH: Карбамид 10 г + Суперфосфат 15 г + Калий сульфат 10 г = 10 литр сувга. Ҳар тубга 1 литр.",
        tip: "💡 Kompleks o'g'it berish vaqtini sug'orish kuni bilan birlashtirsangiz — o'g'it samarasi 2 barobarga ortadi.",
        tipCy: "💡 Комплекс ўғит berish vaqtini suğorish kuni bilan birlashtirsangiz — samaras 2 barobar ortadi.",
      },
      {
        stage: "4. Gullash va hosil qo'yish",
        stageCy: "4. Гуллаш ва ҳосил қўйиш",
        timing: "Birinchi gullar va yosh mevalar",
        timingCy: "Birinchi gullar va yosh mevalar",
        recipe:
          "PURKASH: Bor kislota 2 g/10 litr + Kalsiy nitrat 10 g/10 litr. OQIZISH: Kaliy sulfat 10 g/litr.",
        recipeCy:
          "PURKASH: Бор кислота 2 г/10 литр + Кальций нитрат 10 г/10 литр. OQIZISH: Калий сульфат 10 г/литр.",
        tip: "💡 Issiqxona bodringida bargga purkash samarali — ildiz qobiqlari o'g'itni tezroq o'zlashtirmaydi.",
        tipCy: "💡 Иссиқхона бодрингida bargga purkash samarali — ildiz qobiqlari tezroq o'zlashtirmaydi.",
      },
      {
        stage: "5. Faol hosil davri",
        stageCy: "5. Фаол ҳосил даври",
        timing: "Hosil yig'im davomida (har 7 kunda)",
        timingCy: "Ҳосил йиғим davomida (ҳар 7 кунда)",
        recipe:
          "OQIZISH: NPK 8:8:20 — 20 g/litr. Har tubga 1–1.5 litr. Azotni kamaytiring, Kaliyni ko'paytiring.",
        recipeCy:
          "OQIZISH: NPK 8:8:20 — 20 г/литр. Ҳар тубга 1–1.5 литр. Азотni kamaytiring, Kaliyni ko'paytiring.",
        tip: "💡 Hosil davomida Magniy sulfat (Epsom) 15 g/10 litr bering — meva sifati va tashqi ko'rinishi yaxshilanadi.",
        tipCy: "💡 Ҳосил davomida Магний сульфат 15 г/10 литр беринг — мева сифати яхшиланади.",
      },
    ],
  },
];
