import type { Dict } from './types';

export default {
  name: 'Mohamed Mereyani',
  meta: {
    title: 'Mohamed Mereyani | Bilgisayar Mühendisi',
    description:
      "Hastane bilgi sistemleri, veritabanları ve uygulamalı yapay zekâ üzerine çalışan bilgisayar mühendisi. Siirt Üniversitesi'nde yüksek lisans öğrencisi; tıbbi görüntü sınıflandırma ve yapay zekâ araçları üzerine projeler.",
  },
  title: 'Bilgisayar Mühendisi',
  tagline:
    "Sağlık yazılımları ve derin öğrenme modelleri geliştiriyorum: hastane bilgi sistemindeki Oracle tablolarından röntgen görüntülerini sınıflandıran CNN'lere kadar.",
  nav: {
    about: 'Hakkımda',
    experience: 'Deneyim',
    projects: 'Projeler',
    education: 'Eğitim',
    skills: 'Yetenekler',
    contact: 'İletişim',
  },
  about: [
    "Türkiye'de yaşayan bir bilgisayar mühendisiyim. Siirt Üniversitesi'nde tezli Bilgisayar Mühendisliği yüksek lisansının ilk yılındayım; lisansımı da aynı üniversitede Mühendislik Fakültesi birincisi olarak tamamladım.",
    "Yaklaşık iki yıl boyunca Sinerji Bilişim'de, 80'den fazla hastanede kullanılan Bizmed HBYS üzerinde çalıştım: Delphi ile özellikler, modüller ve arayüz bileşenleri geliştirdim; Laboratuvar, Faturalama ve Randevu gibi modüllerde üretim hatalarını giderdim; Oracle veritabanını yeni tablolar, alanlar ve PL/SQL fonksiyonlarıyla genişlettim, mevcut fonksiyon ve prosedürleri güncelledim.",
    'Kendi projelerimin çoğu makine öğrenmesini gerçek problemlere uyguluyor: tıbbi görüntüler ve el hareketleri için evrişimli sinir ağları, klinik veriler üzerinde klasik modeller ve son dönemde yapay zekâ araçları: çevrimdışı çalışan bir konuşmadan metne masaüstü uygulaması ve bir Claude Code becerisi.',
    'Yüksek lisansta IoT ağları için saldırı tespiti üzerinde çalışıyorum: TrustFed-TinyIDS, yalnızca normal trafikle eğitilen, yanlış alarmları kalibre edilmiş, federe eğitimli ve küçük cihazlar için TinyML sürümü olan bir dedektör. Dergi makalesi hazırlık aşamasında.',
  ],
  experience: [
    {
      period: '07/2024 - 04/2026',
      role: "Yazılım ve Veritabanı Uzmanı",
      org: 'Sinerji Bilişim (Bizmed)',
      where: "Hibrit",
      points: [
        "80'den fazla hastanede aktif kullanılan Bizmed HBYS (Hastane Bilgi Yönetim Sistemi) üzerinde Delphi ile yeni özellikler, modüller ve arayüz (UI) bileşenleri geliştirdim.",
        "Laboratuvar, Faturalama ve Randevu başta olmak üzere temel hastane modüllerinde müşteri taleplerini karşıladım ve üretim ortamındaki hataları (bug) giderdim.",
        "Geliştirilen yeni özelliklerin ve hastane iş akışlarının ihtiyaçlarına göre Oracle veritabanı şemasını yeni tablolar ve alanlar ekleyerek genişlettim.",
        "Yeni Oracle PL/SQL fonksiyonları yazdım; arka uç iş mantığını ve müşteri gereksinimlerini desteklemek üzere mevcut PL/SQL fonksiyon ve prosedürlerini (stored procedures) güncelledim.",
      ],
      tags: ['Delphi', 'Oracle', 'PL/SQL', 'SQL', 'HBYS'],
    },
  ],
  education: [
    {
      period: "02/2026 - Devam ediyor",
      degree: "Bilgisayar Mühendisliği Yüksek Lisans (Tezli)",
      org: "Siirt Üniversitesi, Fen Bilimleri Enstitüsü",
      notes: ["Not ortalaması 86,75 / 100"],
    },
    {
      period: "09/2021 - 06/2025",
      degree: "Bilgisayar Mühendisliği Lisans",
      org: "Siirt Üniversitesi",
      notes: ["Mühendislik Fakültesi birincisi", "Not ortalaması 3,56 / 4,00"],
    },
  ],
  skills: [
    { id: 'ai', group: "Yapay zekâ ve makine öğrenmesi", items: ["Derin Öğrenme (Deep Learning, CNN)", "Transfer Öğrenme (Transfer Learning, VGG16)", "Bilgisayarlı Görü (Computer Vision)", "Federe Öğrenme (Federated Learning)", "TinyML (TFLite INT8)", "Anomali Tespiti (Anomaly Detection, Autoencoder)", "Konformal Tahmin (Conformal Prediction)", "Konuşma Tanıma (Speech Recognition, Whisper)", "TensorFlow", "Keras", "scikit-learn", "OpenCV"] },
    { id: 'data', group: "Veri ve bilimsel Python", items: ["NumPy", "Pandas", "SciPy", "Matplotlib"] },
    { id: 'databases', group: "Veritabanı", items: ["Oracle", "PL/SQL (fonksiyonlar, saklı yordamlar / stored procedures)", "SQL", "Veritabanı Şema Tasarımı (Database Design)", "PostgreSQL"] },
    { id: 'programming', group: "Programlama", items: ["Python", "Delphi", "SQL", "C#", "JavaScript"] },
    { id: 'tools', group: "Sistemler ve araçlar", items: ["Hastane Bilgi Yönetim Sistemi (HBYS)", "Git", "GitHub", "Arduino", "Claude Code"] },
  ],
  languages: [
    { name: "Arapça", level: "Ana dil" },
    { name: "Türkçe", level: "İleri" },
    { name: "İngilizce", level: "Orta düzey (B1) – Teknik dokümantasyon ve akademik yazım" },
  ],
  research: [
    {
      title: 'TrustFed-TinyIDS: Conformal Three-Way Decisions, Federated Training and Host-Level Evidence Accumulation for Unseen and Sparse Attacks in IoT Networks',
      authors: 'Mohamed Mereyani',
      status: "Dergi makalesi hazırlık aşamasında; kod GitHub'da açık",
      year: '2026',
      url: 'https://github.com/Mereyani/TrustFed-TinyIDS',
      project: 'trustfed-tinyids',
    },
  ],
  domains: { medical: 'Tıbbi görüntüleme', clinical: 'Klinik veri', agents: 'Yapay zekâ araçları', hardware: 'Donanım ve görü', security: 'IoT güvenliği' },
  cv: {
    label: 'Özgeçmiş',
    summary: {
      hybrid:
        "80'den fazla hastanede kullanılan kurumsal hastane bilgi yönetim sistemi Bizmed HBYS üzerinde Delphi ve Oracle PL/SQL ile yaklaşık iki yıllık üretim deneyimine sahip bilgisayar mühendisi; bilgisayarlı görü (Computer Vision) ve IoT güvenliğinde uygulamalı makine öğrenmesi araştırmacısı. Siirt Üniversitesi Mühendislik Fakültesi birincisi; tezli Bilgisayar Mühendisliği yüksek lisansı devam ediyor. %98,2 test doğruluğuna ulaşan bir röntgen kırık sınıflandırıcısı ve IoT ağları için federe öğrenmeli (Federated Learning), TinyML'e uygun bir saldırı tespit çerçevesi geliştirdi (dergi makalesi hazırlık aşamasında).",
      'ai-ml':
        "Uygulamalı makine öğrenmesi üzerine çalışan bilgisayar mühendisi ve yüksek lisans araştırmacısı: tıbbi görüntülemede derin öğrenme (Deep Learning; VGG16 transfer öğrenme ile röntgen kırık sınıflandırmasında %98,2 test doğruluğu), IoT saldırı tespiti için federe öğrenme (Federated Learning), konformal tahmin (Conformal Prediction) ve TinyML (dergi makalesi hazırlık aşamasında), Whisper ile cihaz üzerinde konuşma tanıma. Mühendislik Fakültesi birincisi; 80'den fazla hastanede kullanılan kurumsal bir hastane bilgi sisteminde yaklaşık iki yıllık üretim deneyimi.",
      'software-db':
        "80'den fazla hastanede kullanılan kurumsal hastane bilgi yönetim sistemi Bizmed HBYS üzerinde yaklaşık iki yıllık üretim deneyimine sahip yazılım ve veritabanı mühendisi: Delphi ile özellik, modül ve arayüz bileşenleri; Oracle şema genişletmeleri; PL/SQL fonksiyonları ve saklı yordamlar (stored procedures). Siirt Üniversitesi Mühendislik Fakültesi birincisi; tezli Bilgisayar Mühendisliği yüksek lisansına devam ediyor ve Python ile masaüstü uygulamaları ve geliştirici araçları geliştiriyor.",
    },
    download: 'PDF indir',
    profile: 'Profil',
    location: "Türkiye",
    experience: 'İş Deneyimi',
    research: 'Araştırma ve Yayınlar',
    references: 'Referanslar',
  },
  ui: {
    skip: 'İçeriğe geç',
    sections: 'Bölümler',
    language: 'Dil',
    languages: 'Diller',
    contactBody: 'Bana ulaşmanın en iyi yolu e-posta.',
    email: 'E-posta',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    code: 'Kaynak kodu',
    notebook: 'Kaggle not defteri',
    areas: 'Proje alanları',
    live: 'Canlı demo',
    video: 'Video',
    back: 'Ana sayfaya dön',
    role: 'Rolüm',
    highlights: 'Öne çıkan sonuçlar',
    technologies: 'Teknolojiler',
    year: 'Yıl',
    notFoundTitle: 'Sayfa bulunamadı',
    notFoundBody: 'Bu sayfa mevcut değil. Taşınmış olabilir.',
    downloadCv: "Özgeçmişi indir (PDF)",
    cvBody: "Tek sayfa, ATS uyumlu. Bir dil seçin.",
    viewCv: "Çevrimiçi görüntüle",
    area: "Alan",
    allAreas: "Tümü",
    research: "Araştırma",
  },
} satisfies Dict;
