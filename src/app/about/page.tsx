'use client';

import { useLanguage } from '@/contexts/language-context';
import { aboutImages } from '@/data/about-images';
import { Award, Users, Music, Calendar, MapPin, Phone, Mail } from 'lucide-react';

export default function AboutPage() {
  const { t, language } = useLanguage();

  const stats = [
    {
      icon: Users,
      number: '50+',
      label: language === 'en' ? 'Musicians' : 'Хөгжимчид',
      description: language === 'en' ? 'Professional musicians' : 'Мэргэжлийн хөгжимчид'
    },
    {
      icon: Calendar,
      number: '25+',
      label: language === 'en' ? 'Years' : 'Жил',
      description: language === 'en' ? 'Of musical excellence' : 'Хөгжмийн урлагийн түүх'
    },
    {
      icon: Music,
      number: '200+',
      label: language === 'en' ? 'Performances' : 'Тоглолт',
      description: language === 'en' ? 'Annual concerts' : 'Жил бүрийн концерт'
    },
    {
      icon: Award,
      number: '15+',
      label: language === 'en' ? 'Awards' : 'Шагнал',
      description: language === 'en' ? 'National recognition' : 'Үндэсний хүлээн зөвшөөрөл'
    }
  ];

  return (
    <div className="py-16 bg-theme">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" suppressHydrationWarning>
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-theme mb-6">
            {language === 'en' ? 'About Mongolian National Orchestra' : 'Монгол Улсын Үндэсний Оркестрын тухай'}
          </h1>
          <p className="text-xl text-theme/70 max-w-4xl mx-auto leading-relaxed">
            {language === 'en' 
              ? 'Preserving the rich musical heritage of Mongolia through traditional instruments and contemporary performances, while fostering cultural exchange and musical innovation.'
              : 'Уламжлалт зэмсгүүд болон орчин үеийн тоглолтуудаар Монголын баялаг хөгжмийн өвийг хадгалж, соёлын солилцоо болон хөгжмийн шинэчлэлийг дэмжин ажилладаг байгууллага.'
            }
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-card border-card rounded-lg p-6 shadow-lg">
              <div className="flex justify-center mb-4">
                <stat.icon className="w-12 h-12 text-burgundy" />
              </div>
              <div className="text-3xl font-bold text-theme mb-2">{stat.number}</div>
              <div className="text-lg font-semibold text-theme mb-1">{stat.label}</div>
              <div className="text-theme/70 text-sm">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-card border-card rounded-lg p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-theme mb-4">
              {language === 'en' ? 'Our Mission' : 'Бидний эрхэм зорилго'}
            </h2>
            <p className="text-theme/70 leading-relaxed">
              {language === 'en'
                ? 'To preserve, promote, and celebrate the rich musical traditions of Mongolia while fostering innovation and cultural exchange. We strive to inspire future generations through the power of traditional music and contemporary compositions.'
                : 'Монголын баялаг хөгжмийн уламжлалыг хадгалж, дэмжиж, тэмдэглэх, шинэчлэл болон соёлын солилцоог дэмжин ажиллах. Уламжлалт хөгжмийн хүч болон орчин үеийн бүтээлүүдийн хөгжмийн тайлбарыг удирддаг.'
              }
            </p>
          </div>
          <div className="bg-card border-card rounded-lg p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-theme mb-4">
              {language === 'en' ? 'Our Vision' : 'Бидний алсын хараа'}
            </h2>
            <p className="text-theme/70 leading-relaxed">
              {language === 'en'
                ? 'To be the leading cultural institution in Mongolia, recognized internationally for our commitment to musical excellence, cultural preservation, and innovative performances that bridge traditional and contemporary music.'
                : 'Монголд тэргүүлэх соёлын байгууллага болж, хөгжмийн урлагийн төгс байдал, соёлын хадгалт, уламжлалт болон орчин үеийн хөгжмийг холбосон шинэлэг тоглолтуудаар олон улсад хүлээн зөвшөөрөгдөх.'
              }
            </p>
          </div>
        </div>

        {/* History */}
        <div className="bg-card border-card rounded-lg p-8 shadow-lg mb-16">
          <h2 className="text-3xl font-bold text-theme mb-6 text-center">
            {language === 'en' ? 'Our History' : 'Бидний түүх'}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-burgundy mb-2">1998</div>
              <h3 className="text-xl font-semibold text-theme mb-2">
                {language === 'en' ? 'Foundation' : 'Үүсгэн байгуулагдсан'}
              </h3>
              <p className="text-theme/70">
                {language === 'en'
                  ? 'The Mongolian National Orchestra was established with the mission to preserve traditional music.'
                  : 'Монгол Улсын Үндэсний Оркестр уламжлалт хөгжмийг хадгалах зорилгоор үүсгэн байгуулагдсан.'
                }
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-burgundy mb-2">2010</div>
              <h3 className="text-xl font-semibold text-theme mb-2">
                {language === 'en' ? 'International Recognition' : 'Олон улсын хүлээн зөвшөөрөл'}
              </h3>
              <p className="text-theme/70">
                {language === 'en'
                  ? 'First international tour and cultural exchange programs established.'
                  : 'Анхны олон улсын аялан тоглолт болон соёлын солилцооны хөтөлбөрүүд эхэлсэн.'
                }
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-burgundy mb-2">2024</div>
              <h3 className="text-xl font-semibold text-theme mb-2">
                {language === 'en' ? 'Modern Era' : 'Орчин үе'}
              </h3>
              <p className="text-theme/70">
                {language === 'en'
                  ? 'Leading cultural institution with innovative performances and digital presence.'
                  : 'Шинэлэг тоглолтууд болон дижитал орчинд тэргүүлэх соёлын байгууллага.'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-theme mb-8 text-center">
            {language === 'en' ? 'Our Leadership Team' : 'Бидний удирдлагын баг'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card border-card rounded-lg p-6 shadow-lg text-center">
              <div className="w-24 h-24 bg-burgundy rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">БД</span>
              </div>
              <h3 className="text-xl font-semibold text-theme mb-2">
                {language === 'en' ? 'Batdorj Davaa' : 'Батдорж Даваа'}
              </h3>
              <p className="text-burgundy font-semibold mb-2">
                {language === 'en' ? 'Artistic Director' : 'Урлагийн захирал'}
              </p>
              <p className="text-theme/70 text-sm">
                {language === 'en'
                  ? 'Leading the artistic vision and musical direction of the orchestra.'
                  : 'Оркестрын урлагийн хараа болон хөгжмийн чиглэлийг удирддаг.'
                }
              </p>
            </div>
            <div className="bg-card border-card rounded-lg p-6 shadow-lg text-center">
              <div className="w-24 h-24 bg-burgundy rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">СБ</span>
              </div>
              <h3 className="text-xl font-semibold text-theme mb-2">
                {language === 'en' ? 'Suvd Bat' : 'Сүвд Бат'}
              </h3>
              <p className="text-burgundy font-semibold mb-2">
                {language === 'en' ? 'Executive Director' : 'Гүйцэтгэх захирал'}
              </p>
              <p className="text-theme/70 text-sm">
                {language === 'en'
                  ? 'Overseeing operations and strategic development of the organization.'
                  : 'Байгууллагын үйл ажиллагаа болон стратегийн хөгжлийг удирддаг.'
                }
              </p>
            </div>
            <div className="bg-card border-card rounded-lg p-6 shadow-lg text-center">
              <div className="w-24 h-24 bg-burgundy rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl font-bold">МБ</span>
              </div>
              <h3 className="text-xl font-semibold text-theme mb-2">
                {language === 'en' ? 'Munkhbayar Bold' : 'Мөнхбаяр Болд'}
              </h3>
              <p className="text-burgundy font-semibold mb-2">
                {language === 'en' ? 'Principal Conductor' : 'Ерөнхий дирижер'}
              </p>
              <p className="text-theme/70 text-sm">
                {language === 'en'
                  ? 'Leading performances and musical interpretation of traditional pieces.'
                  : 'Тоглолтууд болон уламжлалт бүтээлүүдийн хөгжмийн тайлбарыг удирддаг.'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-card border-card rounded-lg p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-theme mb-6 text-center">
            {language === 'en' ? 'Contact Information' : 'Холбоо барих мэдээлэл'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center">
              <MapPin className="w-6 h-6 text-burgundy mr-3" />
              <div>
                <h3 className="font-semibold text-theme">
                  {language === 'en' ? 'Address' : 'Хаяг'}
                </h3>
                <p className="text-theme/70">
                  {language === 'en' ? 'Ulaanbaatar, Mongolia' : 'Улаанбаатар, Монгол'}
                </p>
              </div>
            </div>
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-burgundy mr-3" />
              <div>
                <h3 className="font-semibold text-theme">
                  {language === 'en' ? 'Phone' : 'Утас'}
                </h3>
                <p className="text-theme/70">+976 11 123 456</p>
              </div>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-burgundy mr-3" />
              <div>
                <h3 className="font-semibold text-theme">
                  {language === 'en' ? 'Email' : 'И-мэйл'}
                </h3>
                <p className="text-theme/70">info@mongolianorchestra.mn</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
