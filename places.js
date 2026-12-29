const places = [
  {
    id: 'efes', name: 'Efes Antik Kenti', city: 'İzmir', locality: 'Selçuk', region: 'Ege', provinceCodes: [35],
    era: 'Roma Dönemi', date: 'MS 2. yüzyıl', order: 150, unesco: '1018', year: 2015,
    coordinates: [37.939, 27.341], keywords: 'celsus kütüphanesi artemis ephesus',
    description: 'Celsus Kütüphanesi ve mermer caddeleriyle Roma döneminin liman kenti.',
    alt: 'Efes’teki Celsus Kütüphanesi’nin iki katlı sütunlu cephesi',
    text: [
      'Efes’in kalıntıları bugün kıyıdan uzakta. Antik liman, Küçük Menderes’in taşıdığı alüvyonlarla doldukça kıyı çizgisi değişti. Helenistik ve Roma kentinin yamaçlarında tiyatro, hamamlar, evler ve meydanlar hâlâ görülebiliyor.',
      'Celsus Kütüphanesi, Roma döneminden kalma bir anıt mezarı da barındırıyordu. Ayasuluk Tepesi’ndeki Aziz Yuhanna Bazilikası ve İsa Bey Camii ise aynı yerleşim çevresinin sonraki yüzyıllarına ait.'
    ],
    look: 'Celsus Kütüphanesi’nin önünde iki katın sütun dizilerine, ardından Kuretler Caddesi’nin yokuşuna bak.',
    photo: ['Ephesus Celsus Library Façade.jpg', 'Benh LIEU SONG', 'by-sa/3.0'],
  },
  {
    id: 'gobekli-tepe', name: 'Göbekli Tepe', city: 'Şanlıurfa', locality: 'Örencik', region: 'Güneydoğu Anadolu', provinceCodes: [63],
    era: 'Çanak Çömleksiz Neolitik', date: 'MÖ 10.–9. binyıl', order: -9500, unesco: '1572', year: 2018,
    coordinates: [37.223, 38.922], keywords: 'göbeklitepe urfa dikilitaş',
    description: 'Hayvan kabartmaları taşıyan T biçimli dikilitaşların çevrelediği Neolitik yapılar.',
    alt: 'Göbekli Tepe kazı alanındaki dairesel taş yapılar ve dikilitaşlar',
    text: [
      'Örencik yakınındaki tepede bulunan anıtsal taş yapılar, Yukarı Mezopotamya’da avcı-toplayıcı yaşamdan tarıma geçişin yaşandığı döneme ait. Dairesel yapıların ortasında iki büyük dikilitaş, çevresinde daha küçük taşlar yer alıyor.',
      'Bazı dikilitaşlarda tilki, yılan ve kuş kabartmaları var. Kollar ve eller oyulmuş örnekler, T biçiminin stilize bir insan gövdesini temsil edebileceğini düşündürüyor.'
    ],
    look: 'Merkezdeki taşlarla çevre duvarına yerleştirilen daha küçük taşların düzenini karşılaştır.',
    photo: ['Göbekli2012-16.jpg', 'Klaus-Peter Simon', 'by-sa/3.0'],
  },
  {
    id: 'ani', name: 'Ani Arkeolojik Alanı', city: 'Kars', locality: 'Ocaklı', region: 'Doğu Anadolu', provinceCodes: [36],
    era: 'Orta Çağ', date: '10.–11. yüzyıl', order: 975, unesco: '1518', year: 2016,
    coordinates: [40.507, 43.573], keywords: 'ani harabeleri arpaçay katedral',
    description: 'Arpaçay vadisine bakan, surları ve kiliseleriyle bir Orta Çağ kenti.',
    alt: 'Ani Katedrali’nin taş duvarları ve çevresindeki açık arazi',
    text: [
      'Arpaçay’a bakan bir platoya kurulan Ani, bir zamanlar Ermeni Bagratuni Krallığı’nın başkentiydi. 10. ve 11. yüzyıllarda ticaret yolları üzerinde büyüyen kent, sonraki dönemlerde farklı yönetimlerin eline geçti.',
      'Katedral, surlar ve Ebu’l Menuçehr Camii, bugün geniş bir araziye yayılan kentin farklı dönemlerine ait. Yapıların arasındaki mesafe, eski yerleşimin ölçeğini anlamaya yardım ediyor.'
    ],
    look: 'Katedralin yüksek kemerlerini ve duvarlardaki farklı renklerde taş sıralarını incele.',
    photo: ['The Cathedral of Ani.jpg', 'Antonio', 'by/2.0'],
  },
  {
    id: 'safranbolu', name: 'Safranbolu', city: 'Karabük', locality: 'Safranbolu', region: 'Karadeniz', provinceCodes: [78],
    era: 'Osmanlı kent dokusu', date: '17.–19. yüzyıl', order: 1650, unesco: '614', year: 1994,
    coordinates: [41.245, 32.694], keywords: 'evler çarşı osmanlı kervan',
    description: 'Kervan ticaretiyle gelişen çarşı ve yamaçlara yayılan ahşap evler.',
    alt: 'Safranbolu eski kentinde kiremit çatılı konaklar',
    text: [
      'Safranbolu, 13. yüzyıldan itibaren kervanların uğradığı bir ticaret merkeziydi. Bugünkü tarihî doku, Osmanlı döneminde gelişen çarşıyı, hanları, hamamları ve konakları bir arada koruyor.',
      'Vadideki Çukur’da dükkânlar ve çarşı, daha yukarıdaki Bağlar’da ise bahçeli yazlık evler bulunuyor. Yerleşimin iki kesimi, ticaretle ev hayatının yamaç boyunca nasıl dağıldığını gösteriyor.'
    ],
    look: 'Çarşıdaki konakların üst katlarına bak. Ahşap çıkmalar, evin sokak üzerindeki cephesini genişletiyor.',
    photo: ['Safranbolu Old Town - 2014.10 - panoramio.jpg', 'rheins', 'by/3.0'],
  },
  {
    id: 'goreme', name: 'Göreme ve Kapadokya', city: 'Nevşehir', locality: 'Göreme', region: 'İç Anadolu', provinceCodes: [50],
    era: 'Bizans kaya mimarisi', date: 'MS 4. yüzyıldan itibaren', order: 350, unesco: '357', year: 1985,
    coordinates: [38.639, 34.845], keywords: 'kapadokya peri bacaları kaya kiliseleri karanlık kilise',
    description: 'Peri bacalarının arasında tüfe oyulmuş kiliseler, evler ve manastırlar.',
    alt: 'Göreme’deki volkanik kayalıklar ve peri bacaları',
    text: [
      'Kapadokya’nın yumuşak volkanik tüfü, aşınarak vadileri ve peri bacalarını oluşturdu. İnsanlar aynı kayayı oyarak evler, depolar, kiliseler ve yer altı sığınakları açtı.',
      'Bölgedeki manastır yaşamının ilk izleri 4. yüzyıla uzanıyor. Göreme Açık Hava Müzesi’ndeki kaya kiliselerinin bazılarında, Bizans döneminden kalma duvar resimleri korunmuş.'
    ],
    look: 'Kaya kiliselerinde sütun ve tonoz gibi görünen biçimlerin ana kayadan nasıl oyulduğuna dikkat et.',
    photo: ['Goreme fairy chimneys.jpg', 'Zeynep Ayta', 'by-sa/4.0'],
  },
  {
    id: 'selimiye', name: 'Selimiye Camii', city: 'Edirne', locality: 'Merkez', region: 'Marmara', provinceCodes: [22],
    era: 'Klasik Osmanlı', date: '16. yüzyıl', order: 1575, unesco: '1366', year: 2011,
    coordinates: [41.678, 26.559], keywords: 'mimar sinan cami külliye',
    description: 'Mimar Sinan’ın büyük merkezî kubbesiyle Edirne’nin siluetine yerleşen külliye.',
    alt: 'Edirne’deki Selimiye Camii’nin büyük kubbesi ve minareleri',
    text: [
      'II. Selim için yapılan Selimiye Külliyesi, Edirne’nin yüksek bir noktasında duruyor. Mimar Sinan, caminin içini sekiz destek üzerine oturan merkezî kubbe etrafında düzenledi.',
      'Caminin yanında medreseler ve bir çarşı bulunuyor. Yapının içindeki çini bezemeler, 16. yüzyıl İznik üretiminin örnekleri arasında.'
    ],
    look: 'İç mekâna girdiğinde sekiz desteğin kubbenin çevresindeki yerleşimini takip et.',
    photo: ['Selimiye Mosque Edirne.jpg', 'Liselottediehl', 'by-sa/4.0'],
  },
  {
    id: 'xanthos-letoon', name: 'Xanthos ve Letoon', city: 'Antalya / Muğla', locality: 'Kınık ve Kumluova', region: 'Akdeniz', provinceCodes: [7, 48],
    era: 'Likya uygarlığı', date: 'MÖ 8. yüzyıldan itibaren', order: -750, unesco: '484', year: 1988,
    coordinates: [36.356, 29.319], secondCoordinates: [36.33159, 29.28919], keywords: 'ksantos letoon likya fethiye kaş harpy harpiler',
    description: 'Likya’nın kent merkezi ile tapınakları ve yazıtlarıyla tanınan kutsal alanı.',
    alt: 'Xanthos’ta taş tiyatro basamakları ve yüksek mezar anıtları',
    text: [
      'Xanthos bugünkü Kınık yakınında, Letoon ise Eşen Çayı’nın öte yanında, Kumluova’da. Biri Likya’nın başlıca kentlerinden, diğeri Leto, Apollon ve Artemis’e adanmış bir kutsal alandı.',
      'Letoon’da bulunan Likçe, Yunanca ve Aramice yazıt, Likçe metinlerin anlaşılmasına katkı sağladı. Xanthos’ta ise mezar anıtları, kentin kamusal yapılarıyla yan yana duruyor.'
    ],
    look: 'Xanthos’ta tiyatronun yanındaki yüksek mezar anıtlarını, Letoon’da üç tapınağın yan yana dizilişini incele.',
    photo: ['Theatre and tomb.jpg', 'Pot Noodle', 'by/2.0'],
  },
  {
    id: 'nemrut', name: 'Nemrut Dağı', city: 'Adıyaman', locality: 'Kahta', region: 'Güneydoğu Anadolu', provinceCodes: [2],
    era: 'Helenistik Dönem', date: 'MÖ 1. yüzyıl', order: -55, unesco: '448', year: 1987,
    coordinates: [37.981, 38.742], keywords: 'kommagene antiochos antiohos tümülüs heykel',
    description: 'Kommagene Kralı I. Antiochos’un zirvedeki taş tümülüsü ve heykelleri.',
    alt: 'Nemrut Dağı’nın doğu terasında yerinden düşmüş taş heykel başları ve tahtlar',
    text: [
      'Kommagene Kralı I. Antiochos, dağın zirvesine kendisi için bir mezar anıtı yaptırdı. Yığma taş tümülüsün doğu ve batı teraslarındaki büyük heykeller, kralla birlikte Yunan ve Pers adlarıyla anılan tanrıları betimliyor.',
      'Heykellerin başları zamanla gövdelerinden ayrılarak alt sıraya düştü. Teraslardaki kabartmalar ve yazıtlar, kralın hem Pers hem Makedon soyuyla kurduğu bağları kayda geçiriyor.'
    ],
    look: 'Doğu terasında taş başlarla arkalarındaki oturan gövdeleri aynı görüş açısında karşılaştır.',
    photo: ['The Eastern Terrace with thrones and heads, Nemrut Dagi, Turkey (40784386501).jpg', 'Carole Raddato', 'by-sa/2.0'],
  },
];
