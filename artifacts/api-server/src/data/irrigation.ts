export interface IrrigationStage {
  stage: string;
  stageCy: string;
  frequency: string;
  frequencyCy: string;
  volume: string;
  volumeCy: string;
  tip: string;
  tipCy: string;
}

export interface CropIrrigation {
  cropId: string;
  cropName: string;
  cropNameCy: string;
  emoji: string;
  generalTip: string;
  generalTipCy: string;
  stages: IrrigationStage[];
}

export const irrigationData: CropIrrigation[] = [
  {
    cropId: "tarvuz",
    cropName: "TARVUZ",
    cropNameCy: "ТАРВУЗ",
    emoji: "🍉",
    generalTip:
      "Tarvuz 90–95% suvdan iborat, shuning uchun sug'orish rejimi hosil sifatiga bevosita ta'sir qiladi.",
    generalTipCy:
      "Тарвуз 90–95% сувдан иборат, шунинг учун суғориш режими ҳосил сифатига бевосита таъсир қилади.",
    stages: [
      {
        stage: "Ekish va unib chiqish (1–10 kun)",
        stageCy: "Экиш ва унib chiqish (1–10 кун)",
        frequency: "Har 2–3 kunda bir marta",
        frequencyCy: "Ҳар 2–3 кунда бир марта",
        volume: "200–300 litr/sotix. Tuproq 15–20 sm chuqurlikda nam bo'lsin.",
        volumeCy: "200–300 литр/сотиқ. Тупроқ 15–20 см чуқурликда нам бўлсин.",
        tip: "💧 Birinchi sug'orishda tuproqni chuqur namlantirib oling — ildiz chuqurga ketadi.",
        tipCy: "💧 Birinchi suğorishda tuproqni chuqur namlantirib oling — ilдиз чуқурга кетади.",
      },
      {
        stage: "O'sish bosqichi (11–30 kun)",
        stageCy: "Ўсиш босқичи (11–30 кун)",
        frequency: "Har 4–5 kunda bir marta",
        frequencyCy: "Ҳар 4–5 кунда бир марта",
        volume: "300–400 litr/sotix. Ertalab yoki kechqurun sug'oring.",
        volumeCy: "300–400 литр/сотиқ. Эрталаб ёки кечқурун суғоринг.",
        tip: "💧 Sug'orishdan oldin tuproqni 5 sm chuqurlikda tekshiring — quruq bo'lsa sug'oring.",
        tipCy: "💧 Suğorishdan oldin tuproqni 5 sm chuqurlikda tekshiring — quruq bo'lsa sug'oring.",
      },
      {
        stage: "Gullash davri (31–45 kun)",
        stageCy: "Гуллаш даври (31–45 кун)",
        frequency: "Har 6–7 kunda bir marta",
        frequencyCy: "Ҳар 6–7 кунда бир марта",
        volume: "250–350 litr/sotix. Sug'orishni biroz kamaytiring.",
        volumeCy: "250–350 литр/сотиқ. Суғоришni biroz kamaytiring.",
        tip: "💧 Gullash davrida haddan ziyod namlik gul to'kish va kasallikka olib keladi.",
        tipCy: "💧 Гуллаш davrida haddan ziyod namlik гул тўкиш ва касалликка олиб келади.",
      },
      {
        stage: "Meva o'sishi (46–65 kun)",
        stageCy: "Мева ўсиши (46–65 кун)",
        frequency: "Har 5–6 kunda bir marta",
        frequencyCy: "Ҳар 5–6 кунда бир марта",
        volume: "400–500 litr/sotix. Bu davr eng ko'p suv kerak bo'lgan davr.",
        volumeCy: "400–500 литр/сотиқ. Bu davr eng ko'p suv kerak bo'lgan davr.",
        tip: "💧 Meva jarayonida sug'orishni to'xtatib qo'ymang — meva yorilishi mumkin (tez o'sish).",
        tipCy: "💧 Мева jarayonida suğorishni to'xtatib qo'ymang — meva yorilishi mumkin.",
      },
      {
        stage: "Pishish davri (pishishdan 2 hafta oldin)",
        stageCy: "Пишиш даври (пишишдан 2 ҳафта олдин)",
        frequency: "To'xtating yoki 10–12 kunda bir marta",
        frequencyCy: "Тўхтатинг ёки 10–12 кунда бир марта",
        volume: "Minimal: 100–150 litr/sotix yoki mutlaqo to'xtating.",
        volumeCy: "Минимал: 100–150 литр/сотиқ ёки мутлақо тўхтатинг.",
        tip: "💧 Pishishdan 14 kun oldin sug'orishni to'xtatish tarvuz mazasini 30–40% oshiradi!",
        tipCy: "💧 Пишишдан 14 кун олдин суғоришни тўхтатиш тарвуз мазасini 30–40% oshiradi!",
      },
    ],
  },
  {
    cropId: "qovun",
    cropName: "QOVUN",
    cropNameCy: "ҚОВУН",
    emoji: "🍈",
    generalTip:
      "Qovun qurg'oqchilikka nisbatan chidamliroq, lekin noto'g'ri sug'orish meva sifatini yo'q qiladi.",
    generalTipCy:
      "Қовун қурғоқчиликка нисбатан чидамлироқ, лекин нотўғри суғориш мева сифатini yo'q qiladi.",
    stages: [
      {
        stage: "Unib chiqish (1–15 kun)",
        stageCy: "Унib chiqish (1–15 кун)",
        frequency: "Har 2–3 kunda bir marta",
        frequencyCy: "Ҳар 2–3 кунда бир марта",
        volume: "150–200 litr/sotix. Tuproq doim ozgina nam bo'lsin.",
        volumeCy: "150–200 литр/сотиқ. Тупроқ доим озгина нам бўлсин.",
        tip: "💧 Ariq sug'orishda suv o'simlik poyasiga tegmasin — ildiz chirishi oldini olish uchun.",
        tipCy: "💧 Ариқ суғоришда сув ўсимлик поясига тегмасин — илдиз чириши олдини олиш учун.",
      },
      {
        stage: "Intensiv o'sish (16–35 kun)",
        stageCy: "Интенсив ўсиш (16–35 кун)",
        frequency: "Har 5–7 kunda bir marta",
        frequencyCy: "Ҳар 5–7 кунда бир марта",
        volume: "300–400 litr/sotix. Ariq sug'orish eng mos usul.",
        volumeCy: "300–400 литр/сотиқ. Ариқ суғориш энг мос усул.",
        tip: "💧 Qovun ildizi chuqur ketadi (1–1.5 m) — chuqur sug'oring, lekin tez-tez emas.",
        tipCy: "💧 Қовун илдизи чуқур кетади (1–1.5 м) — чуқур суғоринг, лекин тез-тез эмас.",
      },
      {
        stage: "Gullash (36–50 kun)",
        stageCy: "Гуллаш (36–50 кун)",
        frequency: "Har 7–10 kunda bir marta",
        frequencyCy: "Ҳар 7–10 кунда бир марта",
        volume: "200–300 litr/sotix. Namlikni kamaytiring.",
        volumeCy: "200–300 литр/сотиқ. Намликни камайтиринг.",
        tip: "💧 Gullash davrida ortiqcha namlik gullash va pollinatsiyaga xalaqit beradi.",
        tipCy: "💧 Гуллаш даврида ортиқча намлик гуллаш ва полинацияga xalaqit beradi.",
      },
      {
        stage: "Meva o'sishi (51–70 kun)",
        stageCy: "Мева ўсиши (51–70 кун)",
        frequency: "Har 7–8 kunda bir marta",
        frequencyCy: "Ҳар 7–8 кунда бир марта",
        volume: "350–450 litr/sotix. Meva uchun suv muhim.",
        volumeCy: "350–450 литр/сотиқ. Мева учун сув муҳим.",
        tip: "💧 Meva o'sish davrida bir tekis sug'oring — suv keskin oshsa meva yoriladi.",
        tipCy: "💧 Мева ўсиш davrida bir tekis sug'oring — суv keskin oshsa meva yoriladi.",
      },
      {
        stage: "Pishish (pishishdan 3 hafta oldin)",
        stageCy: "Пишиш (пишишдан 3 ҳафта олдин)",
        frequency: "To'xtating",
        frequencyCy: "Тўхтатинг",
        volume: "Sug'orishni mutlaqo to'xtating — bu qovun mazasining siri!",
        volumeCy: "Суғоришни мутлақо тўхтатинг — бу қовун мазасининг сири!",
        tip: "💧 O'zbekiston agronomlari qoидаси: 'Qovunni pishishdan 21 kun oldin sug'orma — o'zi pishadi!'",
        tipCy: "💧 Ўзбекистон агрономлари қоидаси: 'Қовунni pishishdan 21 kun oldin sug'orma!'",
      },
    ],
  },
  {
    cropId: "pomidor",
    cropName: "POMIDOR",
    cropNameCy: "ПОМИДОР",
    emoji: "🍅",
    generalTip:
      "Pomidor muntazam sug'orishni talab qiladi — tartibsiz sug'orish cho'qqi chirishi va yorilishga olib keladi.",
    generalTipCy:
      "Помидор мунтазам суғоришni talab qiladi — tartibsiz suğorish cho'qqi chirishi va yorilishga olib keladi.",
    stages: [
      {
        stage: "Ko'chat o'tkazish davri (1–10 kun)",
        stageCy: "Кўчат ўтkazish davri (1–10 кун)",
        frequency: "Har 2 kunda bir marta",
        frequencyCy: "Ҳар 2 кунда бир марта",
        volume: "250–300 litr/sotix. O'tkazgandan keyin zudlik bilan sug'oring.",
        volumeCy: "250–300 литр/сотиқ. Ўtkazgandan keyin zudlik bilan sug'oring.",
        tip: "💧 Ko'chatni dalaga o'tkazgandan so'ng 3 kun ketma-ket sug'oring — ildizlanish tezlashadi.",
        tipCy: "💧 Кўчатni dalaga o'tkazgandan so'ng 3 кун кетма-кет суғоринг — ildiztutish tezlashadi.",
      },
      {
        stage: "Vegetatsiya (11–40 kun)",
        stageCy: "Вегетация (11–40 кун)",
        frequency: "Har 3–4 kunda bir marta",
        frequencyCy: "Ҳар 3–4 кунда бир марта",
        volume: "300–400 litr/sotix. Ertalab sug'oring — barg quruq qolsin.",
        volumeCy: "300–400 литр/сотиқ. Эрталаб суғоринг — бarg quruq qolsin.",
        tip: "💧 Barg sug'orishidan saqlaning — fitoftoroz va baqteriozning ko'payishi barg namligidan boshlanadi.",
        tipCy: "💧 Barg sug'orishidan saqlaning — fitoftoroz va bakterioz barg namligidan boshlanadi.",
      },
      {
        stage: "Gullash davri (41–55 kun)",
        stageCy: "Гуллаш даври (41–55 кун)",
        frequency: "Har 4–5 kunda bir marta",
        frequencyCy: "Ҳар 4–5 кунда бир марта",
        volume: "350–450 litr/sotix. Bir tekis sug'oring.",
        volumeCy: "350–450 литр/сотиқ. Бир текис суғоринг.",
        tip: "💧 Gullash davrida tuproqni quritib qo'ymang — gul tushib ketadi va hosil kamayadi.",
        tipCy: "💧 Гуллаш davrida tuproqni quritib qo'ymang — гул тушиб кетади ва ҳосил камаяди.",
      },
      {
        stage: "Meva o'sishi (56–80 kun)",
        stageCy: "Мева ўсиши (56–80 кун)",
        frequency: "Har 3–4 kunda bir marta (muntazam!)",
        frequencyCy: "Ҳар 3–4 кунда бир марта (мунтазам!)",
        volume: "450–550 litr/sotix. Eng ko'p suv kerak davr.",
        volumeCy: "450–550 литр/сотиқ. Энг кўп сув керак давр.",
        tip: "💧 DIQQAT: Meva o'sish davrida sug'orishni tez o'zgartirsangiz — meva yoriladi va cho'qqi chiriydi.",
        tipCy: "💧 ДИҚҚАТ: Мева ўсиш davrida suğorishni tez o'zgartirsangiz — meva yoriladi va cho'qqi chiriydi.",
      },
      {
        stage: "Pishish davri (hosil yig'im)",
        stageCy: "Пишиш даври (ҳосил йиғим)",
        frequency: "Har 5–7 kunda bir marta",
        frequencyCy: "Ҳар 5–7 кунда бир марта",
        volume: "250–350 litr/sotix. Sug'orishni biroz kamaytiring.",
        volumeCy: "250–350 литр/сотиқ. Суғоришni biroz kamaytiring.",
        tip: "💧 Hosil yig'im oldidan sug'orishni 5 kun to'xtating — pomidor mazasi oshadi, transport chidami yaxshilanadi.",
        tipCy: "💧 Ҳосил йиғим olдидан суғоришни 5 кун тўхтатинг — помидор мазаси ошади.",
      },
    ],
  },
  {
    cropId: "bodring",
    cropName: "BODRING",
    cropNameCy: "БОДРИНГ",
    emoji: "🥒",
    generalTip:
      "Bodring nam sevar ekin — tuproq hech qachon qurib qolmasligi kerak, lekin suv turg'unligi ham zararli.",
    generalTipCy:
      "Бодринг нам севар экин — тупроқ ҳеч қачон қуриб қолмаслиги керак, лекин сув турғунлиги ҳам зарарли.",
    stages: [
      {
        stage: "Urug' unib chiqishi (1–7 kun)",
        stageCy: "Уруғ унib chiqishi (1–7 кун)",
        frequency: "Har kuni (tuproqni ozgina namlab turing)",
        frequencyCy: "Ҳар куни (тупроқни озгина намлаб туринг)",
        volume: "100–150 litr/sotix. Kuchli sug'orishdan saqlaning.",
        volumeCy: "100–150 литр/сотиқ. Кучли суғоришдан сақланинг.",
        tip: "💧 Urug' unib chiqish davrida tuproq ustki qatlamini ozgina nam ushlab turing — qurib qolsa urug' o'ladi.",
        tipCy: "💧 Уруğ unib chiqish davrida tuproq ustki qatlamini nam ushlab turing.",
      },
      {
        stage: "Ko'chat davri (8–20 kun)",
        stageCy: "Кўчат даври (8–20 кун)",
        frequency: "Har 2–3 kunda bir marta",
        frequencyCy: "Ҳар 2–3 кунда бир марта",
        volume: "200–250 litr/sotix. Ildiz atrofini sug'oring.",
        volumeCy: "200–250 литр/сотиқ. Илдиз атрофини суғоринг.",
        tip: "💧 Ko'chat davrida barg sug'orishi (sprinkler) oq kapalak va kana ko'payishini oshiradi — qoching.",
        tipCy: "💧 Кўчат davrida barg sug'orishi oq kapalak va kana ko'payishini oshiradi — qoching.",
      },
      {
        stage: "Intensiv o'sish (21–35 kun)",
        stageCy: "Интенсив ўсиш (21–35 кун)",
        frequency: "Har 2–3 kunda bir marta",
        frequencyCy: "Ҳар 2–3 кунда бир марта",
        volume: "350–400 litr/sotix. Tuproq 20 sm chuqurlikda nam bo'lsin.",
        volumeCy: "350–400 литр/сотиқ. Тупроқ 20 см чуқурликda nam bo'lsin.",
        tip: "💧 Tomchilatib sug'orish (drip irrigation) bodring uchun ideal — suv iqtisodi 40–50% tejaydi.",
        tipCy: "💧 Томчилатиб суғориш (drip irrigation) бодринг учун идеал — сув иқтисоди 40–50% тежайди.",
      },
      {
        stage: "Gullash va hosil qo'yish (36–45 kun)",
        stageCy: "Гуллаш ва ҳосил қўйиш (36–45 кун)",
        frequency: "Har 3–4 kunda bir marta",
        frequencyCy: "Ҳар 3–4 кунда бир марта",
        volume: "300–400 litr/sotix. Bir tekis sug'oring.",
        volumeCy: "300–400 литр/сотиқ. Бир текис суғоринг.",
        tip: "💧 Gullash davrida kechqurun sug'oring — tunda namlik yuqori bo'lganda gul yaxshi pollinatsiyalanadi.",
        tipCy: "💧 Гуллаш davrida kechqurun sug'oring — tunda namlik yuqori bo'lganda gul yaxshi pollinatsiyalanadi.",
      },
      {
        stage: "Faol hosil (46 kun va undan keyin)",
        stageCy: "Фаол ҳосил (46 кун ва ундан кейин)",
        frequency: "Har 2 kunda bir marta (issiqda — har kuni)",
        frequencyCy: "Ҳар 2 кунда бир марта (иссиқда — ҳар куни)",
        volume: "400–500 litr/sotix. Bu davr eng ko'p suv talab qiladi.",
        volumeCy: "400–500 литр/сотиқ. Bu davr eng ko'p суv talab qiladi.",
        tip: "💧 Hosil davrida sug'orishni to'xtatsangiz — meva achchiq bo'lib qoladi (Cucurbitacin moddasi ko'payadi).",
        tipCy: "💧 Ҳосил davrida suğorishni to'xtatsangiz — meva achchiq bo'lib qoladi.",
      },
    ],
  },
];
