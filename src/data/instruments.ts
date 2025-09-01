export interface Instrument {
  id: string;
  slug: string;
  nameEn: string;
  nameMn: string;
  descriptionEn: string;
  descriptionMn: string;
  overviewEn: string;
  overviewMn: string;
  uniqueFeaturesEn: string;
  uniqueFeaturesMn: string;
  originHistoryEn: string;
  originHistoryMn: string;
  image: string;
  category: string;
}

export const instruments: Instrument[] = [
  {
    id: "1",
    slug: "morin-khuur",
    nameEn: "Morin Khuur",
    nameMn: "Морин хуур",
    descriptionEn: "The horse-head fiddle, Mongolia's national instrument",
    descriptionMn: "Морин толгойтой хуур, Монголын үндэсний хөгжмийн зэмсэг",
    overviewEn: "The Morin Khuur is a traditional Mongolian bowed string instrument with a distinctive horse-head carving at the top of its neck. It has two strings made of horsehair and produces a haunting, melodic sound that is deeply connected to Mongolian nomadic culture.",
    overviewMn: "Морин хуур нь уламжлалт монголын нумтай утас хөгжмийн зэмсэг бөгөөд түүний хүзүүний дээд хэсэгт морин толгойтой сийлбэртэй. Энэ нь морин үсээр хийсэн хоёр утастай бөгөөд монголын нүүдэлчин соёлд гүн холбоотой, сэтгэлд хоногшсон, аялгуутай дуу гаргадаг.",
    uniqueFeaturesEn: "The instrument features a carved horse head at the top, symbolizing the deep connection between Mongolians and horses. The bow is also made of horsehair, and the sound is produced by drawing the bow across the two strings.",
    uniqueFeaturesMn: "Энэ зэмсэг нь дээд хэсэгт сийлсэн морин толгойтой бөгөөд монголчууд болон морин хоорондын гүн холбоог илэрхийлдэг. Нум нь мөн морин үсээр хийгдсэн бөгөөд дуу нь хоёр утсыг нумтай дайрч гардаг.",
    originHistoryEn: "The Morin Khuur dates back to the 13th century and is believed to have been created by nomadic herders. It has been used in traditional ceremonies, storytelling, and as accompaniment for throat singing (khoomei).",
    originHistoryMn: "Морин хуур нь 13-р зуунд үүссэн бөгөөд нүүдэлчин малчид бүтээсэн гэж үздэг. Энэ нь уламжлалт ёслол, үлгэр яриа, болон хоолойн дуу (хөөмей)-ийн дагалт хөгжмөөр ашиглагддаг байсан.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "string"
  },
  {
    id: "2",
    slug: "ikh-khuur",
    nameEn: "Ikh Khuur",
    nameMn: "Их хуур",
    descriptionEn: "Mongolian double bass, providing deep resonant tones",
    descriptionMn: "Монголын давхар бас, гүн резонант аялгуу өгдөг",
    overviewEn: "The Ikh Khuur is a larger version of the Morin Khuur, serving as the bass instrument in traditional Mongolian ensembles. It produces deep, resonant tones that provide the foundation for the musical harmony.",
    overviewMn: "Их хуур нь Морин хуурын том хувилбар бөгөөд уламжлалт монгол хамтлагуудад бас хөгжмийн зэмсэг болж үйлчилдэг. Энэ нь гүн, резонант аялгуу гаргаж, хөгжмийн эв найрлын суурийг бүрдүүлдэг.",
    uniqueFeaturesEn: "Larger body and longer strings create deeper tones. Often played with a more deliberate, rhythmic approach to establish the musical foundation.",
    uniqueFeaturesMn: "Том бие болон урт утас нь илүү гүн аялгуу үүсгэдэг. Ихэвчлэн хөгжмийн суурийг бүрдүүлэхийн тулд илүү санаатай, ритмик аргаар тоглогддог.",
    originHistoryEn: "Developed as an accompaniment to the Morin Khuur to provide bass support in traditional Mongolian music ensembles.",
    originHistoryMn: "Уламжлалт монгол хөгжмийн хамтлагуудад бас дэмжлэг үзүүлэхийн тулд Морин хуурын дагалт хөгжмөөр хөгжсөн.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "string"
  },
  {
    id: "3",
    slug: "khuuchir",
    nameEn: "Khuuchir",
    nameMn: "Хуучир",
    descriptionEn: "Traditional Mongolian bowed string instrument",
    descriptionMn: "Уламжлалт монголын нумтай утас хөгжмийн зэмсэг",
    overviewEn: "The Khuuchir is a traditional Mongolian bowed string instrument with a unique sound that complements other instruments in the ensemble.",
    overviewMn: "Хуучир нь хамтлагийн бусад зэмсгүүдтэй нэгдэж, өвөрмөц дуутай уламжлалт монголын нумтай утас хөгжмийн зэмсэг юм.",
    uniqueFeaturesEn: "Features a distinctive body shape and string arrangement that creates a unique timbre in the ensemble.",
    uniqueFeaturesMn: "Хамтлагийн өвөрмөц тембр үүсгэдэг онцлог биеийн хэлбэр болон утасны зохион байгуулалттай.",
    originHistoryEn: "Traditional instrument used in Mongolian folk music and ceremonies.",
    originHistoryMn: "Монгол ардын хөгжмөөр болон ёслолуудад ашиглагддаг уламжлалт зэмсэг.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "string"
  },
  {
    id: "4",
    slug: "yoochin",
    nameEn: "Yoochin",
    nameMn: "Ёочин",
    descriptionEn: "Mongolian hammered dulcimer",
    descriptionMn: "Монголын алхмаар цохих дулсимер",
    overviewEn: "The Yoochin is a hammered dulcimer instrument that produces bright, percussive tones. It is played by striking the strings with small hammers.",
    overviewMn: "Ёочин нь гэрэлтэй, цохилттой аялгуу гаргадаг алхмаар цохих дулсимер зэмсэг юм. Энэ нь жижиг алхмаар утсыг цохиж тоглогддог.",
    uniqueFeaturesEn: "Produces bright, metallic tones and is often used for melodic lines and rhythmic accompaniment.",
    uniqueFeaturesMn: "Гэрэлтэй, металл аялгуу гаргаж, ихэвчлэн аялгууны мөр болон ритмик дагалт хөгжмөөр ашиглагддаг.",
    originHistoryEn: "Introduced to Mongolia through cultural exchanges and adapted to traditional Mongolian music.",
    originHistoryMn: "Соёлын солилцоогоор Монголд нэвтэрч, уламжлалт монгол хөгжмөөр дасан зохицсон.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "percussion"
  },
  {
    id: "5",
    slug: "topshur",
    nameEn: "Topshur",
    nameMn: "Товшур",
    descriptionEn: "Traditional Mongolian plucked string instrument",
    descriptionMn: "Уламжлалт монголын татаж тоглох утас хөгжмийн зэмсэг",
    overviewEn: "The Topshur is a traditional Mongolian plucked string instrument similar to a lute, with a round body and long neck.",
    overviewMn: "Товшур нь дугуй бие, урт хүзүүтэй, люттай төстэй уламжлалт монголын татаж тоглох утас хөгжмийн зэмсэг юм.",
    uniqueFeaturesEn: "Warm, resonant tones produced by plucking the strings. Often used for accompaniment and solo performances.",
    uniqueFeaturesMn: "Утсыг татаж гаргадаг дулаан, резонант аялгуу. Ихэвчлэн дагалт хөгжмөөр болон ганц бие тоглолтоор ашиглагддаг.",
    originHistoryEn: "Traditional instrument used by nomadic herders for entertainment and storytelling.",
    originHistoryMn: "Нүүдэлчин малчид наадам, үлгэр ярианд ашигладаг уламжлалт зэмсэг.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "string"
  },
  {
    id: "6",
    slug: "shanz",
    nameEn: "Shanz",
    nameMn: "Шанз",
    descriptionEn: "Traditional Mongolian plucked lute",
    descriptionMn: "Уламжлалт монголын татаж тоглох лют",
    overviewEn: "The Shanz is a traditional Mongolian plucked lute instrument with a distinctive sound that complements other instruments in the ensemble.",
    overviewMn: "Шанз нь хамтлагийн бусад зэмсгүүдтэй нэгдэж, өвөрмөц дуутай уламжлалт монголын татаж тоглох лют зэмсэг юм.",
    uniqueFeaturesEn: "Features a distinctive body shape and string arrangement that creates a unique timbre in the ensemble.",
    uniqueFeaturesMn: "Хамтлагийн өвөрмөц тембр үүсгэдэг онцлог биеийн хэлбэр болон утасны зохион байгуулалттай.",
    originHistoryEn: "Traditional instrument used in Mongolian folk music and ceremonies.",
    originHistoryMn: "Монгол ардын хөгжмөөр болон ёслолуудад ашиглагддаг уламжлалт зэмсэг.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "string"
  },
  {
    id: "7",
    slug: "yatga",
    nameEn: "Yatga",
    nameMn: "Ятга",
    descriptionEn: "Traditional Mongolian zither",
    descriptionMn: "Уламжлалт монголын цитер",
    overviewEn: "The Yatga is a traditional Mongolian zither instrument that produces ethereal, melodic tones. It is played by plucking the strings with picks.",
    overviewMn: "Ятга нь сансрын, аялгуутай дуу гаргадаг уламжлалт монголын цитер зэмсэг юм. Энэ нь утсыг сонголтоор татаж тоглогддог.",
    uniqueFeaturesEn: "Produces ethereal, melodic tones and is often used for melodic lines and atmospheric music.",
    uniqueFeaturesMn: "Сансрын, аялгуутай дуу гаргаж, ихэвчлэн аялгууны мөр болон агаарын хөгжмөөр ашиглагддаг.",
    originHistoryEn: "Traditional instrument with deep roots in Mongolian nomadic culture and spiritual practices.",
    originHistoryMn: "Монголын нүүдэлчин соёл болон сүнсний дадлагатай гүн үндэстэй уламжлалт зэмсэг.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "string"
  },
  {
    id: "8",
    slug: "igil-khuur",
    nameEn: "Igil Khuur",
    nameMn: "Игил хуур",
    descriptionEn: "Traditional Tuvan bowed instrument",
    descriptionMn: "Уламжлалт тувагийн нумтай зэмсэг",
    overviewEn: "The Igil Khuur is a traditional Tuvan bowed string instrument that produces deep, resonant tones similar to the Morin Khuur.",
    overviewMn: "Игил хуур нь Морин хууртай төстэй гүн, резонант аялгуу гаргадаг уламжлалт тувагийн нумтай утас хөгжмийн зэмсэг юм.",
    uniqueFeaturesEn: "Produces deep, resonant tones and is often used for traditional Tuvan music and throat singing accompaniment.",
    uniqueFeaturesMn: "Гүн, резонант аялгуу гаргаж, ихэвчлэн уламжлалт тувагийн хөгжмөөр болон хоолойн дууны дагалт хөгжмөөр ашиглагддаг.",
    originHistoryEn: "Traditional instrument from the Tuvan region, used in traditional music and cultural ceremonies.",
    originHistoryMn: "Тувагийн бүс нутгийн уламжлалт зэмсэг, уламжлалт хөгжмөөр болон соёлын ёслолуудад ашиглагддаг.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "string"
  },
  {
    id: "9",
    slug: "tsuur",
    nameEn: "Tsuur",
    nameMn: "Цуур",
    descriptionEn: "Traditional Mongolian end-blown flute",
    descriptionMn: "Уламжлалт монголын төгсгөлөөс үлээх найрал",
    overviewEn: "The Tsuur is a traditional Mongolian end-blown flute that produces haunting, melodic tones. It is made from wood or bamboo.",
    overviewMn: "Цуур нь сэтгэлд хоногшсон, аялгуутай дуу гаргадаг уламжлалт монголын төгсгөлөөс үлээх найрал юм. Энэ нь мод эсвэл бамбагаар хийгддэг.",
    uniqueFeaturesEn: "Produces haunting, melodic tones and is often used for traditional Mongolian music and spiritual practices.",
    uniqueFeaturesMn: "Сэтгэлд хоногшсон, аялгуутай дуу гаргаж, ихэвчлэн уламжлалт монгол хөгжмөөр болон сүнсний дадлагад ашиглагддаг.",
    originHistoryEn: "Traditional instrument with deep spiritual significance in Mongolian nomadic culture.",
    originHistoryMn: "Монголын нүүдэлчин соёлд гүн сүнсний ач холбогдолтой уламжлалт зэмсэг.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "wind"
  },
  {
    id: "10",
    slug: "ever-buree",
    nameEn: "Ever Büree",
    nameMn: "Эвер Бүрээ",
    descriptionEn: "Traditional Mongolian horn",
    descriptionMn: "Уламжлалт монголын эвэр",
    overviewEn: "The Ever Büree is a traditional Mongolian horn instrument that produces powerful, resonant tones. It is often used in ceremonial music.",
    overviewMn: "Эвер Бүрээ нь хүчирхэг, резонант аялгуу гаргадаг уламжлалт монголын эвэр зэмсэг юм. Энэ нь ихэвчлэн ёслолын хөгжмөөр ашиглагддаг.",
    uniqueFeaturesEn: "Produces powerful, resonant tones and is often used for ceremonial music and traditional celebrations.",
    uniqueFeaturesMn: "Хүчирхэг, резонант аялгуу гаргаж, ихэвчлэн ёслолын хөгжмөөр болон уламжлалт баяр наадамд ашиглагддаг.",
    originHistoryEn: "Traditional instrument used in Mongolian ceremonies and traditional celebrations.",
    originHistoryMn: "Монголын ёслолууд болон уламжлалт баяр наадамд ашиглагддаг уламжлалт зэмсэг.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "wind"
  },
  {
    id: "11",
    slug: "limbe",
    nameEn: "Limbe",
    nameMn: "Лимбэ",
    descriptionEn: "Traditional Mongolian transverse flute",
    descriptionMn: "Уламжлалт монголын хөндлөн найрал",
    overviewEn: "The Limbe is a traditional Mongolian transverse flute that produces clear, melodic tones. It is played by blowing across the mouthpiece.",
    overviewMn: "Лимбэ нь тод, аялгуутай дуу гаргадаг уламжлалт монголын хөндлөн найрал юм. Энэ нь амны хэсгийг үлээж тоглогддог.",
    uniqueFeaturesEn: "Produces clear, melodic tones and is often used for traditional Mongolian music and folk songs.",
    uniqueFeaturesMn: "Тод, аялгуутай дуу гаргаж, ихэвчлэн уламжлалт монгол хөгжмөөр болон ардын дуунуудад ашиглагддаг.",
    originHistoryEn: "Traditional instrument used in Mongolian folk music and traditional celebrations.",
    originHistoryMn: "Монгол ардын хөгжмөөр болон уламжлалт баяр наадамд ашиглагддаг уламжлалт зэмсэг.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "wind"
  },
  {
    id: "12",
    slug: "table",
    nameEn: "Table",
    nameMn: "Табла",
    descriptionEn: "Traditional Mongolian drum",
    descriptionMn: "Уламжлалт монголын бөмбөр",
    overviewEn: "The Table is a traditional Mongolian drum that produces rhythmic, percussive tones. It is often used for accompaniment and rhythmic support.",
    overviewMn: "Табла нь ритмик, цохилттой аялгуу гаргадаг уламжлалт монголын бөмбөр юм. Энэ нь ихэвчлэн дагалт хөгжмөөр болон ритмик дэмжлэгт ашиглагддаг.",
    uniqueFeaturesEn: "Produces rhythmic, percussive tones and is often used for rhythmic accompaniment and traditional dance music.",
    uniqueFeaturesMn: "Ритмик, цохилттой аялгуу гаргаж, ихэвчлэн ритмик дагалт хөгжмөөр болон уламжлалт бүжиг хөгжмөөр ашиглагддаг.",
    originHistoryEn: "Traditional instrument used in Mongolian traditional music and dance performances.",
    originHistoryMn: "Монголын уламжлалт хөгжмөөр болон бүжиг тоглолтуудад ашиглагддаг уламжлалт зэмсэг.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "percussion"
  },
  {
    id: "13",
    slug: "khengereg",
    nameEn: "Khengereg",
    nameMn: "Хэнгэрэг",
    descriptionEn: "Traditional Mongolian bell",
    descriptionMn: "Уламжлалт монголын хонх",
    overviewEn: "The Khengereg is a traditional Mongolian bell instrument that produces clear, resonant tones. It is often used in ceremonial music.",
    overviewMn: "Хэнгэрэг нь тод, резонант аялгуу гаргадаг уламжлалт монголын хонх зэмсэг юм. Энэ нь ихэвчлэн ёслолын хөгжмөөр ашиглагддаг.",
    uniqueFeaturesEn: "Produces clear, resonant tones and is often used for ceremonial music and traditional celebrations.",
    uniqueFeaturesMn: "Тод, резонант аялгуу гаргаж, ихэвчлэн ёслолын хөгжмөөр болон уламжлалт баяр наадамд ашиглагддаг.",
    originHistoryEn: "Traditional instrument used in Mongolian ceremonies and spiritual practices.",
    originHistoryMn: "Монголын ёслолууд болон сүнсний дадлагад ашиглагддаг уламжлалт зэмсэг.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "percussion"
  },
  {
    id: "14",
    slug: "tuur",
    nameEn: "Tuur",
    nameMn: "Туур",
    descriptionEn: "Traditional Mongolian frame drum",
    descriptionMn: "Уламжлалт монголын хүрээтэй бөмбөр",
    overviewEn: "The Tuur is a traditional Mongolian frame drum that produces deep, resonant tones. It is often used for rhythmic accompaniment.",
    overviewMn: "Туур нь гүн, резонант аялгуу гаргадаг уламжлалт монголын хүрээтэй бөмбөр юм. Энэ нь ихэвчлэн ритмик дагалт хөгжмөөр ашиглагддаг.",
    uniqueFeaturesEn: "Produces deep, resonant tones and is often used for rhythmic accompaniment and traditional dance music.",
    uniqueFeaturesMn: "Гүн, резонант аялгуу гаргаж, ихэвчлэн ритмик дагалт хөгжмөөр болон уламжлалт бүжиг хөгжмөөр ашиглагддаг.",
    originHistoryEn: "Traditional instrument used in Mongolian traditional music and dance performances.",
    originHistoryMn: "Монголын уламжлалт хөгжмөөр болон бүжиг тоглолтуудад ашиглагддаг уламжлалт зэмсэг.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&h=600&fit=crop",
    category: "percussion"
  }
];
