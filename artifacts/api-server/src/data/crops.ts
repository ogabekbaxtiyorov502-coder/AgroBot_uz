export interface Variety {
  id: string;
  nameUz: string;
  nameCy: string;
  description: string;
  descriptionCy: string;
  weight: string;
  season: string;
  seasonCy: string;
  taste: string;
  tasteCy: string;
  shelfLife: string;
  shelfLifeCy: string;
}

export interface Crop {
  id: string;
  nameUz: string;
  nameCy: string;
  emoji: string;
  varieties: Variety[];
}

export const crops: Crop[] = [
  // ──────────────────────────────────────────────────────────────────────────
  // TARVUZ — O'zbekiston bozorida haqiqatan sotiluvchi navlar (2026)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "tarvuz",
    nameUz: "TARVUZ 🍉",
    nameCy: "ТАРВУЗ 🍉",
    emoji: "🍉",
    varieties: [
      {
        id: "tv_crimson_sweet",
        nameUz: "Crimson Sweet",
        nameCy: "Кримсон Свит",
        description:
          "AQSh seleksiyasi. O'zbekiston bozorida eng keng tarqalgan nav. Barcha viloyat urug' do'konlarida mavjud. Yumaloq-oval shakli, yashil fon ustida to'q yashil chiziqli. Qizil go'shti zichligi yuqori, sersuv.",
        descriptionCy:
          "АҚШ селекцияси. Ўзбекистон бозорида энг кенг тарқалган нав. Барча вилоят уруғ дўконларида мавжуд. Юмалоқ-овал шакли, яшил фон устида тўқ яшил чизиқли. Қизил гўшти зичлиги юқори, серсув.",
        weight: "8–14 kg",
        season: "O'rta erta (70–80 kun)",
        seasonCy: "Ўрта эрта (70–80 кун)",
        taste: "Shirin (shakar 10–12%), qizil go'shtli",
        tasteCy: "Ширин (шакар 10–12%), қизил гўштли",
        shelfLife: "14–20 kun",
        shelfLifeCy: "14–20 кун",
      },
      {
        id: "tv_sugar_baby",
        nameUz: "Sugar Baby",
        nameCy: "Шугар Бейби",
        description:
          "AQSh seleksiyasi. Kichik yumaloq meva, to'q yashil po'stli. O'zbekistonda ko'plab urug' do'konlarida sotiladi. Bog' va mayda fermer xo'jaliklari uchun mos. Erta pishadigan, yuqori hosildor.",
        descriptionCy:
          "АҚШ селекцияси. Кичик юмалоқ мева, тўқ яшил пўстли. Ўзбекистонда кўплаб уруғ дўконларида сотилади. Боғ ва майда фермер хўжаликлари учун мос. Эрта пишадиган, юқори ҳосилдор.",
        weight: "3–6 kg",
        season: "Erta (60–70 kun)",
        seasonCy: "Эрта (60–70 кун)",
        taste: "Juda shirin, mayda qora urug'li, qizil go'shtli",
        tasteCy: "Жуда ширин, майда қора уруғли, қизил гўштли",
        shelfLife: "10–14 kun",
        shelfLifeCy: "10–14 кун",
      },
      {
        id: "tv_charleston_gray",
        nameUz: "Charleston Gray",
        nameCy: "Чарлстон Грей",
        description:
          "AQSh seleksiyasi. Cho'zinchoq-oval shakli, kulrang-yashil po'stli. Transportga juda chidamli — uzoq masofaga tashishda tarvuzning shaklini saqlaydi. O'zbekistonda tijorat fermerlari orasida mashhur.",
        descriptionCy:
          "АҚШ селекцияси. Чўзинчоқ-овал шакли, кулранг-яшил пўстли. Транспортга жуда чидамли — узоқ масофага ташишда тарвузнинг шаклини сақлайди. Ўзбекистонда тижорат фермерлари орасида машҳур.",
        weight: "10–20 kg",
        season: "O'rta (75–85 kun)",
        seasonCy: "Ўрта (75–85 кун)",
        taste: "Shirin, qizil-to'q qizil go'shtli, kam urug'li",
        tasteCy: "Ширин, қизил-тўқ қизил гўштли, кам уруғли",
        shelfLife: "20–28 kun",
        shelfLifeCy: "20–28 кун",
      },
      {
        id: "tv_astrakhanskiy",
        nameUz: "Astrakhanskiy",
        nameCy: "Астраханский",
        description:
          "Rossiya (Astraxan) seleksiyasi. O'zbekistonda qadimdan o'stiriladi, mahalliy iqlimga moslashgan. Yashil fonda to'q yashil, aniq chiziqli. Namangan, Farg'ona, Surxondaryo viloyatlarida keng tarqalgan.",
        descriptionCy:
          "Россия (Астрахан) селекцияси. Ўзбекистонда қадимдан ўстирилади, маҳаллий иқлимга мослашган. Яшил фонда тўқ яшил, аниқ чизиқли. Намарган, Фарғона, Сурхондарё вилоятларида кенг тарқалган.",
        weight: "6–12 kg",
        season: "O'rta (75–80 kun)",
        seasonCy: "Ўрта (75–80 кун)",
        taste: "Shirin, to'q qizil go'shtli, sersuv",
        tasteCy: "Ширин, тўқ қизил гўштли, серсув",
        shelfLife: "14–18 kun",
        shelfLifeCy: "14–18 кун",
      },
      {
        id: "tv_shirin",
        nameUz: "Shirin (O'zbek mahalliy)",
        nameCy: "Ширин (Ўзбек маҳаллий)",
        description:
          "O'zbekiston seleksiyasi. Farg'ona vodiysi va Samarqand viloyatida ko'p o'stiriladi. Oval shaklli, yashil chiziqli. Yangi avlod fermerlar orasida ommaviylashib bormoqda. Mahalliy urug' bozorlarda topiladi.",
        descriptionCy:
          "Ўзбекистон селекцияси. Фарғона водийси ва Самарқанд вилоятида кўп ўстирилади. Овал шакли, яшил чизиқли. Янги авлод фермерлар орасида оммавийлашиб бормоқда. Маҳаллий уруғ бозорларда топилади.",
        weight: "8–15 kg",
        season: "O'rta erta (68–78 kun)",
        seasonCy: "Ўрта эрта (68–78 кун)",
        taste: "O'ta shirin (shakar 12–14%), sersuv",
        tasteCy: "Ўта ширин (шакар 12–14%), серсув",
        shelfLife: "12–16 kun",
        shelfLifeCy: "12–16 кун",
      },
      {
        id: "tv_farao_f1",
        nameUz: "Farao F1",
        nameCy: "Фараон F1",
        description:
          "Gollandiya (NUNHEMS) gidrid navi. O'zbekiston tijorat fermerlari orasida eng ommalashgan F1 navlaridan biri. Urug' do'konlarida keng sotiladi. Kasalliklarga chidamliligi yuqori.",
        descriptionCy:
          "Голландия (NUNHEMS) гибрид нави. Ўзбекистон тижорат фермерлари орасида энг оммалашган F1 навларидан бири. Уруғ дўконларида кенг сотилади. Касалликларга чидамлилиги юқори.",
        weight: "10–16 kg",
        season: "O'rta erta (65–72 kun)",
        seasonCy: "Ўрта эрта (65–72 кун)",
        taste: "Shirin, sersuv, to'q qizil go'shtli",
        tasteCy: "Ширин, серсув, тўқ қизил гўштли",
        shelfLife: "18–24 kun",
        shelfLifeCy: "18–24 кун",
      },
      {
        id: "tv_baxmal",
        nameUz: "Baxmal",
        nameCy: "Бахмал",
        description:
          "O'zbekiston davlat reestrida ro'yxatga olingan mahalliy nav. Samarqand viloyati seleksiya stantsiyasida yaratilgan. Jizzax va Samarqand viloyatlarida keng tarqalgan. Issiq va qurg'oq iqlimga moslashgan.",
        descriptionCy:
          "Ўзбекистон давлат реестрида рўйхатга олинган маҳаллий нав. Самарқанд вилояти селекция станциясида яратилган. Жиззах ва Самарқанд вилоятларида кенг тарқалган. Иссиқ ва қурғоқ иқлимга мослашган.",
        weight: "7–13 kg",
        season: "O'rta (72–80 kun)",
        seasonCy: "Ўрта (72–80 кун)",
        taste: "Shirin, mazali, qizil go'shtli",
        tasteCy: "Ширин, мазали, қизил гўштли",
        shelfLife: "14–20 kun",
        shelfLifeCy: "14–20 кун",
      },
      {
        id: "tv_laylo",
        nameUz: "Laylo",
        nameCy: "Лайло",
        description:
          "O'zbekiston seleksiyasi. Toshkent va Namangan viloyatlarida keng tarqalgan. Oval shaklli, yashil fonda to'q yashil chiziqli. Mahalliy bozorda yuqori narxda sotiladi. Urug' respublika seleksiya stantsiyasidan olinadi.",
        descriptionCy:
          "Ўзбекистон селекцияси. Тошкент ва Намарган вилоятларида кенг тарқалган. Овал шакли, яшил фонда тўқ яшил чизиқли. Маҳаллий бозорда юқори нархда сотилади. Уруғ республика селекция станциясидан олинади.",
        weight: "9–14 kg",
        season: "O'rta (73–80 kun)",
        seasonCy: "Ўрта (73–80 кун)",
        taste: "Shirin, mazali, pushti-qizil go'shtli",
        tasteCy: "Ширин, мазали, пушти-қизил гўштли",
        shelfLife: "15–20 kun",
        shelfLifeCy: "15–20 кун",
      },
      {
        id: "tv_mirzo",
        nameUz: "Mirzo",
        nameCy: "Мирзо",
        description:
          "Farg'ona vodiysi mahalliy navi. Asosan Andijon, Namangan, Farg'ona viloyatlarida o'stiriladi. Mahalliy urug' bozorlarida topiladi. Vodiy iqlimiga mukammal moslashgan, issiq va namlikka chidamli.",
        descriptionCy:
          "Фарғона водийси маҳаллий нави. Асосан Андижон, Намарган, Фарғона вилоятларида ўстирилади. Маҳаллий уруғ бозорларида топилади. Водий иқлимига мукаммал мослашган, иссиқ ва намликка чидамли.",
        weight: "8–15 kg",
        season: "O'rta (75–82 kun)",
        seasonCy: "Ўрта (75–82 кун)",
        taste: "Juda shirin, to'q qizil, sersuv",
        tasteCy: "Жуда ширин, тўқ қизил, серсув",
        shelfLife: "12–18 kun",
        shelfLifeCy: "12–18 кун",
      },
      {
        id: "tv_khanzade",
        nameUz: "Xanzoda",
        nameCy: "Хanzoda",
        description:
          "Xorazm viloyati an'anaviy navi. Xorazm va Qoraqalpog'iston sharoitiga moslashgan. Oval shaklli, qalın po'stli — uzoq saqlashga yaroqli. Xorazm bozorlarida alohida o'rin tutadi.",
        descriptionCy:
          "Хоразм вилояти анъанавий нави. Хоразм ва Қорақалпоғистон шароитига мослашган. Овал шакли, қалın пўстли — узоқ сақлашга яроқли. Хоразм бозорларида алоҳида ўрин тутади.",
        weight: "10–18 kg",
        season: "Kech (85–95 kun)",
        seasonCy: "Кеч (85–95 кун)",
        taste: "Shirin, to'q qizil, kamsuv go'shtli",
        tasteCy: "Ширин, тўқ қизил, камсув гўштли",
        shelfLife: "25–35 kun",
        shelfLifeCy: "25–35 кун",
      },
      {
        id: "tv_dubok",
        nameUz: "Dubok",
        nameCy: "Дубок",
        description:
          "Rossiya seleksiyasi, O'zbekistonda keng tarqalgan. Kichik yumaloq meva, yo'l bo'yi savdosi uchun ideal. Erta pishadigan, jadal o'sadigan. Barcha viloyatlardagi urug' do'konlarida topiladi.",
        descriptionCy:
          "Россия селекцияси, Ўзбекистонда кенг тарқалган. Кичик юмалоқ мева, йўл бўйи савдоси учун идеал. Эрта пишадиган, жадал ўсадиган. Барча вилоятлардаги уруғ дўконларида топилади.",
        weight: "3–5 kg",
        season: "Erta (60–68 kun)",
        seasonCy: "Эрта (60–68 кун)",
        taste: "Shirin, qizil go'shtli, sersuv",
        tasteCy: "Ширин, қизил гўштли, серсув",
        shelfLife: "8–12 kun",
        shelfLifeCy: "8–12 кун",
      },
      {
        id: "tv_rassvet",
        nameUz: "Rassvet",
        nameCy: "Рассвет",
        description:
          "Rossiya seleksiyasi. O'zbekiston urug' bozorlarida muntazam sotiladi. Yumaloq shaklli, yashil chiziqli. Shimoliy Rossiya iqlimida yaratilgan bo'lsa-da, O'zbekiston sharoitida yaxshi hosil beradi.",
        descriptionCy:
          "Россия селекцияси. Ўзбекистон уруғ бозорларида мунтазам сотилади. Юмалоқ шакли, яшил чизиқли. Шимолий Россия иқлимида яратилган бўлса-да, Ўзбекистон шароитида яхши ҳосил беради.",
        weight: "6–10 kg",
        season: "Erta (62–70 kun)",
        seasonCy: "Эрта (62–70 кун)",
        taste: "Shirin, sersuv, qizil go'shtli",
        tasteCy: "Ширин, серсув, қизил гўштли",
        shelfLife: "10–15 kun",
        shelfLifeCy: "10–15 кун",
      },
      {
        id: "tv_oqtarvuz",
        nameUz: "Oq tarvuz (Oq go'shtli)",
        nameCy: "Оқ тарвуз (Оқ гўштли)",
        description:
          "O'rta Osiyo an'anaviy navi. O'zbekistonda qadimdan o'stirilgan, Samarqand va Buxoro viloyatlarida hali ham topiladi. Qizil navlarga nisbatan shakar miqdori farqli. Asosan mahalliy iste'mol uchun.",
        descriptionCy:
          "Ўрта Осиё анъанавий нави. Ўзбекистонда қадимдан ўстирилган, Самарқанд ва Бухоро вилоятларида ҳали ҳам топилади. Қизил навларга нисбатан шакар миqdori farqli. Асосан маҳаллий истеъмол учун.",
        weight: "7–12 kg",
        season: "O'rta (78–85 kun)",
        seasonCy: "Ўрта (78–85 кун)",
        taste: "Kamshirin, oq-sariq go'shtli, o'ziga xos ta'm",
        tasteCy: "Камширин, оқ-сариқ гўштли, ўзига хос таъм",
        shelfLife: "20–30 kun",
        shelfLifeCy: "20–30 кун",
      },
      {
        id: "tv_kolkhoznitsa_t",
        nameUz: "Kolkhoznitsa (Tarvuz turi)",
        nameCy: "Колхозница (Тарвуз тури)",
        description:
          "Sovet seleksiyasi, hali ham O'zbekiston urug' bozorlarida uchraydi. Asosan erta hosil uchun ekiladi. Kichik yumaloq meva. Zamonaviy navlarga nisbatan hosildorligi past, lekin ekish xarajati kam.",
        descriptionCy:
          "Совет селекцияси, ҳали ҳам Ўзбекистон уруғ бозорларида учрайди. Асосан эрта ҳосил учун ekiladi. Кичик юмалоқ мева. Замонавий навларга нисбатан ҳосилдорлиги паст, лекин экиш харажати кам.",
        weight: "2–4 kg",
        season: "Erta (55–65 kun)",
        seasonCy: "Эрта (55–65 кун)",
        taste: "Shirin, sariq-to'q sariq go'shtli",
        tasteCy: "Ширин, сариқ-тўқ сариқ гўштли",
        shelfLife: "7–10 kun",
        shelfLifeCy: "7–10 кун",
      },
      {
        id: "tv_topgun_f1",
        nameUz: "Top Gun F1",
        nameCy: "Топ Ган F1",
        description:
          "Tijorat gidrid navi. O'zbekiston yirik fermer xo'jaliklarida qo'llaniladi. Bir tekis pishishi va yuqori hosildorligi bilan ajralib turadi. Ko'plab agrofirma va urug' kompaniyalari tarqatadi.",
        descriptionCy:
          "Тижорат гибрид нави. Ўзбекистон йирик фермер хўжаликларида қўлланилади. Бир текис пишиши ва юқори ҳосилдорлиги билан ажралиб туради. Кўплаб агрофирма ва уруғ компаниялари тарқатади.",
        weight: "9–14 kg",
        season: "O'rta (70–78 kun)",
        seasonCy: "Ўрта (70–78 кун)",
        taste: "Shirin, to'q qizil go'shtli, qattiq po'stli",
        tasteCy: "Ширин, тўқ қизил гўштли, қаттиқ пўстли",
        shelfLife: "20–26 kun",
        shelfLifeCy: "20–26 кун",
      },
      {
        id: "tv_zarnigor",
        nameUz: "Zarnigor",
        nameCy: "Зарнигор",
        description:
          "O'zbekiston seleksiya stantsiyalarida yaratilgan mahalliy nav. Asosan Qashqadaryo va Surxondaryo viloyatlarida keng tarqalgan. Janubiy O'zbekistonning issiq iqlimiga moslashgan.",
        descriptionCy:
          "Ўзбекистон селекция станцияларида яратилган маҳаллий нав. Асосан Қашқадарё ва Сурхондарё вилоятларида кенг тарқалган. Жанубий Ўзбекистоннинг иссиқ иқлимига мослашган.",
        weight: "10–17 kg",
        season: "O'rta (72–80 kun)",
        seasonCy: "Ўрта (72–80 кун)",
        taste: "Shirin, mazali, to'q qizil go'shtli",
        tasteCy: "Ширин, мазали, тўқ қизил гўштли",
        shelfLife: "15–22 kun",
        shelfLifeCy: "15–22 кун",
      },
      {
        id: "tv_baron_f1",
        nameUz: "Baron F1",
        nameCy: "Барон F1",
        description:
          "Tijorat gidrid navi. O'zbekiston urug' do'konlarida sotiladi. Standart savdo-tijorat tarvuzi sifatida mashhur. Fuzarioz kasalligiga chidamli geni mavjud — bu O'zbekiston sharoitida muhim.",
        descriptionCy:
          "Тижорат гибрид нави. Ўзбекистон уруғ дўконларида сотилади. Стандарт савдо-тижорат тарвузи сифатида машҳур. Фузариоз касаллигига чидамли гени мавжуд — бу Ўзбекистон шароитида муҳим.",
        weight: "9–13 kg",
        season: "O'rta erta (68–75 kun)",
        seasonCy: "Ўрта эрта (68–75 кун)",
        taste: "Shirin, sersuv, qizil go'shtli",
        tasteCy: "Ширин, серсув, қизил гўштли",
        shelfLife: "16–22 kun",
        shelfLifeCy: "16–22 кун",
      },
      {
        id: "tv_ali_baba",
        nameUz: "Ali Baba",
        nameCy: "Али Баба",
        description:
          "O'rta Osiyo mintaqaviy navi. Asosan Farg'ona va Namangan viloyatlarining past tog' oldi hududlarida o'stiriladi. Mahalliy urug' bozorlarida topiladi. Fermerlar orasida 'Ali Baba tarvuzi' nomi bilan mashhur.",
        descriptionCy:
          "Ўрта Осиё минтақавий нави. Асосан Фарғона ва Намарган вилоятларининг паст тоғ олди ҳудудларида ўстирилади. Маҳаллий уруғ бозорларида топилади.",
        weight: "12–20 kg",
        season: "Kech (85–95 kun)",
        seasonCy: "Кеч (85–95 кун)",
        taste: "Shirin, sersuv, qizil go'shtli, qalın po'stli",
        tasteCy: "Ширин, серсув, қизил гўштли, қалın пўстли",
        shelfLife: "22–30 kun",
        shelfLifeCy: "22–30 кун",
      },
      {
        id: "tv_gofman",
        nameUz: "Gofman",
        nameCy: "Гофман",
        description:
          "O'zbekiston urug' bozorlarida 'Gofman' nomi bilan mashhur nav. Asosan Toshkent, Sirdaryo viloyatlarida tarqalgan. Mahalliy fermerlar bu navni ko'p yillik tajriba bilan tanlagan.",
        descriptionCy:
          "Ўзбекистон уруғ бозорларида 'Гофман' номи билан машҳур нав. Асосан Тошкент, Сирдарё вилоятларида тарқалган. Маҳаллий фермерлар бу навни кўп йиллик тажриба билан танлаган.",
        weight: "8–14 kg",
        season: "O'rta (73–80 kun)",
        seasonCy: "Ўрта (73–80 кун)",
        taste: "Shirin, qizil go'shtli, sersuv",
        tasteCy: "Ширин, қизил гўштли, серсув",
        shelfLife: "14–20 kun",
        shelfLifeCy: "14–20 кун",
      },
      {
        id: "tv_ozbek",
        nameUz: "O'zbek tarvuzi (Mahalliy)",
        nameCy: "Ўзбек тарвузи (Маҳаллий)",
        description:
          "Har bir viloyatda o'zining mahalliy tarvuz navi mavjud — fermerlar yildan-yilga o'z urug'larini saqlab, tanlama o'tkazgan. Bu navlar xarid qilinmaydi — qo'shnilardan yoki bozordan urug' olinadi. Iqlimga eng yaxshi moslashgan.",
        descriptionCy:
          "Ҳар бир вилоятда ўзининг маҳаллий тарвуз нави мавжуд — фермерлар йилдан-йилга ўз уруғларини сақлаб, танлама ўтказган. Бу навлар харид қилинмайди — қўшниларdan ёки бозордан уруғ олинади.",
        weight: "7–15 kg",
        season: "O'rta (75–85 kun)",
        seasonCy: "Ўрта (75–85 кун)",
        taste: "Juda shirin, mazali, sersuv — har nav o'ziga xos",
        tasteCy: "Жуда ширин, мазали, серсув — ҳар нав ўзига хос",
        shelfLife: "12–20 kun",
        shelfLifeCy: "12–20 кун",
      },
      {
        id: "tv_dolbi",
        nameUz: "Dolbi",
        nameCy: "Долби",
        description:
          "O'zbekiston bozorida va urug' do'konlarida 'Dolbi' nomi bilan tanilgan nav. Oval-yumaloq shaklli, yashil fonda to'q yashil chiziqli. Toshkent, Sirdaryo, Jizzax viloyatlarida keng tarqalgan. Yuqori hosildorligi va seruvligi bilan mashhur.",
        descriptionCy:
          "Ўзбекистон бозорида ва уруғ дўконларида 'Долби' номи билан танилган нав. Овал-юмалоқ шакли, яшил фонда тўқ яшил чизиқли. Тошкент, Сирдарё, Жиззах вилоятларида кенг тарқалган.",
        weight: "9–16 kg",
        season: "O'rta erta (68–76 kun)",
        seasonCy: "Ўрта эрта (68–76 кун)",
        taste: "Shirin, sersuv, to'q qizil go'shtli",
        tasteCy: "Ширин, серсув, тўқ қизил гўштли",
        shelfLife: "12–18 kun",
        shelfLifeCy: "12–18 кун",
      },
      {
        id: "tv_hollar",
        nameUz: "Hollar",
        nameCy: "Холлар",
        description:
          "O'zbekiston mahalliy urug' bozorlarida 'Hollar' nomi bilan sotiluvchi nav. Farg'ona vodiysi va Namangan viloyatida ko'proq uchraydi. Qo'ng'ir-yashil po'stli, yirik mevali. Fermerlar bu navni ko'p yillik tajriba asosida tanlashgan.",
        descriptionCy:
          "Ўзбекистон маҳаллий уруғ бозорларида 'Холлар' номи билан сотилувчи нав. Фарғона водийси ва Намарган вилоятида кўпроқ учрайди. Қўнғир-яшил пўстли, йирик мевали.",
        weight: "10–18 kg",
        season: "O'rta (73–82 kun)",
        seasonCy: "Ўрта (73–82 кун)",
        taste: "Shirin, mazali, to'q qizil go'shtli, transportga chidamli",
        tasteCy: "Ширин, мазали, тўқ қизил гўштли, транспортга чидамли",
        shelfLife: "18–25 kun",
        shelfLifeCy: "18–25 кун",
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // QOVUN — O'zbekiston bozorida haqiqatan sotiluvchi navlar (2026)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "qovun",
    nameUz: "QOVUN 🍈",
    nameCy: "ҚОВУН 🍈",
    emoji: "🍈",
    varieties: [
      {
        id: "qv_torpedo",
        nameUz: "Torpedo",
        nameCy: "Торпедо",
        description:
          "O'zbekistonning eng mashhur an'anaviy navi. Cho'zinchoq, torpeda shaklli. Toshkent, Namangan, Sirdaryo viloyatlarida keng tarqalgan. Xalqaro bozorda 'O'zbek qovuni' sifatida eksport qilinadi.",
        descriptionCy:
          "Ўзбекистоннинг энг машҳур анъанавий нави. Чўзинчоқ, торпеда шакли. Тошкент, Намарган, Сирдарё вилоятларида кенг тарқалган. Халқаро бозорда 'Ўзбек қовуни' сифатида экспорт қилинади.",
        weight: "5–12 kg",
        season: "O'rta kech (90–100 kun)",
        seasonCy: "Ўрта кеч (90–100 кун)",
        taste: "Juda shirin (18–20% shakar), xushbo'y, oq-sariq go'shti",
        tasteCy: "Жуда ширин (18–20% шакар), хушбўй, оқ-сариқ гўшти",
        shelfLife: "30–60 kun",
        shelfLifeCy: "30–60 кун",
      },
      {
        id: "qv_mirzachol",
        nameUz: "Mirzachol sariq",
        nameCy: "Мирзачўл сариқ",
        description:
          "Mirzachol vodiysi (Jizzax–Sirdaryo) seleksiyasi. Sariq po'stli, oval shaklli. Ushbu naving urug'i asosan Jizzax va Sirdaryo viloyatlarida sotiladi. Qurg'oq va issiq sharoitda ajoyib hosil beradi.",
        descriptionCy:
          "Мирзачўл водийси (Жиззах–Сирдарё) селекцияси. Сариқ пўстли, овал шакли. Ушбу навнинг уруғи асосан Жиззах ва Сирдарё вилоятларида сотилади. Қурғоқ ва иссиқ шароитда ажойиб ҳосил беради.",
        weight: "4–8 kg",
        season: "O'rta (78–88 kun)",
        seasonCy: "Ўрта (78–88 кун)",
        taste: "O'ta shirin, asal hidi, sariq go'shtli",
        tasteCy: "Ўта ширин, асал ҳиди, сариқ гўштли",
        shelfLife: "20–40 kun",
        shelfLifeCy: "20–40 кун",
      },
      {
        id: "qv_ameri",
        nameUz: "Ameri",
        nameCy: "Амери",
        description:
          "Markaziy Osiyo an'anaviy navi, O'rta Sharq mamlakatlari bilan birga O'zbekistonda ham keng tarqalgan. Oval shaklli, yashil-sariq po'stli. Toshkent va Farg'ona viloyatlarida faol o'stiriladi.",
        descriptionCy:
          "Марказий Осиё анъанавий нави. Овал шакли, яшил-сариқ пўстли. Тошкент ва Фарғона вилоятларида фаол ўстирилади.",
        weight: "3–7 kg",
        season: "O'rta (75–85 kun)",
        seasonCy: "Ўрта (75–85 кун)",
        taste: "Shirin, xushbo'y, oq-sariq go'shtli",
        tasteCy: "Ширин, хушбўй, оқ-сариқ гўштли",
        shelfLife: "20–30 kun",
        shelfLifeCy: "20–30 кун",
      },
      {
        id: "qv_gurvak",
        nameUz: "Gurvak",
        nameCy: "Гурвак",
        description:
          "O'zbekistonning eng qadimiy mahalliy navlaridan biri. Mayda, yumaloq yoki oval shaklli. Bozorga erta chiqishda afzallik beradi. Barcha viloyat urug' bozorlarida topiladi. Ko'chat bilan ham, to'g'ridan-to'g'ri ham ekiladi.",
        descriptionCy:
          "Ўзбекистоннинг энг қадимий маҳаллий навларидан бири. Майда, юмалоқ ёки овал шакли. Бозорга эрта чиқишда афзалlik beradi. Барча вилоят уруғ бозорларида топилади.",
        weight: "1–3 kg",
        season: "Erta (55–65 kun)",
        seasonCy: "Эрта (55–65 кун)",
        taste: "Shirin, sersuv, erta hosil — yoqimli hid",
        tasteCy: "Ширин, серсув, эрта ҳосил — ёқимли ҳид",
        shelfLife: "7–14 kun",
        shelfLifeCy: "7–14 кун",
      },
      {
        id: "qv_ichkimar",
        nameUz: "Ichkimar",
        nameCy: "Ичкимар",
        description:
          "O'zbekiston an'anaviy navi. Farg'ona vodiysi va Surxondaryo viloyatida keng tarqalgan. Oval shaklli, sariq-yashil po'stli, go'shti qalin, sersuv. Mahalliy bozorlarda alohida talabgir.",
        descriptionCy:
          "Ўзбекистон анъанавий нави. Фарғона водийси ва Сурхондарё вилоятида кенг тарқалган. Овал шакли, сариқ-яшил пўстли, гўшти қалин, серсув. Маҳаллий бозорларда алоҳида талабгир.",
        weight: "3–8 kg",
        season: "O'rta (80–90 kun)",
        seasonCy: "Ўрта (80–90 кун)",
        taste: "O'ta shirin, asal ta'mi, qalin sariq go'shtli",
        tasteCy: "Ўта ширин, асал таъми, қалин сариқ гўштли",
        shelfLife: "15–25 kun",
        shelfLifeCy: "15–25 кун",
      },
      {
        id: "qv_oq_qovun",
        nameUz: "Oq qovun",
        nameCy: "Оқ қовун",
        description:
          "O'rta Osiyo an'anaviy navi. Oq-sariq po'stli, oval shaklli. Samarqand, Buxoro va Qashqadaryo viloyatlarida asrlar davomida o'stirilgan. Mahalliy bazarlarda 'oq qovun' nomi bilan tanilgan.",
        descriptionCy:
          "Ўрта Осиё анъанавий нави. Оқ-сариқ пўстли, овал шакли. Самарқанд, Бухоро ва Қашқадарё вилоятларида асрлар давомида ўстирилган. Маҳаллий базарларда 'оқ қовун' номи билан танилган.",
        weight: "2–5 kg",
        season: "O'rta (75–85 kun)",
        seasonCy: "Ўрта (75–85 кун)",
        taste: "Shirin, oq go'shtli, yoqimli hid",
        tasteCy: "Ширин, оқ гўштли, ёқимли ҳид",
        shelfLife: "20–35 kun",
        shelfLifeCy: "20–35 кун",
      },
      {
        id: "qv_samarqand",
        nameUz: "Samarqand qovuni",
        nameCy: "Самарқанд қовуни",
        description:
          "Samarqand viloyatining mintaqaviy navi. Sariq-to'q sariq po'stli. Samarqand bozorida alohida talabgir, mahalliy fermerlar asrlar davomida navni saqlab kelgan. Ko'proq eksport va sovg'a sifatida qo'llaniladi.",
        descriptionCy:
          "Самарқанд вилоятининг минтақавий нави. Сариқ-тўқ сариқ пўстли. Самарқанд бозорида алоҳида талабгир, маҳаллий фермерлар асрлар давомида навни сақлаб келган.",
        weight: "4–9 kg",
        season: "Kech (90–105 kun)",
        seasonCy: "Кеч (90–105 кун)",
        taste: "Juda shirin, xushbo'y, oq-sariq mazali go'shtli",
        tasteCy: "Жуда ширин, хушбўй, оқ-сариқ мазали гўштли",
        shelfLife: "35–60 kun",
        shelfLifeCy: "35–60 кун",
      },
      {
        id: "qv_bukhara",
        nameUz: "Buxoro qovuni",
        nameCy: "Бухоро қовуни",
        description:
          "Buxoro va Navoiy viloyatlarining mintaqaviy navi. Qurg'oq iqlimda ajoyib hosil beradi. Sariq-to'q sariq po'stli, qalin devorli. Buxoro bozorida 'Buxoro qovuni' nomi bilan sotiladi.",
        descriptionCy:
          "Бухоро ва Навоий вилоятларининг минтақавий нави. Қурғоқ иқлимда ажойиб ҳосил беради. Сариқ-тўқ сариқ пўстли, қалин деворли. Бухоро бозорида 'Бухоро қовуни' номи билан сотилади.",
        weight: "5–10 kg",
        season: "Kech (95–110 kun)",
        seasonCy: "Кеч (95–110 кун)",
        taste: "O'ta shirin, mazali, uzoq saqlanganda ham shirin",
        tasteCy: "Ўта ширин, мазали, узоқ сақлангanda ham shirin",
        shelfLife: "40–90 kun",
        shelfLifeCy: "40–90 кун",
      },
      {
        id: "qv_khorazm_sham",
        nameUz: "Xorazm Sham",
        nameCy: "Хоразм Шам",
        description:
          "Xorazm viloyatining qadimiy navi. Cho'zinchoq, qalin po'stli. Qishda ham saqlanadi — yanvargacha. Xorazm fermerlarining faxri. Rossiya va O'rta Sharq mamlakatlariga eksport qilinadi.",
        descriptionCy:
          "Хоразм вилоятининг қадимий нави. Чўзинчоқ, қалин пўстли. Қишда ҳам сақланади — январгача. Хоразм фермерларининг фахри. Россия ва Ўрта Шарқ мамлакатларига экспорт қилинади.",
        weight: "3–7 kg",
        season: "Kech (100–115 kun)",
        seasonCy: "Кеч (100–115 кун)",
        taste: "Shirin, xushbo'y, oq-sariq go'shtli",
        tasteCy: "Ширин, хушбўй, оқ-сариқ гўштли",
        shelfLife: "60–120 kun",
        shelfLifeCy: "60–120 кун",
      },
      {
        id: "qv_galliya_f1",
        nameUz: "Galliya F1",
        nameCy: "Галлия F1",
        description:
          "Isroil (Hazera) gidrid navi. O'zbekiston issiqxona va plyonkali fermerchiliklarida qo'llaniladi. Yumaloq, to'r naqshli po'stli. Toshkent va Farg'ona viloyatlarida issiqxona fermerlar orasida mashhur.",
        descriptionCy:
          "Исроил (Hazera) гибрид нави. Ўзбекистон иссиқхона ва плёнкали фермерчиликларида қўлланилади. Юмалоқ, тўр нақшли пўстли. Тошкент ва Фарғона вилоятларида иссиқхона фермерлар орасида машҳур.",
        weight: "1–2 kg",
        season: "Erta (55–65 kun)",
        seasonCy: "Эрта (55–65 кун)",
        taste: "Juda shirin, xushbo'y, yashil-sariq go'shtli",
        tasteCy: "Жуда ширин, хушбўй, яшил-сариқ гўштли",
        shelfLife: "14–21 kun",
        shelfLifeCy: "14–21 кун",
      },
      {
        id: "qv_ananas",
        nameUz: "Ananas qovun",
        nameCy: "Ананас қовун",
        description:
          "O'rta Osiyo mintaqaviy navi. Ananas hidigiga o'xshash xushbo'y hidi bor. Sirdaryo va Toshkent viloyatlarida ko'proq uchraydi. Bozorda alohida narxda sotiladi. Urug'i mahalliy bozorlardan olinadi.",
        descriptionCy:
          "Ўрта Осиё минтақавий нави. Ананас ҳидига ўхшаш хушбўй ҳиди бор. Сирдарё ва Тошкент вилоятларида кўпроқ учрайди. Бозорда алоҳида нархда сотилади.",
        weight: "2–5 kg",
        season: "O'rta (78–88 kun)",
        seasonCy: "Ўрта (78–88 кун)",
        taste: "O'ta shirin, ananas hidi, sariq go'shtli",
        tasteCy: "Ўта ширин, ананас ҳиди, сариқ гўштли",
        shelfLife: "15–25 kun",
        shelfLifeCy: "15–25 кун",
      },
      {
        id: "qv_zard",
        nameUz: "Zard qovun",
        nameCy: "Зард қовун",
        description:
          "'Zard' — forscha sariq. O'rta Osiyo an'anaviy sariq po'stli navlaridan biri. Asosan Surxondaryo va Qashqadaryo viloyatlarida keng tarqalgan. Mahalliy qishloq bozorlarida alohida sotiladi.",
        descriptionCy:
          "'Зард' — форсча сариқ. Ўрта Осиё анъанавий сариқ пўстли навларидан бири. Асосан Сурхондарё ва Қашқадарё вилоятларида кенг тарқалган. Маҳаллий қишлоқ бозорларида алоҳида сотилади.",
        weight: "3–7 kg",
        season: "O'rta kech (85–95 kun)",
        seasonCy: "Ўрта кеч (85–95 кун)",
        taste: "Shirin, sariq go'shtli, o'ziga xos ta'm",
        tasteCy: "Ширин, сариқ гўштли, ўзига хос таъм",
        shelfLife: "25–45 kun",
        shelfLifeCy: "25–45 кун",
      },
      {
        id: "qv_xandak",
        nameUz: "Xandak",
        nameCy: "Хандак",
        description:
          "Farg'ona vodiysi mintaqaviy navi. Andijon va Namangan viloyatlarida o'stiriladi. Oval, yashil-sariq po'stli. Vodiy iqlimiga moslashgan, issiq va namliq sharoitni yaxshi ko'radi.",
        descriptionCy:
          "Фарғона водийси минтақавий нави. Андижон ва Намарган вилоятларида ўстирилади. Овал, яшил-сариқ пўстли. Водий иқлимига мослашган, иссиқ ва намлиқ шароитни яхши кўради.",
        weight: "4–9 kg",
        season: "O'rta (82–92 kun)",
        seasonCy: "Ўрта (82–92 кун)",
        taste: "Shirin, sersuv, oq-sariq go'shtli, xushbo'y",
        tasteCy: "Ширин, серсув, оқ-сариқ гўштли, хушбўй",
        shelfLife: "20–35 kun",
        shelfLifeCy: "20–35 кун",
      },
      {
        id: "qv_chille",
        nameUz: "Chille qovun",
        nameCy: "Чилле қовун",
        description:
          "Yoz o'rtasida (chille davrida) pishishi bilan mashhur nav. O'zbekistonda 'chille qovun' nomi bilan tanilgan — iyul-avgust oylarida bozorga chiqadi. Toshkent va Sirdaryo viloyatlarida mashhur.",
        descriptionCy:
          "Yoz o'rtasida (chille davrida) pishishi bilan mashhur нав. Ўзбекистонда 'чилле қовун' номи билан танилган — июль-август ойларида бозорга чиқади. Тошкент ва Сирдарё вилоятларида машҳур.",
        weight: "3–6 kg",
        season: "O'rta erta (70–80 kun)",
        seasonCy: "Ўрта эрта (70–80 кун)",
        taste: "Shirin, sersuv, sariq-oq go'shtli",
        tasteCy: "Ширин, серсув, сариқ-оқ гўштли",
        shelfLife: "12–20 kun",
        shelfLifeCy: "12–20 кун",
      },
      {
        id: "qv_kolkhoznitsa",
        nameUz: "Kolkhoznitsa",
        nameCy: "Колхозница",
        description:
          "Sovet seleksiyasi. Hali ham barcha viloyat urug' do'konlarida sotiladi. Kichik yumaloq shakli, sariq po'stli. Erta va arzon hosil uchun dehqonlar ishlatadi. Tadbirkorlikdan ko'ra shaxsiy iste'molga mos.",
        descriptionCy:
          "Совет селекцияси. Ҳали ҳам барча вилоят уруғ дўконларида сотилади. Кичик юмалоқ шакли, сариқ пўстли. Эрта ва арзон ҳосил учун деҳқонлар ишлатади.",
        weight: "1–2 kg",
        season: "Erta (55–62 kun)",
        seasonCy: "Эрта (55–62 кун)",
        taste: "Shirin, xushbo'y, sariq go'shtli",
        tasteCy: "Ширин, хушбўй, сариқ гўштли",
        shelfLife: "10–18 kun",
        shelfLifeCy: "10–18 кун",
      },
      {
        id: "qv_ayniy",
        nameUz: "Ayniy",
        nameCy: "Айний",
        description:
          "Tojikiston-O'zbekiston chegarasi hududlarida tarqalgan nav. Surxondaryo va Qashqadaryo viloyatlarida uchraydi. Sariq-yashil po'stli. Mahalliy fermerlar tomonidan avloddan-avlodga o'tkazib kelingan.",
        descriptionCy:
          "Тожикистон-Ўзбекистон чегараси ҳудудларида тарқалган нав. Сурхондарё ва Қашқадарё вилоятларида учрайди. Сариқ-яшил пўстли. Маҳаллий фермерлар томонидан авлоддан-авлодга ўтkazib kelingan.",
        weight: "3–7 kg",
        season: "O'rta (80–90 kun)",
        seasonCy: "Ўрта (80–90 кун)",
        taste: "Shirin, sariq go'shtli, yoqimli hid",
        tasteCy: "Ширин, сариқ гўштли, ёқимли ҳид",
        shelfLife: "20–30 kun",
        shelfLifeCy: "20–30 кун",
      },
      {
        id: "qv_qora_qovun",
        nameUz: "Qo'ng'ir qovun",
        nameCy: "Қўнғир қовун",
        description:
          "To'q jigarrang-yashil po'stli an'anaviy nav. Asosan Navoiy, Samarqand viloyatlarida uchraydi. Po'sti to'r naqshli, go'shti sariq. Sovuq omborxonada 2–3 oygacha saqlanishi — asosiy afzalligi.",
        descriptionCy:
          "Тўқ жигарранг-яшил пўстли анъанавий нав. Асосан Навоий, Самарқанд вилоятларида учрайди. Пўсти тўр нақшли, гўшти сариқ. Совуқ омборхонада 2–3 ойгача сақланиши — асосий афзаллиги.",
        weight: "4–8 kg",
        season: "Kech (95–105 kun)",
        seasonCy: "Кеч (95–105 кун)",
        taste: "Shirin, sariq go'shtli, uzoq saqlashga yaroqli",
        tasteCy: "Ширин, сариқ гўштли, узоқ сақлашга яроқли",
        shelfLife: "45–90 kun",
        shelfLifeCy: "45–90 кун",
      },
      {
        id: "qv_qoʻngʻiroq",
        nameUz: "Qo'ng'iroq",
        nameCy: "Қўнғироқ",
        description:
          "O'rta Osiyo mahalliy navi. Yumaloq-kengaygan shakli qo'ng'iroqqa o'xshaydi. Qashqadaryo va Surxondaryo viloyatlarida o'stiriladi. Mahalliy urug' bozorlarida mavjud.",
        descriptionCy:
          "Ўрта Осиё маҳаллий нави. Юмалоқ-кенгайган шакли қўнғироққа ўхшайди. Қашқадарё ва Сурхондарё вилоятларида ўстирилади. Маҳаллий уруғ бозорларида мавжуд.",
        weight: "2–5 kg",
        season: "O'rta (75–85 kun)",
        seasonCy: "Ўрта (75–85 кун)",
        taste: "Shirin, sariq-oq go'shtli, yoqimli",
        tasteCy: "Ширин, сариқ-оқ гўштли, ёқимли",
        shelfLife: "20–35 kun",
        shelfLifeCy: "20–35 кун",
      },
      {
        id: "qv_yangi_ozbek",
        nameUz: "Yangi O'zbek",
        nameCy: "Янги Ўзбек",
        description:
          "O'zbekiston seleksiya stantsiyalari tomonidan yangi chiqarilgan mahalliy nav. Torpedo navining zamonaviy versiyasi — kasalliklarga chidamliroq. Toshkent seleksiya stantsiyasidan urug' olinadi.",
        descriptionCy:
          "Ўзбекистон селекция станциялари томонидан янги чиқарилган маҳаллий нав. Торпедо навининг замонавий версияси — касалликларга чидамлироқ. Тошкент селекция станциясидан уруғ олинади.",
        weight: "5–10 kg",
        season: "O'rta kech (88–98 kun)",
        seasonCy: "Ўрта кеч (88–98 кун)",
        taste: "Juda shirin, xushbo'y, oq-sariq go'shtli",
        tasteCy: "Жуда ширин, хушбўй, оқ-сариқ гўштли",
        shelfLife: "35–60 kun",
        shelfLifeCy: "35–60 кун",
      },
      {
        id: "qv_dakaro",
        nameUz: "Dakaro",
        nameCy: "Дакаро",
        description:
          "O'zbekiston bozorida 'Dakaro' nomi bilan keng tanilgan nav. Samarqand, Qashqadaryo va Surxondaryo viloyatlarida faol o'stiriladi. Oval-cho'zinchoq shaklli, sariq-yashil po'stli. Mahalliy urug' bozorlarida keng sotiladi.",
        descriptionCy:
          "Ўзбекистон бозорида 'Дакаро' номи билан кенг танилган нав. Самарқанд, Қашқадарё ва Сурхондарё вилоятларида фаол ўстирилади. Овал-чўзинчоқ шакли, сариқ-яшил пўстли. Маҳаллий уруғ бозорларида кенг сотилади.",
        weight: "4–9 kg",
        season: "O'rta kech (88–100 kun)",
        seasonCy: "Ўрта кеч (88–100 кун)",
        taste: "Juda shirin, xushbo'y, sariq go'shtli, asal ta'mi",
        tasteCy: "Жуда ширин, хушбўй, сариқ гўштли, асал таъми",
        shelfLife: "25–50 kun",
        shelfLifeCy: "25–50 кун",
      },
      {
        id: "qv_airaport",
        nameUz: "Airaport",
        nameCy: "Аэропорт",
        description:
          "O'zbekistonda 'Airaport' yoki 'Аэропорт' nomi bilan mashhur nav. Temir yo'l stantsiyalari va aeroportlarda sovg'a va eksport sifatida sotiladi. Oval shaklli, to'r naqshli sariq po'stli. Toshkent va Samarqand viloyatlarida o'stiriladi.",
        descriptionCy:
          "Ўзбекистонда 'Аэропорт' номи билан машҳур нав. Темир йўл станциялари ва аэропортларда совға ва экспорт сифатида сотилади. Овал шакли, тўр нақшли сариқ пўстли. Тошкент ва Самарқанд вилоятларида ўстирилади.",
        weight: "3–7 kg",
        season: "O'rta kech (90–102 kun)",
        seasonCy: "Ўрта кеч (90–102 кун)",
        taste: "O'ta shirin (18–22% shakar), xushbo'y, oq-sariq go'shtli",
        tasteCy: "Ўта ширин (18–22% шакар), хушбўй, оқ-сариқ гўштли",
        shelfLife: "40–70 kun",
        shelfLifeCy: "40–70 кун",
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // POMIDOR — O'zbekiston bozorida haqiqatan sotiluvchi navlar (2026)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "pomidor",
    nameUz: "POMIDOR 🍅",
    nameCy: "ПОМИДОР 🍅",
    emoji: "🍅",
    varieties: [
      {
        id: "pm_rio_grande",
        nameUz: "Rio Grande",
        nameCy: "Рио Гранде",
        description:
          "Italiya seleksiyasi. O'zbekistonda eng ko'p ekiladigan pomidor navlaridan biri. Barcha viloyat urug' do'konlarida mavjud. Sanoat qayta ishlash (pasta, konserva) va bozorga mos. Bir vaqtda pishadi.",
        descriptionCy:
          "Италия селекцияси. Ўзбекистонда энг кўп ekiladigan pomidor navlaridan biri. Барча вилоят уруғ дўконларида мавжуд. Саноат қайта ишлаш ва бозорга мос. Бир вақтда пишади.",
        weight: "80–130 g",
        season: "O'rta erta (95–108 kun)",
        seasonCy: "Ўрта эрта (95–108 кун)",
        taste: "Nordon-shirin, qattiq go'shtli, transportga chidamli",
        tasteCy: "Нордон-ширин, қаттиқ гўштли, транспортга чидамли",
        shelfLife: "20–30 kun",
        shelfLifeCy: "20–30 кун",
      },
      {
        id: "pm_volgograd",
        nameUz: "Volgograd",
        nameCy: "Волгоград",
        description:
          "Rossiya seleksiyasi. O'zbekistonda uzoq yillardan beri o'stiriladi. Barcha viloyat urug' do'konlarida sotiladi. Issiqqa chidamli, ochiq dala uchun mos. Yirik yumaloq mevali.",
        descriptionCy:
          "Россия селекцияси. Ўзбекистонда узоқ йиллардан бери ўстирилади. Барча вилоят уруғ дўконларида сотилади. Иссиққа чидамли, очиқ дала учун мос. Йирик юмалоқ мевали.",
        weight: "150–280 g",
        season: "O'rta (100–115 kun)",
        seasonCy: "Ўрта (100–115 кун)",
        taste: "Shirin-nordon, etli, mazali",
        tasteCy: "Ширин-нордон, этли, мазали",
        shelfLife: "12–18 kun",
        shelfLifeCy: "12–18 кун",
      },
      {
        id: "pm_de_barao",
        nameUz: "De Barao",
        nameCy: "Де Барао",
        description:
          "Kichik oval mevali, barcha viloyat urug' do'konlarida sotiladi. Kasalliklarga chidamliligi yuqori — fitoftor va fuzariozga kam chalinadi. Salat va konserva uchun mos. Determinate tur.",
        descriptionCy:
          "Кичик овал мевали, барча вилоят уруғ дўконларида сотилади. Касалликларга чидамлилиги юқори. Салат ва консерва учун мос. Детерминат тур.",
        weight: "50–90 g",
        season: "O'rta (100–112 kun)",
        seasonCy: "Ўрта (100–112 кун)",
        taste: "Shirin, qattiq, mazali, uzoq saqlanadi",
        tasteCy: "Ширин, қаттиқ, мазали, узоқ сақланади",
        shelfLife: "25–35 kun",
        shelfLifeCy: "25–35 кун",
      },
      {
        id: "pm_sanka",
        nameUz: "Sanka",
        nameCy: "Санка",
        description:
          "Rossiya seleksiyasi. O'zbekistonda eng erta pishadigan navlardan biri. Erta bozorga chiqish uchun ideal. Barcha viloyat urug' do'konlarida sotiladi. Ko'chat bilan ochiq dalaga o'tkaziladi.",
        descriptionCy:
          "Россия селекцияси. Ўзбекистонда энг эрта пишадиган навлардан бири. Эрта бозорга чиқиш учун идеал. Барча вилоят уруғ дўконларида сотилади.",
        weight: "60–100 g",
        season: "Erta (82–95 kun)",
        seasonCy: "Эрта (82–95 кун)",
        taste: "Shirin, sersuv, qizil, yoqimli",
        tasteCy: "Ширин, серсув, қизил, ёқимли",
        shelfLife: "8–12 kun",
        shelfLifeCy: "8–12 кун",
      },
      {
        id: "pm_hokiz_yuragi",
        nameUz: "Ho'kiz yuragi",
        nameCy: "Ҳўкиз юраги",
        description:
          "Yuraksimon yirik mevali nav. O'zbekiston qishloq bozorlarida alohida talabgir. Barcha urug' do'konlarida sotiladi. Etli go'shti bilan ajralib turadi. Salat uchun ideal.",
        descriptionCy:
          "Юракшакли йирик мевали нав. Ўзбекистон қишлоқ бозорларида алоҳида талабgir. Барча уруғ дўконларида сотилади. Этли гўшти билан ажралиб туради. Салат учун идеал.",
        weight: "300–600 g",
        season: "O'rta (110–122 kun)",
        seasonCy: "Ўрта (110–122 кун)",
        taste: "Juda shirin, etli, kamkislotali, mazali",
        tasteCy: "Жуда ширин, этли, камкислотали, мазали",
        shelfLife: "8–12 kun",
        shelfLifeCy: "8–12 кун",
      },
      {
        id: "pm_novichok",
        nameUz: "Novichok",
        nameCy: "Новичок",
        description:
          "Erta pishadigan, tez hosil beradigan nav. O'zbekiston urug' do'konlarida keng sotiladi. Ochiq dala uchun mos, determinate tur. Kichik fermer xo'jaliklari va shaxsiy bog'lar uchun qulay.",
        descriptionCy:
          "Эрта пишадиган, тез ҳосил берадиган нав. Ўзбекистон уруғ дўконларида кенг сотилади. Очиқ дала учун мос, детерминат тур.",
        weight: "80–130 g",
        season: "Erta (85–98 kun)",
        seasonCy: "Эрта (85–98 кун)",
        taste: "Shirin, sersuv, qizil",
        tasteCy: "Ширин, серсув, қизил",
        shelfLife: "8–13 kun",
        shelfLifeCy: "8–13 кун",
      },
      {
        id: "pm_ranniy83",
        nameUz: "Ranniy-83",
        nameCy: "Ранний-83",
        description:
          "Sovet seleksiyasi klassik navi. O'zbekistonda hali ham keng o'stiriladi. Barcha viloyatda urug' mavjud. Erta-o'rta pishadigan, stabil hosildor. Determinate tur — kichik fermerlar uchun qulay.",
        descriptionCy:
          "Совет селекцияси классик нави. Ўзбекистонда ҳали ҳам кенг ўстирилади. Барча вилоятда уруғ мавжуд. Эрта-ўрта пишадиган, стабил ҳосилдор.",
        weight: "100–160 g",
        season: "Erta (88–100 kun)",
        seasonCy: "Эрта (88–100 кун)",
        taste: "Shirin-nordon, qizil, mazali",
        tasteCy: "Ширин-нордон, қизил, мазали",
        shelfLife: "12–18 kun",
        shelfLifeCy: "12–18 кун",
      },
      {
        id: "pm_fakel",
        nameUz: "Fakel",
        nameCy: "Факел",
        description:
          "O'zbekistonda keng tarqalgan, tijorat navlaridan biri. Qizil, yumaloq, yuqori hosilli. Ochiq dala va plyonkali issiqxona uchun mos. Determinate tur, hosil bir vaqtda pishadi.",
        descriptionCy:
          "Ўзбекистонда кенг тарқалган, тижорат навларидан бири. Қизил, юмалоқ, юқори ҳосилли. Очиқ дала ва плёнкали иссиқхона учун мос. Детерминат тур.",
        weight: "100–160 g",
        season: "O'rta erta (95–105 kun)",
        seasonCy: "Ўрта эрта (95–105 кун)",
        taste: "Shirin, sersuv, qizil",
        tasteCy: "Ширин, серсув, қизил",
        shelfLife: "10–15 kun",
        shelfLifeCy: "10–15 кун",
      },
      {
        id: "pm_malinoviy_gigant",
        nameUz: "Malinoviy Gigant",
        nameCy: "Малиновый Гигант",
        description:
          "Rossiya seleksiyasi. Pushti-malina rangli yirik mevali nav. O'zbekiston urug' do'konlarida keng sotiladi. Qishloq bozorlarida yuqori narxda sotiladi. Salat uchun ideal.",
        descriptionCy:
          "Россия селекцияси. Пушти-малина рангли йирик мевали нав. Ўзбекистон уруғ дўконларида кенг сотилади. Қишлоқ бозорларида юқори нархда сотилади.",
        weight: "300–600 g",
        season: "O'rta (108–120 kun)",
        seasonCy: "Ўрта (108–120 кун)",
        taste: "Juda shirin, etli, kamkislotali, mazali",
        tasteCy: "Жуда ширин, этли, камкислотали, мазали",
        shelfLife: "8–12 kun",
        shelfLifeCy: "8–12 кун",
      },
      {
        id: "pm_president_f1",
        nameUz: "President F1",
        nameCy: "Президент F1",
        description:
          "Gollandiya gidrid navi. O'zbekiston tijorat fermerlari va issiqxona ishlab chiqaruvchilar orasida mashhur. Yuqori hosildorlik, kasalliklarga chidamlilik. Indeterminate tur — baland bo'y.",
        descriptionCy:
          "Голландия гибрид нави. Ўзбекистон тижорат фермерлари ва иссиқхона ишлаб чиқарувчилар орасида машҳур. Юқори ҳосилдорлик, касалликларга чидамлилик. Индетерминат тур.",
        weight: "150–220 g",
        season: "O'rta (105–115 kun)",
        seasonCy: "Ўрта (105–115 кун)",
        taste: "Shirin, sersuv, qizil, bozor uchun mos",
        tasteCy: "Ширин, серсув, қизил, бозор учун мос",
        shelfLife: "18–25 kun",
        shelfLifeCy: "18–25 кун",
      },
      {
        id: "pm_sprut_f1",
        nameUz: "Sprut F1 (Daraxt pomidor)",
        nameCy: "Спрут F1 (Дарахт помидор)",
        description:
          "Gollandiya gidrid navi. Indeterminate — bir mavsum davomida juda katta daraxtga aylanadi. O'zbekiston issiqxona fermerchiliklarida qo'llaniladi. Bitta tup 1000–1500 dona meva berishi mumkin.",
        descriptionCy:
          "Голландия гибрид нави. Индетерминат — бир мавсум давомида жуда катта дарахтга айланади. Ўзбекистон иссиқхона фермерчиликларида қўлланилади. Биtta tup 1000–1500 дона мева бериши мумкин.",
        weight: "100–160 g",
        season: "O'rta (110–125 kun)",
        seasonCy: "Ўрта (110–125 кун)",
        taste: "Shirin, qizil, mazali, bir xil sifatli",
        tasteCy: "Ширин, қизил, мазали, бир хил сифатли",
        shelfLife: "15–22 kun",
        shelfLifeCy: "15–22 кун",
      },
      {
        id: "pm_tashkentskiy",
        nameUz: "Toshkentskiy",
        nameCy: "Тошкентский",
        description:
          "O'zbekiston mahalliy seleksiyasi. Toshkent va Sirdaryo viloyatlarida keng tarqalgan. Mahalliy iqlimga moslashgan. Urug'i mahalliy seleksiya stantsiyalaridan olinadi. Issiqqa chidamliligi yuqori.",
        descriptionCy:
          "Ўзбекистон маҳаллий селекцияси. Тошкент ва Сирдарё вилоятларида кенг тарқалган. Маҳаллий иқлимга мослашган. Уруғи маҳаллий селекция станциялаидан олинади.",
        weight: "120–200 g",
        season: "O'rta (100–112 kun)",
        seasonCy: "Ўрта (100–112 кун)",
        taste: "Shirin-nordon, etli, mahalliy ta'm",
        tasteCy: "Ширин-нордон, этли, маҳаллий таъм",
        shelfLife: "10–16 kun",
        shelfLifeCy: "10–16 кун",
      },
      {
        id: "pm_lyubasha",
        nameUz: "Lyubasha",
        nameCy: "Любаша",
        description:
          "Ukraina seleksiyasi. O'zbekiston urug' bozorlarida mavjud. Determinate tur, bir vaqtda pishadi. Soya va pasta uchun ishlatiladi. Qizil, oval mevali.",
        descriptionCy:
          "Украина селекцияси. Ўзбекистон уруғ бозорларида мавжуд. Детерминат тур, бир вақтда пишади. Соя ва паста учун ишлатилади. Қизил, овал мевали.",
        weight: "100–160 g",
        season: "O'rta erta (95–108 kun)",
        seasonCy: "Ўрта эрта (95–108 кун)",
        taste: "Nordon-shirin, qalin tuklik, mazali",
        tasteCy: "Нордон-ширин, қалин туклик, мазали",
        shelfLife: "14–20 kun",
        shelfLifeCy: "14–20 кун",
      },
      {
        id: "pm_nastenka",
        nameUz: "Nastenka",
        nameCy: "Настенка",
        description:
          "Rossiya seleksiyasi, O'zbekiston urug' bozorlarida keng sotiladi. Determinate tur. Kichik-o'rta hajmli qizil mevali. Erta-o'rta pishadigan. Kichik va o'rta hajmli fermer xo'jaliklari uchun mos.",
        descriptionCy:
          "Россия селекцияси, Ўзбекистон уруғ бозорларида кенг сотилади. Детерминат тур. Кичик-ўрта ҳажмли қизил мевали. Эрта-ўрта пишадиган.",
        weight: "80–140 g",
        season: "Erta (88–100 kun)",
        seasonCy: "Эрта (88–100 кун)",
        taste: "Shirin-nordon, sersuv, qizil",
        tasteCy: "Ширин-нордон, серсув, қизил",
        shelfLife: "10–15 kun",
        shelfLifeCy: "10–15 кун",
      },
      {
        id: "pm_alpateva",
        nameUz: "Alpateva 905a",
        nameCy: "Алпатева 905а",
        description:
          "Sovet seleksiyasi klassik navi. O'zbekistonda hali ham ko'p o'stiriladi. Barcha viloyat urug' do'konlarida topiladi. Determinate tur. Soya va bozor uchun mos, issiqqa chidamli.",
        descriptionCy:
          "Совет селекцияси классик нави. Ўзбекистонда ҳали ҳам кўп ўстирилади. Барча вилоят уруғ дўконларида топилади. Детерминат тур. Соя ва бозор учун мос.",
        weight: "100–180 g",
        season: "O'rta erta (96–108 kun)",
        seasonCy: "Ўрта эрта (96–108 кун)",
        taste: "Shirin-nordon, etli, qizil, mazali",
        tasteCy: "Ширин-нордон, этли, қизил, мазали",
        shelfLife: "12–18 kun",
        shelfLifeCy: "12–18 кун",
      },
      {
        id: "pm_rezonans_f1",
        nameUz: "Rezonans F1",
        nameCy: "Резонанс F1",
        description:
          "Gollandiya gidrid navi. O'zbekiston issiqxona fermerchiliklarida qo'llaniladi. Kasalliklarga chidamliligi yuqori. Indeterminate tur. Ko'plab agrofirma tarqatadi.",
        descriptionCy:
          "Голландия гибрид нави. Ўзбекистон иссиқхона фермерчиликларида қўлланилади. Касалликларга чидамлилиги юқори. Индетерминат тур.",
        weight: "160–250 g",
        season: "O'rta (108–118 kun)",
        seasonCy: "Ўрта (108–118 кун)",
        taste: "Shirin, sersuv, qizil, bir xil sifat",
        tasteCy: "Ширин, серсув, қизил, бир хил сифат",
        shelfLife: "18–28 kun",
        shelfLifeCy: "18–28 кун",
      },
      {
        id: "pm_supersteyk",
        nameUz: "Supersteyk",
        nameCy: "Суперстейк",
        description:
          "Yirik mevali nav. O'zbekiston qishloq bozorlarida alohida talabgir. Barcha urug' do'konlarida topiladi. Etli, az suvli go'shti. Salat va tez-tez yeyish uchun.",
        descriptionCy:
          "Йирик мевали нав. Ўзбекистон қишлоқ бозорларида алоҳида талабgir. Барча уруғ дўконларида топилади. Этли, аз сувли гўшти. Салат ва тез-тез yeyish uchun.",
        weight: "250–500 g",
        season: "O'rta (108–120 kun)",
        seasonCy: "Ўрта (108–120 кун)",
        taste: "Shirin, etli, kamkislotali, yoqimli",
        tasteCy: "Ширин, этли, камкислотали, ёқимли",
        shelfLife: "10–15 kun",
        shelfLifeCy: "10–15 кун",
      },
      {
        id: "pm_ozbek_pomidori",
        nameUz: "O'zbek pomidori (Mahalliy)",
        nameCy: "Ўзбек помидори (Маҳаллий)",
        description:
          "Har bir viloyatda mahalliy pomidor navlari mavjud. Fermerlar o'z urug'larini yildan-yilga saqlab, tanlama o'tkazadi. Mahalliy iqlimga eng yaxshi moslashgan. Bozorda alohida talabgir.",
        descriptionCy:
          "Ҳар бир вилоятда маҳаллий помидор навлари мавжуд. Фермерлар ўз уруғларини йилдан-йилга сақлаб, танлама ўтказади. Маҳаллий иқлимга энг яхши мослашган. Бозорда алоҳида талабgir.",
        weight: "100–300 g",
        season: "O'rta (100–115 kun)",
        seasonCy: "Ўрта (100–115 кун)",
        taste: "Juda mazali, sersuv, mahalliy ta'm",
        tasteCy: "Жуда мазали, серсув, маҳаллий таъм",
        shelfLife: "8–14 kun",
        shelfLifeCy: "8–14 кун",
      },
      {
        id: "pm_cherry_pomidor",
        nameUz: "Cherry pomidor",
        nameCy: "Черри помидор",
        description:
          "Kichik mevali nav. O'zbekistonda issiqxonalarda va shaxsiy bog'larda o'stiriladi. Toshkent shahri va yirik shaharlar bozorlarida yuqori narxda sotiladi. Urug' do'konlarida mavjud.",
        descriptionCy:
          "Кичик мевали нав. Ўзбекистонда иссиқхоналарда ва шахсий боғларда ўстирилади. Тошкент шаҳри ва йирик шаҳарлар бозорларида юқори нархда сотилади.",
        weight: "15–35 g",
        season: "Erta (85–98 kun)",
        seasonCy: "Эрта (85–98 кун)",
        taste: "Juda shirin, qandli, kichik, mazali",
        tasteCy: "Жуда ширин, қандли, кичик, мазали",
        shelfLife: "10–15 kun",
        shelfLifeCy: "10–15 кун",
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // BODRING — O'zbekiston bozorida haqiqatan sotiluvchi navlar (2026)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "bodring",
    nameUz: "BODRING 🥒",
    nameCy: "БОДРИНГ 🥒",
    emoji: "🥒",
    varieties: [
      {
        id: "bd_murom",
        nameUz: "Murom",
        nameCy: "Муром",
        description:
          "Rossiya seleksiyasi, O'zbekistonda eng ko'p ekiladigan bodring navlaridan biri. Barcha viloyat urug' do'konlarida mavjud. Erta pishadigan, kichik-o'rta mevali. Ko'chat va to'g'ridan ekiladi.",
        descriptionCy:
          "Россия селекцияси, Ўзбекистонда энг кўп ekiladigan bodring navlaridan biri. Барча вилоят уруғ дўконларида мавжуд. Эрта пишадиган, кичик-ўрта мевали.",
        weight: "70–120 g",
        season: "Erta (40–48 kun)",
        seasonCy: "Эрта (40–48 кун)",
        taste: "Crisp, mazali, xushbo'y, achchiq emas",
        tasteCy: "Crisp, мазали, хушбўй, аччиқ эмас",
        shelfLife: "7–10 kun",
        shelfLifeCy: "7–10 кун",
      },
      {
        id: "bd_nezhinskiy",
        nameUz: "Nezhinskiy",
        nameCy: "Нежинский",
        description:
          "Klassik tuzlash navi. O'zbekistonda asrlar davomida o'stiriladi. Barcha urug' do'konlarida mavjud. Tuzlash va marinadlash uchun ideal — po'sti qattiq, go'shti zichligi yuqori. Yoqimli hid.",
        descriptionCy:
          "Классик тузлаш нави. Ўзбекистонда асрлар давомида ўстирилади. Барча уруғ дўконларида мавжуд. Тузлаш ва маринадлаш учун идеал.",
        weight: "80–120 g",
        season: "O'rta erta (45–55 kun)",
        seasonCy: "Ўрта эрта (45–55 кун)",
        taste: "Mazali, crisp, tuzlashga ideal, achchiq emas",
        tasteCy: "Мазали, crisp, тузлашга идеал, аччиқ эмас",
        shelfLife: "7–12 kun",
        shelfLifeCy: "7–12 кун",
      },
      {
        id: "bd_zozulya_f1",
        nameUz: "Zozulya F1",
        nameCy: "Зозуля F1",
        description:
          "Rossiya gidrid navi. O'zbekiston issiqxona bodring ishlab chiqaruvchilari orasida eng mashhur. Partenokarpik — asalari kerak emas. Barcha yil issiqxonada hosil beradi.",
        descriptionCy:
          "Россия гибрид нави. Ўзбекистон иссиқхона бодринг ишлаб чиқарувчилари орасида энг машҳур. Партенокарпик — асалари керак эмас. Барча йил иссиқхонада ҳосил беради.",
        weight: "180–250 g",
        season: "Erta (38–45 kun)",
        seasonCy: "Эрта (38–45 кун)",
        taste: "Mazali, crisp, sersuv, achchiq emas",
        tasteCy: "Мазали, crisp, серсув, аччиқ эмас",
        shelfLife: "8–14 kun",
        shelfLifeCy: "8–14 кун",
      },
      {
        id: "bd_masha_f1",
        nameUz: "Masha F1",
        nameCy: "Маша F1",
        description:
          "Gollandiya gidrid navi. O'zbekiston issiqxona fermerlarining eng sevimli navlaridan biri. Partenokarpik, poya ustida ko'p meva beradi. Kasalliklarga chidamliligi yuqori.",
        descriptionCy:
          "Голландия гибрид нави. Ўзбекистон иссиқхона фермерларининг энг севимли навларидан бири. Партенокарпик, поя устида кўп мева беради. Касалликларга чидамлилиги юқори.",
        weight: "90–130 g",
        season: "Erta (38–45 kun)",
        seasonCy: "Эрта (38–45 кун)",
        taste: "Mazali, crisp, umumiy salat uchun",
        tasteCy: "Мазали, crisp, умумий салат учун",
        shelfLife: "8–12 kun",
        shelfLifeCy: "8–12 кун",
      },
      {
        id: "bd_german_f1",
        nameUz: "German F1",
        nameCy: "Герман F1",
        description:
          "Gollandiya (Bejo) gidrid navi. O'zbekiston yirik issiqxona korxonalarida faol qo'llaniladi. Partenokarpik. Meva yig'im tezligi yuqori. Ko'plab agrofirma va urug' kompaniyalari tarqatadi.",
        descriptionCy:
          "Голландия (Bejo) гибрид нави. Ўзбекистон йирик иссиқхона корхоналарида фаол қўлланилади. Партенокарпик. Мева йиғим тезлиги юқори.",
        weight: "100–150 g",
        season: "Erta (38–45 kun)",
        seasonCy: "Эрта (38–45 кун)",
        taste: "Crisp, mazali, bir xil sifat, achchiq emas",
        tasteCy: "Crisp, мазали, бир хил сифат, аччиқ эмас",
        shelfLife: "10–15 kun",
        shelfLifeCy: "10–15 кун",
      },
      {
        id: "bd_odesskiy16",
        nameUz: "Odesskiy 16",
        nameCy: "Одесский 16",
        description:
          "Ukraina seleksiyasi klassik navi. Tuzlash va marinadlash uchun eng mos navlardan biri. O'zbekiston urug' do'konlarida keng sotiladi. Qisqa mevali, po'sti qattiq.",
        descriptionCy:
          "Украина селекцияси классик нави. Тузлаш ва маринадлаш учун энг мос навларидан бири. Ўзбекистон уруғ дўконларида кенг сотилади. Қисқа мевали, пўсти қаттиқ.",
        weight: "65–100 g",
        season: "O'rta erta (44–55 kun)",
        seasonCy: "Ўрта эрта (44–55 кун)",
        taste: "Crisp, mazali, tuzlashga ideal",
        tasteCy: "Crisp, мазали, тузлашга идеал",
        shelfLife: "8–12 kun",
        shelfLifeCy: "8–12 кун",
      },
      {
        id: "bd_rodnichok_f1",
        nameUz: "Rodnichok F1",
        nameCy: "Родничок F1",
        description:
          "Rossiya gidrid navi. O'zbekiston ochiq dala fermerlari orasida mashhur. Erta pishadi, yuqori hosildor. Urug' do'konlarida keng sotiladi. Salat va tuzlash uchun mos.",
        descriptionCy:
          "Россия гибрид нави. Ўзбекистон очиқ дала фермерлари орасида машҳур. Эрта пишади, юқори ҳосилдор. Уруғ дўконларида кенг сотилади. Салат ва тузлаш учун мос.",
        weight: "90–140 g",
        season: "Erta (42–50 kun)",
        seasonCy: "Эрта (42–50 кун)",
        taste: "Mazali, crisp, sersuv",
        tasteCy: "Мазали, crisp, серсув",
        shelfLife: "8–12 kun",
        shelfLifeCy: "8–12 кун",
      },
      {
        id: "bd_saltan_f1",
        nameUz: "Saltan F1",
        nameCy: "Салтан F1",
        description:
          "Gollandiya gidrid navi. O'zbekiston issiqxona fermerlarining ko'p qo'llaydiganlaridan. Yuqori hosildorlik, kasalliklarga chidamlilik. Partenokarpik xossaga ega.",
        descriptionCy:
          "Голландия гибрид нави. Ўзбекистон иссиқхона фермерларининг кўп қўллайдиганларидан. Юқори ҳосилдорлик, касалликларга чидамлилик. Партенокарпик хоссага эга.",
        weight: "100–160 g",
        season: "Erta (38–46 kun)",
        seasonCy: "Эрта (38–46 кун)",
        taste: "Mazali, crisp, yoqimli hid",
        tasteCy: "Мазали, crisp, ёқимли ҳид",
        shelfLife: "10–14 kun",
        shelfLifeCy: "10–14 кун",
      },
      {
        id: "bd_kustovoy",
        nameUz: "Kustovoy",
        nameCy: "Кустовой",
        description:
          "Pastbuy (buta) tur bodring. O'zbekiston kichik fermer va bog' xo'jaliklari uchun mos. Urug' do'konlarida mavjud. Poya qoqmaydigan, bu kichik maydonlar uchun qulay.",
        descriptionCy:
          "Пастбўй (бута) тур бодринг. Ўзбекистон кичик фермер ва боғ хўжаликлари учун мос. Уруғ дўконларида мавжуд. Поя қоқмайдиган, бу кичик майдонлар учун қулай.",
        weight: "80–130 g",
        season: "Erta (42–52 kun)",
        seasonCy: "Эрта (42–52 кун)",
        taste: "Crisp, mazali, achchiq emas",
        tasteCy: "Crisp, мазали, аччиқ эмас",
        shelfLife: "7–10 kun",
        shelfLifeCy: "7–10 кун",
      },
      {
        id: "bd_elan_f1",
        nameUz: "Elan F1",
        nameCy: "Элан F1",
        description:
          "Gidrid nav. O'zbekiston urug' do'konlarida sotiladi. Yuqori hosildor, kasalliklarga nisbatan barqaror. Issiqxona va plyonkali issiqxona uchun mos.",
        descriptionCy:
          "Гибрид нав. Ўзбекистон уруғ дўконларида сотилади. Юқори ҳосилдор, касалликларга нисбатан барқарор. Иссиқхона ва плёнкали иссиқхона учун мос.",
        weight: "90–140 g",
        season: "Erta (40–48 kun)",
        seasonCy: "Эрта (40–48 кун)",
        taste: "Mazali, crisp, sersuv, yoqimli",
        tasteCy: "Мазали, crisp, серсув, ёқимли",
        shelfLife: "8–12 kun",
        shelfLifeCy: "8–12 кун",
      },
      {
        id: "bd_feniks",
        nameUz: "Feniks",
        nameCy: "Феникс",
        description:
          "Rossiya seleksiyasi. O'zbekiston ochiq dala bodring ishlab chiqarishida keng qo'llaniladi. Issiqqa chidamlilik — O'zbekiston yozida muhim. Tuzlash va salat uchun mos.",
        descriptionCy:
          "Россия селекцияси. Ўзбекистон очиқ дала бодринг ишлаб чиқаришида кенг қўлланилади. Иссиққа чидамлилик — Ўзбекистон ёзида муҳим. Тузлаш ва салат учун мос.",
        weight: "90–130 g",
        season: "O'rta erta (48–58 kun)",
        seasonCy: "Ўрта эрта (48–58 кун)",
        taste: "Mazali, crisp, achchiq emas",
        tasteCy: "Мазали, crisp, аччиқ эмас",
        shelfLife: "7–12 kun",
        shelfLifeCy: "7–12 кун",
      },
      {
        id: "bd_vaverskiy",
        nameUz: "Vaverskiy",
        nameCy: "Ваверский",
        description:
          "Tuzlash uchun maxsus navi. O'zbekiston urug' do'konlarida mavjud. Kichik mevali, zichligi yuqori. Tuzlanganda shaqildoq va mazali bo'ladi. Qishki zaxira uchun ko'p ekiladi.",
        descriptionCy:
          "Тузлаш учун махсус нави. Ўзбекистон уруғ дўконларида мавжуд. Кичик мевали, зичлиги юқори. Тузлангanda shaqildoq ва мазали бўлади.",
        weight: "60–90 g",
        season: "O'rta erta (44–54 kun)",
        seasonCy: "Ўрта эрта (44–54 кун)",
        taste: "Crisp, mazali, tuzlashga ideal",
        tasteCy: "Crisp, мазали, тузлашга идеал",
        shelfLife: "7–10 kun",
        shelfLifeCy: "7–10 кун",
      },
      {
        id: "bd_parad_f1",
        nameUz: "Parad F1",
        nameCy: "Парад F1",
        description:
          "Gidrid nav. O'zbekiston urug' do'konlarida sotiladi. Ochiq dala va plyonkali issiqxona uchun mos. Erta hosil, yuqori mahsuldorlik. Fermerlar orasida ommaviylashib bormoqda.",
        descriptionCy:
          "Гибрид нав. Ўзбекистон уруғ дўконларида сотилади. Очиқ дала ва плёнкали иссиқхона учун мос. Эрта ҳосил, юқори маҳсулдорлик.",
        weight: "90–140 g",
        season: "Erta (40–50 kun)",
        seasonCy: "Эрта (40–50 кун)",
        taste: "Mazali, crisp, sersuv",
        tasteCy: "Мазали, crisp, серсув",
        shelfLife: "8–12 kun",
        shelfLifeCy: "8–12 кун",
      },
      {
        id: "bd_libelle",
        nameUz: "Libelle",
        nameCy: "Либелле",
        description:
          "Gollandiya seleksiyasi. O'zbekiston professional issiqxona fermerlari qo'llaydi. Crisp va mazali — Yevropa bozori uchun mo'ljallangan sifat. Yirik agrofirmalar orqali tarqatiladi.",
        descriptionCy:
          "Голландия селекцияси. Ўзбекистон профессионал иссиқхона фермерлари қўллайди. Crisp ва мазали — Ёвропа бозори учун мўлжалланган сифат.",
        weight: "150–200 g",
        season: "Erta (38–45 kun)",
        seasonCy: "Эрта (38–45 кун)",
        taste: "Crisp, mazali, achchiq emas, yoqimli hid",
        tasteCy: "Crisp, мазали, аччиқ эмас, ёқимли ҳид",
        shelfLife: "10–16 kun",
        shelfLifeCy: "10–16 кун",
      },
      {
        id: "bd_chistye_prudy",
        nameUz: "Chistye Prudy",
        nameCy: "Чистые Пруды",
        description:
          "Rossiya seleksiyasi. O'zbekiston urug' do'konlarida mavjud. Erta pishadigan, kichik mevali. Ko'p hosil beradi. Ochiq dala va plyonkali issiqxona uchun mos.",
        descriptionCy:
          "Россия селекцияси. Ўзбекистон уруғ дўконларида мавжуд. Эрта пишадиган, кичик мевали. Кўп ҳосил беради. Очиқ дала ва плёнкали иссиқхона учун мос.",
        weight: "70–110 g",
        season: "Erta (40–50 kun)",
        seasonCy: "Эрта (40–50 кун)",
        taste: "Crisp, mazali, sersuv",
        tasteCy: "Crisp, мазали, серсув",
        shelfLife: "7–10 kun",
        shelfLifeCy: "7–10 кун",
      },
      {
        id: "bd_ekolog_f1",
        nameUz: "Ekolog F1",
        nameCy: "Эколог F1",
        description:
          "Gidrid nav. O'zbekiston urug' bozorlarida sotiladi. Kasalliklar va zararkunandalarga nisbatan barqaror. Ochiq dala va issiqxona uchun mos.",
        descriptionCy:
          "Гибрид нав. Ўзбекистон уруғ бозорларида сотилади. Касалликлар ва зараркунандаларга нисбатан барқарор. Очиқ дала ва иссиқхона учун мос.",
        weight: "90–140 g",
        season: "Erta (42–52 kun)",
        seasonCy: "Эрта (42–52 кун)",
        taste: "Mazali, crisp, sersuv",
        tasteCy: "Мазали, crisp, серсув",
        shelfLife: "8–12 kun",
        shelfLifeCy: "8–12 кун",
      },
      {
        id: "bd_strekoza_f1",
        nameUz: "Strekoza F1",
        nameCy: "Стрекоза F1",
        description:
          "Partenokarpik gidrid nav. O'zbekiston issiqxona fermerlarida ommabop. Asalari kerak emas, qishda ham issiqxonada hosil beradi. Kasalliklarga chidamliligi yuqori.",
        descriptionCy:
          "Партенокарпик гибрид нав. Ўзбекистон иссиқхона фермерларида оммабоп. Асалари керак эмас, қишда ҳам иссиқхонада ҳосил беради. Касалликларга чидамлилиги юқори.",
        weight: "90–130 g",
        season: "Erta (38–46 kun)",
        seasonCy: "Эрта (38–46 кун)",
        taste: "Mazali, crisp, yoqimli, achchiq emas",
        tasteCy: "Мазали, crisp, ёқимли, аччиқ эмас",
        shelfLife: "10–14 kun",
        shelfLifeCy: "10–14 кун",
      },
      {
        id: "bd_prestige_f1",
        nameUz: "Prestige F1",
        nameCy: "Престиж F1",
        description:
          "Gidrid nav. O'zbekiston tijorat issiqxonalarida qo'llaniladi. Yuqori hosildorligi va sifati bilan ajralib turadi. Ko'plab agrofirmalar orqali tarqatiladi.",
        descriptionCy:
          "Гибрид нав. Ўзбекистон тижорат иссиқхоналарида қўлланилади. Юқори ҳосилдорлиги ва сифати билан ажралиб туради. Кўплаб агрофирмалар орқали тарқатилади.",
        weight: "100–150 g",
        season: "Erta (38–46 kun)",
        seasonCy: "Эрта (38–46 кун)",
        taste: "Crisp, mazali, sersuv, yoqimli",
        tasteCy: "Crisp, мазали, серсув, ёқимли",
        shelfLife: "10–15 kun",
        shelfLifeCy: "10–15 кун",
      },
      {
        id: "bd_ozbek_bodring",
        nameUz: "O'zbek bodringi (Mahalliy)",
        nameCy: "Ўзбек бодринги (Маҳаллий)",
        description:
          "Har viloyatda o'z mahalliy bodring navi mavjud. Fermerlar urug'ni yildan-yilga o'zlari saqlaydi. Mahalliy iqlimga mukammal moslashgan. Tuzlash va salat uchun mos.",
        descriptionCy:
          "Ҳар вилоятда ўз маҳаллий бодринг нави мавжуд. Фермерлар уруғни йилдан-йилга ўзлари сақлайди. Маҳаллий иқлимга мукаммал мослашган. Тузлаш ва салат учун мос.",
        weight: "80–150 g",
        season: "O'rta (45–55 kun)",
        seasonCy: "Ўрта (45–55 кун)",
        taste: "Mazali, crisp, mahalliy ta'm, o'ziga xos",
        tasteCy: "Мазали, crisp, маҳаллий таъм, ўзига хос",
        shelfLife: "6–10 kun",
        shelfLifeCy: "6–10 кун",
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // KARTOSHKA — O'zbekiston bozorida haqiqatan sotiluvchi navlar (2026)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "kartoshka",
    nameUz: "KARTOSHKA 🥔",
    nameCy: "КАРТОШКА 🥔",
    emoji: "🥔",
    varieties: [
      {
        id: "kt_impala",
        nameUz: "Impala",
        nameCy: "Импала",
        description:
          "Gollandiya (HZPC) seleksiyasi. O'zbekistonda eng ko'p ekiladigan kartoshka navlaridan biri. Barcha viloyat urug' do'konlarida mavjud. Sariq po'stli, sariq go'shtli, oval shaklli. Erta pishadi, yuqori hosildor.",
        descriptionCy:
          "Голландия (HZPC) селекцияси. Ўзбекистонда энг кўп ekiladigan kartoshka navlaridan biri. Барча вилоят уруғ дўконларида мавжуд. Сариқ пўстли, сариқ гўштли, овал шакли.",
        weight: "80–150 g",
        season: "Erta (60–70 kun)",
        seasonCy: "Эрта (60–70 кун)",
        taste: "Mazali, yumshoq, qaynatish va qovurish uchun universal",
        tasteCy: "Мазали, юмшоқ, қайнатиш ва қовуриш учун универсал",
        shelfLife: "4–6 oy",
        shelfLifeCy: "4–6 ой",
      },
      {
        id: "kt_red_scarlett",
        nameUz: "Red Scarlett",
        nameCy: "Ред Скарлетт",
        description:
          "Gollandiya (HZPC) seleksiyasi. O'zbekistonda qizil po'stli navlar orasida eng mashhuri. Barcha viloyat urug' do'konlarida sotiladi. Erta pishadigan, yuqori hosildor, bozorda alohida talabgir.",
        descriptionCy:
          "Голландия (HZPC) селекцияси. Ўзбекистонда қизил пўстли навлар орасида энг машҳури. Барча вилоят уруғ дўконларида сотилади. Эрта пишадиган, юқори ҳосилдор.",
        weight: "80–140 g",
        season: "Erta (60–68 kun)",
        seasonCy: "Эрта (60–68 кун)",
        taste: "Mazali, sariq go'shtli, qovurish uchun ideal",
        tasteCy: "Мазали, сариқ гўштли, қовуриш учун идеал",
        shelfLife: "4–5 oy",
        shelfLifeCy: "4–5 ой",
      },
      {
        id: "kt_sante",
        nameUz: "Sante",
        nameCy: "Санте",
        description:
          "Gollandiya seleksiyasi. O'zbekistonda ko'p yillardan beri o'stiriladi. Sariq po'stli, sariq go'shtli. O'rta pishadigan. Kasalliklarga chidamliligi yuqori. Barcha viloyat urug' do'konlarida topiladi.",
        descriptionCy:
          "Голландия селекцияси. Ўзбекистонда кўп йиллардан бери ўстирилади. Сариқ пўстли, сариқ гўштли. Ўрта пишадиган. Касалликларга чидамлилиги юқори.",
        weight: "90–160 g",
        season: "O'rta (70–80 kun)",
        seasonCy: "Ўрта (70–80 кун)",
        taste: "Mazali, universal, qaynatish va qovurish uchun mos",
        tasteCy: "Мазали, универсал, қайнатиш ва қовуриш учун мос",
        shelfLife: "5–7 oy",
        shelfLifeCy: "5–7 ой",
      },
      {
        id: "kt_agria",
        nameUz: "Agria",
        nameCy: "Агрия",
        description:
          "Germaniya seleksiyasi. O'zbekiston tijorat fermerlari orasida mashhur. To'q sariq po'stli, to'q sariq go'shtli. Qovurish va chips uchun ideal — yog' kam shimadi. Ko'plab agrofirmalar tarqatadi.",
        descriptionCy:
          "Германия селекцияси. Ўзбекистон тижорат фермерлари орасида машҳур. Тўқ сариқ пўстли, тўқ сариқ гўштли. Қовуриш ва chips учун идеал.",
        weight: "100–180 g",
        season: "O'rta (75–85 kun)",
        seasonCy: "Ўрта (75–85 кун)",
        taste: "Mazali, to'q sariq go'shtli, chips uchun ideal",
        tasteCy: "Мазали, тўқ сариқ гўштли, chips учун идеал",
        shelfLife: "5–8 oy",
        shelfLifeCy: "5–8 ой",
      },
      {
        id: "kt_riviera",
        nameUz: "Riviera",
        nameCy: "Ривьера",
        description:
          "Gollandiya seleksiyasi. O'zbekistonda erta bozorga chiqish uchun qo'llaniladi. Juda erta pishadigan, yirik oval mevali. Toshkent va Sirdaryo viloyatlarida keng tarqalgan.",
        descriptionCy:
          "Голландия селекцияси. Ўзбекистонда эрта бозорга чиқиш учун қўлланилади. Жуда эрта пишадиган, йирик овал мевали. Тошкент ва Сирдарё вилоятларида кенг тарқалган.",
        weight: "100–200 g",
        season: "Juda erta (55–65 kun)",
        seasonCy: "Жуда эрта (55–65 кун)",
        taste: "Mazali, yumshoq, qaynatish uchun mos",
        tasteCy: "Мазали, юмшоқ, қайнатиш учун мос",
        shelfLife: "3–4 oy",
        shelfLifeCy: "3–4 ой",
      },
      {
        id: "kt_nevsky",
        nameUz: "Nevsky",
        nameCy: "Невский",
        description:
          "Rossiya seleksiyasi. O'zbekistonda ko'p yillardan beri o'stiriladi. Oq-sariq po'stli, oq go'shtli. Barcha viloyat urug' do'konlarida sotiladi. O'rta pishadigan, yuqori hosildor.",
        descriptionCy:
          "Россия селекцияси. Ўзбекистонда кўп йиллардан бери ўстирилади. Оқ-сариқ пўстли, оқ гўштли. Барча вилоят уруғ дўконларида сотилади.",
        weight: "90–150 g",
        season: "O'rta (72–80 kun)",
        seasonCy: "Ўрта (72–80 кун)",
        taste: "Mazali, yumshoq, qaynatish uchun ideal",
        tasteCy: "Мазали, юмшоқ, қайнатиш учун идеал",
        shelfLife: "5–7 oy",
        shelfLifeCy: "5–7 ой",
      },
      {
        id: "kt_lady_rosetta",
        nameUz: "Lady Rosetta",
        nameCy: "Леди Розетта",
        description:
          "Gollandiya seleksiyasi. O'zbekistonda chips va qovurish uchun maxsus o'stiriladi. Qizil po'stli, sariq go'shtli. Shakar miqdori past — qovurganda qo'ng'ir tusga kirmaydigan nav.",
        descriptionCy:
          "Голландия селекцияси. Ўзбекистонда chips ва қовуриш учун махсус ўстирилади. Қизил пўстли, сариқ гўштли. Шакар миqdori past — qovurganda qo'ng'ir tusga kirmaydigan nav.",
        weight: "80–130 g",
        season: "O'rta (72–82 kun)",
        seasonCy: "Ўрта (72–82 кун)",
        taste: "Quruq go'shtli, chips uchun ideal, qovurishga mos",
        tasteCy: "Қуруқ гўштли, chips учун идеал, қовуришга мос",
        shelfLife: "5–7 oy",
        shelfLifeCy: "5–7 ой",
      },
      {
        id: "kt_pikasso",
        nameUz: "Pikasso",
        nameCy: "Пикассо",
        description:
          "Gollandiya seleksiyasi. O'zbekiston urug' do'konlarida keng sotiladi. Oq-sariq po'stli, qizil ko'zlari bor — chiroyli ko'rinishli. Sariq go'shtli, mazali. Universal nav.",
        descriptionCy:
          "Голландия селекцияси. Ўзбекистон уруғ дўконларида кенг сотилади. Оқ-сариқ пўстли, қизил кўзлари бор — чиройли кўринишли. Сариқ гўштли, мазали. Универсал нав.",
        weight: "80–150 g",
        season: "O'rta kech (80–90 kun)",
        seasonCy: "Ўрта кеч (80–90 кун)",
        taste: "Mazali, sariq go'shtli, universal",
        tasteCy: "Мазали, сариқ гўштли, универсал",
        shelfLife: "6–8 oy",
        shelfLifeCy: "6–8 ой",
      },
      {
        id: "kt_bellarosa",
        nameUz: "Bellarosa",
        nameCy: "Беллароза",
        description:
          "Germaniya seleksiyasi. Qizil-pushti po'stli, sariq go'shtli. O'zbekiston urug' bozorlarida mavjud. Erta pishadigan, yuqori hosildor. Qaynatish va qovurish uchun universal.",
        descriptionCy:
          "Германия селекцияси. Қизил-пушти пўстли, сариқ гўштли. Ўзбекистон уруғ бозорларида мавжуд. Эрта пишадиган, юқори ҳосилдор.",
        weight: "100–200 g",
        season: "Erta (62–72 kun)",
        seasonCy: "Эрта (62–72 кун)",
        taste: "Mazali, yumshoq, qaynatish uchun ideal",
        tasteCy: "Мазали, юмшоқ, қайнатиш учун идеал",
        shelfLife: "4–6 oy",
        shelfLifeCy: "4–6 ой",
      },
      {
        id: "kt_diamant",
        nameUz: "Diamant",
        nameCy: "Диамант",
        description:
          "Gollandiya seleksiyasi. O'zbekistonda tijorat kartoshka ishlab chiqarish uchun qo'llaniladi. Sariq po'stli, sariq go'shtli. Kasalliklarga, ayniqsa fitoftorga chidamliligi yuqori.",
        descriptionCy:
          "Голландия селекцияси. Ўзбекистонда тижорат картошка ишлаб чиқариш учун қўлланилади. Сариқ пўстли, сариқ гўштли. Касалликларга, айниқса фитофторга чидамлилиги юқори.",
        weight: "90–160 g",
        season: "O'rta (70–82 kun)",
        seasonCy: "Ўрта (70–82 кун)",
        taste: "Mazali, universal, qaynatish va qovurish uchun",
        tasteCy: "Мазали, универсал, қайнатиш ва қовуриш учун",
        shelfLife: "5–8 oy",
        shelfLifeCy: "5–8 ой",
      },
      {
        id: "kt_asterix",
        nameUz: "Asterix",
        nameCy: "Астерикс",
        description:
          "Gollandiya seleksiyasi. O'zbekiston urug' do'konlarida sotiladi. Qizil po'stli, to'q sariq go'shtli. Qovurish va chips uchun mukammal. Uzoq saqlash xususiyati yaxshi.",
        descriptionCy:
          "Голландия селекцияси. Ўзбекистон уруғ дўконларида сотилади. Қизил пўстли, тўқ сариқ гўштли. Қовуриш ва chips учун мукаммал. Узоқ сақлаш хусусияти яхши.",
        weight: "80–140 g",
        season: "O'rta kech (80–90 kun)",
        seasonCy: "Ўрта кеч (80–90 кун)",
        taste: "Mazali, to'q sariq go'shtli, qovurishga mos",
        tasteCy: "Мазали, тўқ сариқ гўштли, қовуришга мос",
        shelfLife: "6–9 oy",
        shelfLifeCy: "6–9 ой",
      },
      {
        id: "kt_zhukovsky",
        nameUz: "Jukovsky Ranniy",
        nameCy: "Жуковский Ранний",
        description:
          "Rossiya seleksiyasi. O'zbekistonda erta bozorga chiqish uchun foydalaniladi. Pushti-qizil po'stli, oq go'shtli. Juda erta pishadigan. Barcha viloyat urug' do'konlarida topiladi.",
        descriptionCy:
          "Россия селекцияси. Ўзбекистонда эрта бозорга чиқиш учун фойдаланилади. Пушти-қизил пўстли, оқ гўштли. Жуда эрта пишадиган.",
        weight: "80–130 g",
        season: "Juda erta (55–65 kun)",
        seasonCy: "Жуда эрта (55–65 кун)",
        taste: "Mazali, yumshoq, qaynatish uchun mos",
        tasteCy: "Мазали, юмшоқ, қайнатиш учун мос",
        shelfLife: "3–4 oy",
        shelfLifeCy: "3–4 ой",
      },
      {
        id: "kt_orzu",
        nameUz: "Orzu",
        nameCy: "Орзу",
        description:
          "O'zbekiston seleksiyasi. Davlat reestrida ro'yxatga olingan mahalliy nav. Toshkent viloyati seleksiya stantsiyasida yaratilgan. Mahalliy iqlimga moslashgan, kasalliklarga chidamli.",
        descriptionCy:
          "Ўзбекистон селекцияси. Давлат реестрида рўйхатга олинган маҳаллий нав. Тошкент вилояти селекция станциясида яратилган. Маҳаллий иқлимга мослашган, касалликларга чидамли.",
        weight: "90–160 g",
        season: "O'rta (70–82 kun)",
        seasonCy: "Ўрта (70–82 кун)",
        taste: "Mazali, sariq go'shtli, universal",
        tasteCy: "Мазали, сариқ гўштли, универсал",
        shelfLife: "5–7 oy",
        shelfLifeCy: "5–7 ой",
      },
      {
        id: "kt_fontane",
        nameUz: "Fontane",
        nameCy: "Фонтане",
        description:
          "Gollandiya (HZPC) seleksiyasi. O'zbekiston tijorat fermerlari orasida ommaviylashib bormoqda. Sariq po'stli, sariq go'shtli. Fitoftorga chidamliligi yuqori. Ko'plab agrofirmalar tarqatadi.",
        descriptionCy:
          "Голландия (HZPC) селекцияси. Ўзбекистон тижорат фермерлари орасида оммавийлашиб бормоқда. Сариқ пўстли, сариқ гўштли. Фитофторга чидамлилиги юқори.",
        weight: "90–160 g",
        season: "O'rta kech (80–90 kun)",
        seasonCy: "Ўрта кеч (80–90 кун)",
        taste: "Mazali, universal, qaynatish va qovurish uchun",
        tasteCy: "Мазали, универсал, қайнатиш ва қовуриш учун",
        shelfLife: "6–9 oy",
        shelfLifeCy: "6–9 ой",
      },
      {
        id: "kt_colette",
        nameUz: "Colette",
        nameCy: "Колетт",
        description:
          "Gollandiya seleksiyasi. Erta pishadigan, sariq po'stli, sariq go'shtli. O'zbekiston urug' bozorlarida mavjud. Qaynatganda shaklini saqlab qoladi — salat uchun mos.",
        descriptionCy:
          "Голландия селекцияси. Эрта пишадиган, сариқ пўстли, сариқ гўштли. Ўзбекистон уруғ бозорларида мавжуд. Қайнатганда шаклини сақлаб қолади — салат учун мос.",
        weight: "80–140 g",
        season: "Erta (62–70 kun)",
        seasonCy: "Эрта (62–70 кун)",
        taste: "Mazali, salat uchun ideal, shaklini saqlaydi",
        tasteCy: "Мазали, салат учун идеал, шаклини сақлайди",
        shelfLife: "4–6 oy",
        shelfLifeCy: "4–6 ой",
      },
      {
        id: "kt_lady_olympia",
        nameUz: "Lady Olympia",
        nameCy: "Леди Олимпия",
        description:
          "Gollandiya seleksiyasi. O'zbekiston urug' do'konlarida sotiladi. Sariq po'stli, sariq go'shtli. O'rta-kech pishadigan, uzoq saqlash xususiyati yaxshi.",
        descriptionCy:
          "Голландия селекцияси. Ўзбекистон уруғ дўконларида сотилади. Сариқ пўстли, сариқ гўштли. Ўрта-кеч пишадиган, узоқ сақлаш хусусияти яхши.",
        weight: "90–160 g",
        season: "O'rta kech (80–92 kun)",
        seasonCy: "Ўрта кеч (80–92 кун)",
        taste: "Mazali, universal, qaynatish va qovurish uchun",
        tasteCy: "Мазали, универсал, қайнатиш ва қовуриш учун",
        shelfLife: "6–9 oy",
        shelfLifeCy: "6–9 ой",
      },
      {
        id: "kt_latona",
        nameUz: "Latona",
        nameCy: "Латона",
        description:
          "Gollandiya seleksiyasi. O'zbekistonda qo'llaniladi. Sariq po'stli, sariq go'shtli, oval shaklli. Erta pishadigan, kasalliklarga chidamli. Tijorat fermerlari orasida ma'qul nav.",
        descriptionCy:
          "Голландия селекцияси. Ўзбекистонда қўлланилади. Сариқ пўстли, сариқ гўштли, овал шакли. Эрта пишадиган, касалликларга чидамли.",
        weight: "90–160 g",
        season: "Erta (62–72 kun)",
        seasonCy: "Эрта (62–72 кун)",
        taste: "Mazali, sariq go'shtli, universal",
        tasteCy: "Мазали, сариқ гўштли, универсал",
        shelfLife: "5–7 oy",
        shelfLifeCy: "5–7 ой",
      },
      {
        id: "kt_santana",
        nameUz: "Santana",
        nameCy: "Сантана",
        description:
          "Gollandiya seleksiyasi. O'zbekiston urug' bozorlarida mavjud. Sariq po'stli, sariq go'shtli. Fitoftorga chidamliligi yuqori — O'zbekiston nam hududlarida muhim afzallik.",
        descriptionCy:
          "Голландия селекцияси. Ўзбекистон уруғ бозорларида мавжуд. Сариқ пўстли, сариқ гўштли. Фитофторга чидамлилиги юқори — Ўзбекистон нам ҳудудларида муҳим афзаллик.",
        weight: "90–160 g",
        season: "O'rta (72–82 kun)",
        seasonCy: "Ўрта (72–82 кун)",
        taste: "Mazali, universal, qaynatish va qovurish uchun",
        tasteCy: "Мазали, универсал, қайнатиш ва қовуриш учун",
        shelfLife: "5–8 oy",
        shelfLifeCy: "5–8 ой",
      },
      {
        id: "kt_manifold",
        nameUz: "Manifold",
        nameCy: "Манифолд",
        description:
          "O'zbekiston urug' do'konlarida mavjud bo'lgan tijorat navi. Sariq po'stli, sariq go'shtli. O'rta pishadigan, yuqori hosildor, kasalliklarga chidamli.",
        descriptionCy:
          "Ўзбекистон уруғ дўконларида мавжуд бўлган тижорат нави. Сариқ пўстли, сариқ гўштли. Ўрта пишадиган, юқори ҳосилдор, касалликларга чидамли.",
        weight: "90–170 g",
        season: "O'rta (72–82 kun)",
        seasonCy: "Ўрта (72–82 кун)",
        taste: "Mazali, universal, qaynatish va qovurish uchun",
        tasteCy: "Мазали, универсал, қайнатиш ва қовуриш учун",
        shelfLife: "5–7 oy",
        shelfLifeCy: "5–7 ой",
      },
      {
        id: "kt_tashkentskiy",
        nameUz: "Toshkentskiy (Mahalliy)",
        nameCy: "Тошкентский (Маҳаллий)",
        description:
          "O'zbekiston mahalliy seleksiyasi. Toshkent viloyatida ko'p yillardan beri o'stiriladi. Mahalliy iqlimga moslashgan. Urug'i seleksiya stantsiyalaridan yoki qo'shni fermerlardan olinadi.",
        descriptionCy:
          "Ўзбекистон маҳаллий селекцияси. Тошкент вилоятида кўп йиллардан бери ўстирилади. Маҳаллий иқлимга мослашган. Уруғи селекция станцияларидан ёки қўшни фермерлардан олинади.",
        weight: "80–150 g",
        season: "O'rta (72–82 kun)",
        seasonCy: "Ўрта (72–82 кун)",
        taste: "Mazali, mahalliy ta'm, qaynatish uchun mos",
        tasteCy: "Мазали, маҳаллий таъм, қайнатиш учун мос",
        shelfLife: "4–6 oy",
        shelfLifeCy: "4–6 ой",
      },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // PIYOZ — O'zbekiston bozorida haqiqatan sotiluvchi navlar (2026)
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: "piyoz",
    nameUz: "PIYOZ 🧅",
    nameCy: "ПИЁЗ 🧅",
    emoji: "🧅",
    varieties: [
      {
        id: "pz_ozbek",
        nameUz: "O'zbek piyozi (Mahalliy)",
        nameCy: "Ўзбек пиёзи (Маҳаллий)",
        description:
          "O'zbekistonning eng keng tarqalgan mahalliy navi. Har bir viloyatda o'z mahalliy strammasi mavjud. Oq-sariq po'stli, shaqildoq, achchiq. Barcha mahalliy bozorlardan va urug' do'konlaridan topiladi.",
        descriptionCy:
          "Ўзбекистоннинг энг кенг тарқалган маҳаллий нави. Ҳар бир вилоятда ўз маҳаллий штамми мавжуд. Оқ-сариқ пўстли, шақилдоқ, аччиқ. Барча маҳаллий бозорлардан топилади.",
        weight: "80–200 g (piyoz boshi)",
        season: "O'rta kech (110–130 kun)",
        seasonCy: "Ўрта кеч (110–130 кун)",
        taste: "Achchiq, xushbo'y, o'tkir — pishirishga ideal",
        tasteCy: "Аччиқ, хушбўй, ўткир — пиширишга идеал",
        shelfLife: "6–8 oy",
        shelfLifeCy: "6–8 ой",
      },
      {
        id: "pz_krasnodarskiy",
        nameUz: "Krasnodarskiy",
        nameCy: "Краснодарский",
        description:
          "Rossiya seleksiyasi. O'zbekistonda keng tarqalgan, barcha viloyat urug' do'konlarida sotiladi. Sariq-jigarrang po'stli, yumaloq shaklli. Saqlash xususiyati yaxshi.",
        descriptionCy:
          "Россия селекцияси. Ўзбекистонда кенг тарқалган, барча вилоят уруғ дўконларида сотилади. Сариқ-жигарранг пўстли, юмалоқ шакли. Сақлаш хусусияти яхши.",
        weight: "100–200 g",
        season: "O'rta (105–120 kun)",
        seasonCy: "Ўрта (105–120 кун)",
        taste: "O'rtacha achchiq, shirin-achchiq",
        tasteCy: "Ўртача аччиқ, ширин-аччиқ",
        shelfLife: "5–7 oy",
        shelfLifeCy: "5–7 ой",
      },
      {
        id: "pz_arzamas",
        nameUz: "Arzamas",
        nameCy: "Арзамас",
        description:
          "Rossiya (Nizhniy Novgorod) seleksiyasi. O'zbekistonda keng tarqalgan. Sariq-to'q sariq po'stli, yarim shaffof go'shtli. Uzoq saqlashga yaroqli — xalq tanlovi navi.",
        descriptionCy:
          "Россия (Нижний Новгород) селекцияси. Ўзбекистонда кенг тарқалган. Сариқ-тўқ сариқ пўстли, ярим шаффоф гўштли. Узоқ сақлашга яроқли.",
        weight: "80–150 g",
        season: "Kech (120–135 kun)",
        seasonCy: "Кеч (120–135 кун)",
        taste: "Achchiq, o'tkir, pishirishga ideal",
        tasteCy: "Аччиқ, ўткир, пиширишга идеал",
        shelfLife: "7–9 oy",
        shelfLifeCy: "7–9 ой",
      },
      {
        id: "pz_stuttgarter",
        nameUz: "Stuttgarter Riesen",
        nameCy: "Штутгартер Рисен",
        description:
          "Germaniya seleksiyasi. O'zbekiston urug' do'konlarida keng sotiladi. Sariq-jigarrang po'stli, oval shaklli. Saqlash xususiyati ajoyib. Tijorat va eksport uchun mashhur.",
        descriptionCy:
          "Германия селекцияси. Ўзбекистон уруғ дўконларида кенг сотилади. Сариқ-жигарранг пўстли, овал шакли. Сақлаш хусусияти ажойиб. Тижорат ва экспорт учун машҳур.",
        weight: "100–200 g",
        season: "O'rta (110–125 kun)",
        seasonCy: "Ўрта (110–125 кун)",
        taste: "O'rtacha achchiq, mazali, universal",
        tasteCy: "Ўртача аччиқ, мазали, универсал",
        shelfLife: "6–8 oy",
        shelfLifeCy: "6–8 ой",
      },
      {
        id: "pz_qizil",
        nameUz: "Qizil piyoz (Red Baron turi)",
        nameCy: "Қизил пиёз (Red Baron тури)",
        description:
          "Qizil-binafsha po'stli, salat va dekoratsiya uchun mashhur. O'zbekiston bozorlarida keng sotiladi. Ko'plab qizil nav nomlari bor — Red Baron, Redy va boshqalar. Barcha urug' do'konlarida topiladi.",
        descriptionCy:
          "Қизил-бинафша пўстли, салат ва декорация учун машҳур. Ўзбекистон бозорларида кенг сотилади. Кўплаб қизил нав номлари бор — Red Baron, Redy ва бошқалар.",
        weight: "80–160 g",
        season: "O'rta (110–120 kun)",
        seasonCy: "Ўрта (110–120 кун)",
        taste: "Kamroq achchiq, salat uchun ideal",
        tasteCy: "Камроқ аччиқ, салат учун идеал",
        shelfLife: "4–6 oy",
        shelfLifeCy: "4–6 ой",
      },
      {
        id: "pz_oq_piyoz",
        nameUz: "Oq piyoz (Mahalliy)",
        nameCy: "Оқ пиёз (Маҳаллий)",
        description:
          "O'zbekistonning an'anaviy oq po'stli navi. Surxondaryo va Qashqadaryo viloyatlarida keng tarqalgan. Yumaloq, oq po'stli. Tashkentda ham qishloq bozorlarida uchraydi. Pishirishda ayniqsa qadrlangan.",
        descriptionCy:
          "Ўзбекистоннинг анъанавий оқ пўстли нави. Сурхондарё ва Қашқадарё вилоятларида кенг тарқалган. Юмалоқ, оқ пўстли. Пиширишда айниқса қадрланган.",
        weight: "80–180 g",
        season: "O'rta (105–120 kun)",
        seasonCy: "Ўрта (105–120 кун)",
        taste: "Kamroq achchiq, mazali, pishirishga mos",
        tasteCy: "Камроқ аччиқ, мазали, пиширишга мос",
        shelfLife: "4–6 oy",
        shelfLifeCy: "4–6 ой",
      },
      {
        id: "pz_samarqand",
        nameUz: "Samarqand mahalliy",
        nameCy: "Самарқанд маҳаллий",
        description:
          "Samarqand viloyatining an'anaviy mahalliy navi. Sariq po'stli, yumaloq. Fermerlar urug'ni avloddan-avlodga o'tkazadi. Mahalliy bozorda alohida talabgir — ayniqsa osh uchun.",
        descriptionCy:
          "Самарқанд вилоятининг анъанавий маҳаллий нави. Сариқ пўстли, юмалоқ. Фермерлар уруғни авлоддан-авлодга ўтказади. Маҳаллий бозорда алоҳида талабгир — айниқса ош учун.",
        weight: "100–250 g",
        season: "O'rta (108–125 kun)",
        seasonCy: "Ўрта (108–125 кун)",
        taste: "Achchiq, xushbo'y, osh uchun ideal",
        tasteCy: "Аччиқ, хушбўй, ош учун идеал",
        shelfLife: "6–8 oy",
        shelfLifeCy: "6–8 ой",
      },
      {
        id: "pz_xorazm",
        nameUz: "Xorazm mahalliy",
        nameCy: "Хоразм маҳаллий",
        description:
          "Xorazm viloyatining mahalliy navi. Yirik boshi, sariq po'stli. Xorazm oshi va milliy taomlari uchun maxsus qadrlangan. Xorazm bozorida alohida sotiladi.",
        descriptionCy:
          "Хоразм вилоятининг маҳаллий нави. Йирик боши, сариқ пўстли. Хоразм оши ва миллий таомлари учун махсус қадрланган. Хоразм бозорида алоҳида сотилади.",
        weight: "150–300 g",
        season: "Kech (120–135 kun)",
        seasonCy: "Кеч (120–135 кун)",
        taste: "O'ta achchiq, xushbo'y, osh uchun ideal",
        tasteCy: "Ўта аччиқ, хушбўй, ош учун идеал",
        shelfLife: "7–9 oy",
        shelfLifeCy: "7–9 ой",
      },
      {
        id: "pz_centurion_f1",
        nameUz: "Centurion F1",
        nameCy: "Центурион F1",
        description:
          "Gollandiya gidrid navi. O'zbekiston tijorat piyoz fermerlari orasida ommaviylashib bormoqda. Bir tekis pishishi va yuqori hosildorligi bilan ajralib turadi. Ko'plab agrofirmalar tarqatadi.",
        descriptionCy:
          "Голландия гибрид нави. Ўзбекистон тижорат пиёз фермерлари орасида оммавийлашиб бормоқда. Бир текис пишиши ва юқори ҳосилдорлиги билан ажралиб туради.",
        weight: "100–200 g",
        season: "O'rta (105–115 kun)",
        seasonCy: "Ўрта (105–115 кун)",
        taste: "O'rtacha achchiq, mazali, universal",
        tasteCy: "Ўртача аччиқ, мазали, универсал",
        shelfLife: "5–7 oy",
        shelfLifeCy: "5–7 ой",
      },
      {
        id: "pz_hercules_f1",
        nameUz: "Hercules F1",
        nameCy: "Геркулес F1",
        description:
          "Gollandiya gidrid navi. O'zbekiston urug' do'konlarida sotiladi. Sariq po'stli, yirik boshli. Yuqori hosildorligi va uzoq saqlash xususiyati bilan mashhur. Tijorat fermerlari uchun mos.",
        descriptionCy:
          "Голландия гибрид нави. Ўзбекистон уруғ дўконларида сотилади. Сариқ пўстли, йирик бошли. Юқори ҳосилдорлиги ва узоқ сақлаш хусусияти билан машҳур.",
        weight: "150–300 g",
        season: "O'rta (108–120 kun)",
        seasonCy: "Ўрта (108–120 кун)",
        taste: "O'rtacha achchiq, mazali",
        tasteCy: "Ўртача аччиқ, мазали",
        shelfLife: "6–8 oy",
        shelfLifeCy: "6–8 ой",
      },
      {
        id: "pz_karatalskiy",
        nameUz: "Karatalskiy",
        nameCy: "Каратальский",
        description:
          "O'rta Osiyo mintaqaviy navi. Qozog'iston va O'zbekiston chegarasidagi hududlarda keng tarqalgan. Sariq po'stli, yumaloq. O'zbekiston shimoliy viloyatlarida — Toshkent, Sirdaryo — keng tarqalgan.",
        descriptionCy:
          "Ўрта Осиё минтақавий нави. Қозоғистон ва Ўзбекистон чегарасидаги ҳудудларда кенг тарқалган. Сариқ пўстли, юмалоқ. Ўзбекистон шимолий вилоятларида кенг тарқалган.",
        weight: "100–200 g",
        season: "O'rta (108–120 kun)",
        seasonCy: "Ўрта (108–120 кун)",
        taste: "Achchiq, o'tkir, pishirishga mos",
        tasteCy: "Аччиқ, ўткир, пиширишга мос",
        shelfLife: "6–8 oy",
        shelfLifeCy: "6–8 ой",
      },
      {
        id: "pz_bessonovsky",
        nameUz: "Bessonovsky",
        nameCy: "Бессоновский",
        description:
          "Rossiya seleksiyasi. O'zbekistonda tuzlash va konserva uchun ko'p qo'llaniladi. Kichik boshli, sariq-jigarrang po'stli. Uzoq saqlashga juda mos. Barcha viloyat urug' do'konlarida topiladi.",
        descriptionCy:
          "Россия селекцияси. Ўзбекистонда тузлаш ва консерва учун кўп қўлланилади. Кичик бошли, сариқ-жигарранг пўстли. Узоқ сақлашга жуда мос.",
        weight: "50–100 g",
        season: "Kech (125–140 kun)",
        seasonCy: "Кеч (125–140 кун)",
        taste: "O'ta achchiq, tuzlash va konserva uchun ideal",
        tasteCy: "Ўта аччиқ, тузлаш ва консерва учун идеал",
        shelfLife: "8–10 oy",
        shelfLifeCy: "8–10 ой",
      },
      {
        id: "pz_globo",
        nameUz: "Globo",
        nameCy: "Глобо",
        description:
          "Yirik boshli tijorat navi. O'zbekiston urug' do'konlarida mavjud. Sariq po'stli, yumaloq. Yirik mevali bo'lgani uchun bozorda alohida talabgir. Tijorat fermerlari orasida mashhur.",
        descriptionCy:
          "Йирик бошли тижорат нави. Ўзбекистон уруғ дўконларида мавжуд. Сариқ пўстли, юмалоқ. Йирик мевали бўлгани учун бозорда алоҳида талабгир.",
        weight: "200–400 g",
        season: "O'rta (110–122 kun)",
        seasonCy: "Ўрта (110–122 кун)",
        taste: "Kamroq achchiq, mazali, salat uchun mos",
        tasteCy: "Камроқ аччиқ, мазали, салат учун мос",
        shelfLife: "4–6 oy",
        shelfLifeCy: "4–6 ой",
      },
      {
        id: "pz_kobra_f1",
        nameUz: "Kobra F1",
        nameCy: "Кобра F1",
        description:
          "Gollandiya gidrid navi. O'zbekiston tijorat fermerlari orasida mashhur. Sariq po'stli, o'rta katta boshli. Kasalliklarga chidamliligi yuqori. Ko'plab agrofirmalar tarqatadi.",
        descriptionCy:
          "Голландия гибрид нави. Ўзбекистон тижорат фермерлари орасида машҳур. Сариқ пўстли, ўрта катта бошли. Касалликларга чидамлилиги юқори.",
        weight: "100–200 g",
        season: "O'rta (108–118 kun)",
        seasonCy: "Ўрта (108–118 кун)",
        taste: "O'rtacha achchiq, mazali",
        tasteCy: "Ўртача аччиқ, мазали",
        shelfLife: "5–7 oy",
        shelfLifeCy: "5–7 ой",
      },
      {
        id: "pz_sturon",
        nameUz: "Sturon",
        nameCy: "Стурон",
        description:
          "Gollandiya seleksiyasi. O'zbekiston urug' do'konlarida sotiladi. Sariq po'stli, uzunchoq oval shaklli. Saqlash xususiyati juda yaxshi. Tijorat fermerlari uchun tavsiya etiladi.",
        descriptionCy:
          "Голландия селекцияси. Ўзбекистон уруғ дўконларида сотилади. Сариқ пўстли, узунчоқ овал шакли. Сақлаш хусусияти жуда яхши. Тижорат фермерлари учун тавсия этилади.",
        weight: "100–180 g",
        season: "O'rta kech (115–128 kun)",
        seasonCy: "Ўрта кеч (115–128 кун)",
        taste: "Achchiq, o'tkir, pishirishga mos",
        tasteCy: "Аччиқ, ўткир, пиширишга мос",
        shelfLife: "7–9 oy",
        shelfLifeCy: "7–9 ой",
      },
      {
        id: "pz_aleko",
        nameUz: "Aleko",
        nameCy: "Алеко",
        description:
          "Rossiya seleksiyasi. O'zbekiston urug' bozorlarida mavjud. Sariq-jigarrang po'stli, o'rta katta boshli. Erta-o'rta pishadigan. Kichik fermer xo'jaliklari uchun qulay.",
        descriptionCy:
          "Россия селекцияси. Ўзбекистон уруғ бозорларида мавжуд. Сариқ-жигарранг пўстли, ўрта катта бошли. Эрта-ўрта пишадиган. Кичик фермер хўжаликлари учун қулай.",
        weight: "80–160 g",
        season: "Erta (90–105 kun)",
        seasonCy: "Эрта (90–105 кун)",
        taste: "Achchiq, mazali, pishirishga mos",
        tasteCy: "Аччиқ, мазали, пиширишга мос",
        shelfLife: "5–7 oy",
        shelfLifeCy: "5–7 ой",
      },
      {
        id: "pz_fergana",
        nameUz: "Farg'ona mahalliy",
        nameCy: "Фарғона маҳаллий",
        description:
          "Farg'ona vodiysi mahalliy navi. Andijon, Namangan, Farg'ona viloyatlarida keng tarqalgan. Sariq-yashil po'stli, yumaloq. Fermerlar urug'ni avloddan-avlodga o'tkazib kelgan. Osh uchun ajoyib.",
        descriptionCy:
          "Фарғона водийси маҳаллий нави. Андижон, Намарган, Фарғона вилоятларида кенг тарқалган. Сариқ-яшил пўстли, юмалоқ. Фермерлар уруғни авлоддан-авлодга ўтkazib kelgan.",
        weight: "100–220 g",
        season: "O'rta kech (115–130 kun)",
        seasonCy: "Ўрта кеч (115–130 кун)",
        taste: "Achchiq, xushbo'y, osh uchun ideal",
        tasteCy: "Аччиқ, хушбўй, ош учун идеал",
        shelfLife: "6–8 oy",
        shelfLifeCy: "6–8 ой",
      },
      {
        id: "pz_shetana",
        nameUz: "Shetana",
        nameCy: "Шетана",
        description:
          "O'zbekiston va Qozog'iston bozorlarida 'Shetana' nomi bilan tanilgan nav. Toshkent va Sirdaryo viloyatlarida keng tarqalgan. Sariq po'stli. Mahalliy urug' bozorlarida sotiladi.",
        descriptionCy:
          "Ўзбекистон ва Қозоғистон бозорларида 'Шетана' номи билан танилган нав. Тошкент ва Сирдарё вилоятларида кенг тарқалган. Сариқ пўстли. Маҳаллий уруғ бозорларида сотилади.",
        weight: "100–200 g",
        season: "O'rta (108–120 kun)",
        seasonCy: "Ўрта (108–120 кун)",
        taste: "Achchiq, o'tkir, pishirishga mos",
        tasteCy: "Аччиқ, ўткир, пиширишга мос",
        shelfLife: "6–8 oy",
        shelfLifeCy: "6–8 ой",
      },
      {
        id: "pz_yangi_ozbek",
        nameUz: "Yangi O'zbek",
        nameCy: "Янги Ўзбек",
        description:
          "O'zbekiston seleksiya stantsiyalari tomonidan yangi chiqarilgan navi. Mahalliy iqlimga moslashgan, kasalliklarga chidamli. Toshkent seleksiya stantsiyasidan urug' olinadi. Yuqori hosildorlik.",
        descriptionCy:
          "Ўзбекистон селекция станциялари томонидан янги чиқарилган нав. Маҳаллий иқлимга мослашган, касалликларга чидамли. Тошкент селекция станциясидан уруғ олинади.",
        weight: "100–220 g",
        season: "O'rta (108–122 kun)",
        seasonCy: "Ўрта (108–122 кун)",
        taste: "Achchiq, mazali, pishirishga ideal",
        tasteCy: "Аччиқ, мазали, пиширишга идеал",
        shelfLife: "6–8 oy",
        shelfLifeCy: "6–8 ой",
      },
    ],
  },
];

export function getCropById(id: string): Crop | undefined {
  return crops.find((c) => c.id === id);
}

export function getVarietyById(
  varietyId: string
): { crop: Crop; variety: Variety } | undefined {
  for (const crop of crops) {
    const variety = crop.varieties.find((v) => v.id === varietyId);
    if (variety) return { crop, variety };
  }
  return undefined;
}
