export interface HeroSlide {
  id: string;
  titleEn: string;
  titleMn: string;
  subtitleEn: string;
  subtitleMn: string;
  image: string;
  youtubeUrl: string;
  rating: number;
  duration: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    titleEn: "Echoes of the Steppe",
    titleMn: "Талын Цуурай",
    subtitleEn: "A mesmerizing journey through the ancient sounds of Mongolia, featuring the haunting melodies of the Morin Khuur and the rhythmic beats of traditional drums.",
    subtitleMn: "Монголын эртний дуу аялгуугаар аялсан гайхалтай аялал, Морин хуурын сэтгэл хөдөлгөм аялгуу болон уламжлалт бөмбөргийн ритмтэй цохилтуудтай.",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=600&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    rating: 8.5,
    duration: "2:45"
  },
  {
    id: "2",
    titleEn: "Golden Strings",
    titleMn: "Алтан Утас",
    subtitleEn: "Experience the ethereal beauty of traditional Mongolian string instruments, from the delicate tones of the Shanz to the powerful resonance of the Ikh Khuur.",
    subtitleMn: "Уламжлалт монгол утас хөгжмийн зэмсгүүдийн сансрын гоо үзэсгэлэнг мэдрээрэй, Шанзагийн нарийн аялгуунаас Их хуурын хүчирхэг резонанс хүртэл.",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200&h=600&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    rating: 8.8,
    duration: "3:12"
  },
  {
    id: "3",
    titleEn: "Nomadic Winds",
    titleMn: "Нүүдэлчин Салхи",
    subtitleEn: "The soul-stirring sounds of wind instruments echo across the vast Mongolian landscape, carrying stories of ancient nomadic traditions.",
    subtitleMn: "Салхин хөгжмийн зэмсгүүдийн сэтгэл хөдөлгөм дуу аялгуу нь Монголын өргөн уудам газар дээр цуурайдан, эртний нүүдэлчин уламжлалын түүхийг агуулсан.",
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=1200&h=600&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    rating: 8.2,
    duration: "2:58"
  },
  {
    id: "4",
    titleEn: "Sacred Rhythms",
    titleMn: "Ариун Ритм",
    subtitleEn: "Discover the spiritual connection between traditional percussion instruments and the sacred ceremonies of Mongolian culture.",
    subtitleMn: "Уламжлалт цохилтын хөгжмийн зэмсгүүд болон Монголын соёлын ариун ёслолын хоорондын сүнслэг холболтыг нээж мэдээрэй.",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=600&fit=crop",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    rating: 8.7,
    duration: "3:45"
  }
];
