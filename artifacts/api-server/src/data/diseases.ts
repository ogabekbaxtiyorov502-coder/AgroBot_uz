export interface Disease {
  name: string;
  nameCy: string;
  symptoms: string;
  symptomsCy: string;
  treatment: string;
  treatmentCy: string;
}

export const diseasesByCrop: Record<string, Disease[]> = {
  tarvuz: [
    {
      name: "Unli shudring (Powdery Mildew)",
      nameCy: "Унли шудринг (Powdery Mildew)",
      symptoms: "Barg yuzasida oq un singari qoplama paydo bo'ladi. Barglar sarg'ayib to'kiladi.",
      symptomsCy: "Барг юзасида оқ ун сингари қоплама пайдо бўлади. Баргlar сарғайиб тўкилади.",
      treatment: "Kükürt asosidagi fungitsidlar (Topaz, Tiovit) bilan purkash. 7–10 kunda bir marta takrorlash.",
      treatmentCy: "Kükürt asosidagi fungitsidlar (Topaz, Tiovit) bilan purkash. 7–10 kunda bir marta takrorlash.",
    },
    {
      name: "Fusarioz so'lishi",
      nameCy: "Фузариоз сўлиши",
      symptoms: "O'simlik to'satdan so'lib qoladi. Ildiz va poya kesimida qo'ng'ir rang ko'rinadi.",
      symptomsCy: "Ўсимлик тўсатдан сўлиб қолади. Илдиз ва поя кесимида қўнғир ранг кўринади.",
      treatment: "Trichoderma asosidagi biologik preparatlar. Tuproqni sog'lomlashtirish. Kasallangan o'simliklarni yo'qotish.",
      treatmentCy: "Trichoderma asosidagi biologik preparatlar. Tupроqни соғломлаштириш. Касалланган ўсимликларни йўқотиш.",
    },
    {
      name: "Antraknoз",
      nameCy: "Антракноз",
      symptoms: "Barglarda yumaloq qo'ng'ir dog'lar. Meva ustida botgan yaralar hosil bo'ladi.",
      symptomsCy: "Barglarda yumaloq qo'ng'ir dog'lar. Meva ustida botgan yaralar hosil bo'ladi.",
      treatment: "Mis asosidagi fungitsidlar (1% Bordeaux aralashmasi). Dalaparvarishda gigiena saqlash.",
      treatmentCy: "Mis asosidagi fungitsidlar (1% Бордо аралашмаси). Далапарваришда гигиена сақлаш.",
    },
    {
      name: "Baqterioz",
      nameCy: "Бактериоз",
      symptoms: "Barglarida moysimon, suv singari dog'lar. Keyinchalik qo'ng'irlanadi va qurib qoladi.",
      symptomsCy: "Барглада мойсимон, сув сингари доғлар. Кейинчалик қўнғирланади ва қуриб қолади.",
      treatment: "Mis xlorid yoki mis sulfat eritmasi bilan ishlov berish. Sog'lom urug'dan foydalanish.",
      treatmentCy: "Mis xlorid yoki mis sulfat eritmasi bilan ishlov berish. Sog'lom urug'dan foydalanish.",
    },
    {
      name: "Qovun chivin (Aphid)",
      nameCy: "Қовун чивин (Aphid)",
      symptoms: "Yosh barglar burishadi, o'sish sekinlashadi. Barg tagida mayda hasharotlar ko'rinadi.",
      symptomsCy: "Yosh barglar burishadi, o'sish sekinlashadi. Barg tagida mayda hasharotlar ko'rinadi.",
      treatment: "Insektitsidlar (Konfidor, Aktara) bilan purkash. Tabiiy dushmanlar (ladybug) ni jalb qilish.",
      treatmentCy: "Insektitsidlar (Konfidor, Aktara) bilan purkash. Tabiiy dushmanlar (ladybug) ni jalb qilish.",
    },
  ],
  qovun: [
    {
      name: "Unli shudring",
      nameCy: "Унли шудринг",
      symptoms: "Barglarda oq un qoplama. Barglar qovjirab qoladi.",
      symptomsCy: "Barglarда oq un qoplama. Barglar qovjirab qoladi.",
      treatment: "Kükürt asosidagi fungitsidlar. 7 kunda bir marta purkash.",
      treatmentCy: "Kükürt asosidagi fungitsidlar. 7 kunda bir marta purkash.",
    },
    {
      name: "Alternarioz",
      nameCy: "Альтернариоз",
      symptoms: "Barglarda qo'ng'ir oval dog'lar, atrofi sariq hoshiya.",
      symptomsCy: "Barglarda qo'ng'ir oval dog'lar, atrofi sariq hoshiya.",
      treatment: "Iprodion yoki mankozeb asosidagi fungitsidlar.",
      treatmentCy: "Iprodion yoki mankozeb asosidagi fungitsidlar.",
    },
    {
      name: "Mozaika virusi",
      nameCy: "Мозаика вируси",
      symptoms: "Barglarda sariq-yashil mozaika naqsh. O'sish to'xtaydi.",
      symptomsCy: "Barglarda sariq-yashil mozaika naqsh. O'sish to'xtaydi.",
      treatment: "Virus bilan kasallangan o'simliklarni yo'qotish. Hasharotlarga qarshi kurashish.",
      treatmentCy: "Virus bilan kasallangan o'simliklarni yo'qotish. Hasharotlarga qarshi kurashish.",
    },
    {
      name: "O'simlik biti",
      nameCy: "Ўсимлик бити",
      symptoms: "Barg tagida ko'k-yashil mayda hasharotlar. Barglar burishib qoladi.",
      symptomsCy: "Barg tagida ko'k-yashil mayda hasharotlar. Barglar burishib qoladi.",
      treatment: "Insektitsidlar bilan muolaja. Neem moyi purkash.",
      treatmentCy: "Insektitsidlar bilan muolaja. Neem moyi purkash.",
    },
    {
      name: "Kök chirishi",
      nameCy: "Кўк чириши",
      symptoms: "Ildiz va poya asosi yumshab chiriydi. O'simlik to'satdan so'liydi.",
      symptomsCy: "Ilroot va poya asosi yumshab chiriydi. O'simlik to'satdan so'liydi.",
      treatment: "Suv rejimini nazorat qilish. Trichoderma bilan tuproq ishlov.",
      treatmentCy: "Суv режимини назорат қилиш. Trichoderma bilan tuproq ishlov.",
    },
  ],
  pomidor: [
    {
      name: "Fitoftoroz (Late Blight)",
      nameCy: "Фитофтороз (Late Blight)",
      symptoms: "Barglarda qo'ng'ir dog'lar, barg tagi oq qoplama. Mevalar chiriydi.",
      symptomsCy: "Barglarda qo'ng'ir dog'lar, barg tagi oq qoplama. Mevalar chiriydi.",
      treatment: "Mankozeb yoki Ridomil Gold bilan muolaja. Namlikni pasaytirish.",
      treatmentCy: "Mankozeb yoki Ridomil Gold bilan muolaja. Namlikni pasaytirish.",
    },
    {
      name: "Vertiсillyoz so'lish",
      nameCy: "Вертициллёз сўлиш",
      symptoms: "Pastki barglar sarg'ayib tushadi. O'simlik asta-sekin so'liydi.",
      symptomsCy: "Pastki barglar sarg'ayib tushadi. O'simlik asta-sekin so'liydi.",
      treatment: "Biologik fungitsidlar. Almashlab ekish. Chidamli navlarni tanlash.",
      treatmentCy: "Biologik fungitsidlar. Almashlab ekish. Chidamli navlarni tanlash.",
    },
    {
      name: "Tomato Mosaic Virus",
      nameCy: "Томато Мозаика Вируси",
      symptoms: "Barglarda sariq mozaika. O'sish sekinlashadi, hosil kamayadi.",
      symptomsCy: "Barglarda sariq mozaika. O'sish sekinlashadi, hosil kamayadi.",
      treatment: "Kasallangan o'simliklarni yo'qotish. Issiqxona gigiena.",
      treatmentCy: "Kasallangan o'simliklarni yo'qotish. Issiqxona gigiena.",
    },
    {
      name: "Karam oq kappalagi",
      nameCy: "Карам оқ каппалаги",
      symptoms: "Barglar teshilib qoladi. Qurtlar mevalarda yin qiladi.",
      symptomsCy: "Barglar teshilib qoladi. Qurtlar mevalarda yin qiladi.",
      treatment: "Bt (Bacillus thuringiensis) biologik insektitsid. Lepidotsid.",
      treatmentCy: "Bt (Bacillus thuringiensis) biologik insektitsid. Lepidotsid.",
    },
    {
      name: "Blossom End Rot (Cho'qqi chirishi)",
      nameCy: "Blossom End Rot (Чўққи чириши)",
      symptoms: "Meva tagi qoraya boshlaydi va chirib ketadi.",
      symptomsCy: "Meva tagi qoraya boshlaydi va chirib ketadi.",
      treatment: "Kalsiy yetishmovchiligi. Sug'orish rejimini tartibga solish. Kaltsiy nitrat bilan oziqlantirib.",
      treatmentCy: "Kalsiy yetishmovchiligi. Sug'orish rejimini tartibga solish. Kaltsiy nitrat bilan oziqlantirib.",
    },
  ],
  bodring: [
    {
      name: "Unli shudring",
      nameCy: "Унли шудринг",
      symptoms: "Barglarda oq un qoplama. Barglar qovjirab sariq bo'lib tushadi.",
      symptomsCy: "Barglarda oq un qoplama. Barglar qovjirab sariq bo'lib tushadi.",
      treatment: "Topaz, Tiovit fungitsidlar. Kükürt purkash.",
      treatmentCy: "Topaz, Tiovit fungitsidlar. Kükürt purkash.",
    },
    {
      name: "Peronosporoz (Downy Mildew)",
      nameCy: "Пероноспороз (Downy Mildew)",
      symptoms: "Barg ustida sariq dog'lar, tagida binafsha-kulrang qoplama.",
      symptomsCy: "Barg ustida sariq dog'lar, tagida binafsha-kulrang qoplama.",
      treatment: "Mankozeb yoki mis asosidagi fungitsidlar. Shamollatishni yaxshilash.",
      treatmentCy: "Mankozeb yoki mis asosidagi fungitsidlar. Shamollatishni yaxshilash.",
    },
    {
      name: "Kök chirishi",
      nameCy: "Кўк чириши",
      symptoms: "Ildiz bo'g'zida qo'ng'ir chirishish. O'simlik to'satdan so'liydi.",
      symptomsCy: "Ildiz bo'g'zida qo'ng'ir chirishish. O'simlik to'satdan so'liydi.",
      treatment: "Suv rejimini kamaytirish. Tuproqni Trichoderma bilan ishlov berish.",
      treatmentCy: "Suv rejimini kamaytirish. Tuproqni Trichoderma bilan ishlov berish.",
      },
    {
      name: "O'simlik kana (Spider Mite)",
      nameCy: "Ўсимлик кана (Spider Mite)",
      symptoms: "Barglarda mayda sariq nuqtalar. Barg tagi ingichka to'r bilan qoplangan.",
      symptomsCy: "Barglarda mayda sariq nuqtalar. Barg tagi ingichka to'r bilan qoplangan.",
      treatment: "Akarisidlar (Fitoverm, Akarin). Namlikni oshirish. Tabiiy dushmanlar.",
      treatmentCy: "Akarisidlar (Fitoverm, Akarin). Namlikni oshirish. Tabiiy dushmanlar.",
    },
    {
      name: "Mozaika virusi",
      nameCy: "Мозаика вируси",
      symptoms: "Barglarda sariq-yashil mozaika naqsh. Mevalar deformatsiyalanadi.",
      symptomsCy: "Barglarda sariq-yashil mozaika naqsh. Mevalar deformatsiyalanadi.",
      treatment: "Kasallangan o'simliklarni olib tashlash. Bitlarga qarshi kurashish.",
      treatmentCy: "Kasallangan o'simliklarni olib tashlash. Bitlarga qarshi kurashish.",
    },
  ],
};

export function getDiseasesByCrop(cropId: string): Disease[] {
  return diseasesByCrop[cropId] ?? [];
}
