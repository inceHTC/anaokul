# CLAUDE.md — İlke Anaokulu Web Sitesi (Portfolyo Demo)

Bu proje, portfolyo için sıfırdan tasarlanmış, modern ve profesyonel bir anaokulu web sitesidir. Gerçek bir kurumun sitesi değildir; hiçbir gerçek kurumun adı, içeriği, telefonu, adresi veya fotoğrafı kullanılmaz. Yeni bir görev başlamadan önce bu dosyayı oku.

---

## 1. Proje özeti

- **Marka:** İlke Anaokulu (örnek / kurgusal marka)
- **Amaç:** Modern web geliştirme becerilerini göstermek: performans, erişilebilirlik, çok dilli yapı, form akışı, testler ve temiz mimari.
- **Diller:** Türkçe (varsayılan) ve İngilizce.
- **Hedef kitle:** Okul öncesi çocuğu olan veliler; mobil kullanım yüksek.
- **Hedef çıktı:** Canlıya alınmış, tasarım ve kod kalitesi incelenebilir bir proje + README ve ekran görüntüleri.

**Kural:** Tüm iletişim bilgileri örnek veridir.
- E-posta: `merhaba@ornek.com` (örnek alan adı)
- Telefon: `0 (5XX) XXX XX XX` (yer tutucu, gerçek numara yazılmaz)
- Adres: `Örnek Mahallesi, Örnek Sokak No: 1, İstanbul` (yer tutucu)
- Alan adı: `ilke-anaokulu.vercel.app` veya benzeri

**Görseller:** Fotoğraflar (gerçek çocuk içerenler dahil) kullanılabilir; site demo olduğu için Canva'da hazırlanan görseller ayrıca lisans notu gerektirmez. Açık lisanslı kaynaklardan (Wikimedia Commons vb.) alınan fotoğrafların kaynağı `content/gallery.ts` içinde tutulur.

---

## 2. Teknoloji yığını

| Katman | Seçim |
|---|---|
| Framework | Next.js (App Router, güncel stabil sürüm), React Server Components |
| Dil | TypeScript (`strict: true`) |
| Stil | Tailwind CSS v4 + CSS değişkenleri ile tasarım token'ları |
| Bileşenler | shadcn/ui (Radix tabanlı) |
| Animasyon | Motion (eski adıyla Framer Motion), yalnızca gerekli yerlerde |
| i18n | next-intl (`tr`, `en`) |
| Form | react-hook-form + zod |
| İçerik | MDX (blog ve program sayfaları), TypeScript veri dosyaları (kampüs bilgisi, SSS) |
| Form gönderimi | Route Handler + Resend (demo modunda e-posta yerine konsol log'u) |
| Spam koruması | Honeypot + IP başına rate limit (Turnstile opsiyonel) |
| Admin (opsiyonel, faz 2) | Supabase Auth + Postgres (RLS açık) |
| Testler | Vitest (birim), Playwright (e2e), axe-core (erişilebilirlik) |
| Kalite | ESLint veya Biome, Prettier, `tsc --noEmit`, Husky + lint-staged |
| CI | GitHub Actions: lint, typecheck, test, build, e2e |
| Hosting | Vercel (preview deploy her PR için) |
| Paket yöneticisi | pnpm |

---

## 3. Klasör yapısı

```
ilke-anaokulu-web/
├─ CLAUDE.md
├─ README.md                  # portfolyo için: ekran görüntüleri, canlı link, kararlar
├─ messages/
│  ├─ tr.json
│  └─ en.json
├─ content/
│  ├─ programs/               # oyun-grubu.mdx, anaokulu.mdx, yaz-kampi.mdx
│  ├─ blog/                   # örnek yazılar: tr/ ve en/ alt klasörleri
│  ├─ campus.ts               # tek kampüs bilgisi (örnek)
│  └─ faqs.ts
├─ public/
│  ├─ illustrations/          # SVG illüstrasyonlar
│  └─ og/
├─ src/
│  ├─ app/
│  │  ├─ [locale]/
│  │  │  ├─ layout.tsx
│  │  │  ├─ page.tsx                     # ana sayfa
│  │  │  ├─ programlar/page.tsx          # liste
│  │  │  ├─ programlar/[slug]/page.tsx   # detay
│  │  │  ├─ egitim-modeli/page.tsx
│  │  │  ├─ kadro/page.tsx
│  │  │  ├─ galeri/page.tsx
│  │  │  ├─ blog/page.tsx
│  │  │  ├─ blog/[slug]/page.tsx
│  │  │  ├─ kayit/page.tsx               # ön kayıt formu
│  │  │  ├─ iletisim/page.tsx
│  │  │  └─ not-found.tsx
│  │  ├─ api/enrollment/route.ts
│  │  ├─ api/contact/route.ts
│  │  ├─ opengraph-image.tsx             # dinamik OG görseli
│  │  ├─ sitemap.ts
│  │  └─ robots.ts
│  ├─ components/
│  │  ├─ ui/                  # shadcn
│  │  ├─ layout/              # Header, MobileNav, Footer, LocaleSwitcher
│  │  ├─ sections/            # Hero, ValueCards, ProgramGrid, Methodology, Testimonials, CtaBand
│  │  ├─ forms/               # EnrollmentForm, ContactForm
│  │  ├─ gallery/             # GalleryGrid, Lightbox
│  │  └─ seo/JsonLd.tsx
│  ├─ lib/                    # content, seo, i18n, rate-limit, mail, env
│  ├─ schemas/                # zod şemaları
│  └─ styles/globals.css
├─ tests/
│  ├─ unit/
│  └─ e2e/
└─ .github/workflows/ci.yml
```

**Kurallar:** Sayfa dosyaları ince olur; iş mantığı `lib/` içinde. Varsayılan bileşen sunucu bileşeni; `"use client"` yalnızca etkileşim gerektiğinde (menü, lightbox, form, animasyon).

---

## 4. Sayfalar

| Sayfa | İçerik |
|---|---|
| Ana sayfa | Hero (animasyonlu illüstrasyon + "Ön Kayıt" CTA), 3 değer kartı, program özeti, eğitim modeli kısa anlatımı, veli yorumları, blog'dan 3 yazı, CTA bandı |
| Programlar | Yaş gruplarına göre kart listesi (24–36 ay, 36–72 ay, yaz kampı) |
| Program detayı | Yaş aralığı, günlük akış, kazanımlar, SSS, kayıt CTA'sı |
| Eğitim modeli | Proje tabanlı öğrenme anlatımı, adım adım süreç görseli, dil programı |
| Kadro | Kartlar (illüstrasyon avatar, örnek isim ve unvan) |
| Galeri | Kategori filtreli grid, klavye destekli lightbox |
| Blog | Liste, etiket filtresi, sayfalama; detayda okuma süresi ve ilgili yazılar |
| Ön kayıt | Çok adımlı form (veli bilgileri → çocuk yaş grubu → tercih → onay) ve başarı durumu |
| İletişim | Form, adres, saatler, harita embed (örnek konum), WhatsApp bağlantısı (yer tutucu) |

Menü: Programlar · Eğitim Modeli · Kadro · Galeri · Blog · İletişim · [Ön Kayıt] + dil seçici + tema değiştirici (açık/koyu).

---

## 5. Tasarım sistemi

**Ton:** Sıcak, temiz, güven veren. Çocuk temalı ama kitsch değil. Geniş boşluklar, yuvarlak köşeler, yumuşak renkler.

**Token'lar (başlangıç önerisi):**

```css
:root {
  --brand-50:  #f4f9f5;
  --brand-500: #3f8f6b;   /* ana renk */
  --brand-700: #2a6149;   /* buton, metin vurgusu */
  --sun-400:   #f6b93b;   /* sıcak vurgu, az kullanılır */
  --sky-100:   #e6f2fb;
  --ink-900:   #1c2622;
  --ink-600:   #56635d;
  --surface:   #ffffff;
  --surface-alt:#faf7f0;
}
.dark { /* karşılık gelen koyu tema değerleri */ }
```

- Kontrast: metin en az **4.5:1** (WCAG AA).
- Tipografi: başlıklar için yuvarlak hatlı bir Google Font (örn. Nunito veya Fredoka), gövde için Inter. `next/font` ile self-host. Türkçe karakter (ğ, ş, ı, İ) kontrol edilir.
- Boşluk: 4px tabanlı skala. İçerik genişliği `max-w-6xl`, okunabilir metin `max-w-prose`.
- Hareket: scroll reveal ve hover efektleri; `prefers-reduced-motion` ile kapatılabilir.
- Dokunma hedefleri en az 44×44 px.

---

## 6. Öne çıkan özellikler (portfolyo değeri)

Bunlar projeyi diğerlerinden ayıran kısımlardır; her biri çalışır ve test edilir olmalı:

1. **Çok dilli yapı:** `next-intl` ile URL tabanlı `/tr` ve `/en`, `hreflang` etiketleri, dil değiştirirken aynı sayfada kalma.
2. **Açık / koyu tema:** Sistem tercihine uyum + manuel geçiş, tercih `localStorage`'da; flash olmadan (FOUC) yüklenir.
3. **Ön kayıt formu:** Çok adımlı, zod ile doğrulama, adım adım ilerleme göstergesi, hata mesajları erişilebilir biçimde bağlı, başarı sonrası özet.
4. **Blog:** MDX ile yazılar, otomatik okuma süresi, etiket filtresi, ilgili yazılar, her yazı için dinamik OG görseli.
5. **Galeri:** Klavye ile gezinilebilen lightbox, `next/image` ile lazy loading ve blur placeholder.
6. **SEO:** Sayfa başına metadata, JSON-LD (`Preschool`, `Article`, `BreadcrumbList`, `FAQPage`), sitemap ve robots.
7. **Performans:** Lighthouse mobil hedefi Performans ≥ 95, Erişilebilirlik ≥ 95, SEO ≥ 95. Görseller AVIF/WebP, kritik CSS minimum.
8. **Erişilebilirlik:** Skip link, semantik landmark'lar, klavye ile tüm akışlar, axe-core ile e2e kontrolü.
9. **Admin paneli (faz 2):** Supabase Auth ile giriş, blog yazılarını ve ön kayıt taleplerini listeleme, durum güncelleme. Bu bölüm portfolyoda ayrı bir gösterim olur.
10. **CI/CD:** GitHub Actions ile PR başına lint, typecheck, unit test, build ve e2e; Vercel preview linki README'de.

---

## 7. İçerik modeli

```ts
Program {
  slug: string
  title: string
  ageRange: { minMonths: number; maxMonths: number }
  summary: string
  body: MDX
  seasonal?: boolean
  coverIllustration: string
}

Post {
  slug, title, excerpt, publishedAt, updatedAt?, tags: string[],
  readingTime (build zamanı hesaplanır), body: MDX, draft: boolean
}

Testimonial { authorInitial: string, text: string, date: string }   // örnek veri

StaffMember { name, role, bio, avatarIllustration }                 // örnek veri

EnrollmentInquiry {                                                  // form çıktısı
  parentName, email, phone, childAgeGroup, preferredStart, message?, consent: true, createdAt
}
```

Çeviri: içerik dosyaları `tr/` ve `en/` altında tutulur. İngilizce eksikse Türkçeye düşülür.

---

## 8. Form ve API

`POST /api/enrollment`:
1. Gövde zod ile doğrulanır; geçersizse 400 ve alan bazlı hata döner.
2. Honeypot alanı doluysa sessizce 200 dön, kaydetme.
3. IP başına rate limit (dakikada 5).
4. Demo modunda `RESEND_API_KEY` yoksa kayıt konsola yazılır; varsa Resend ile bildirim gönderilir.
5. Faz 2'de Supabase `enrollment_inquiries` tablosuna yazılır (RLS: yalnızca admin okuyabilir).

**Güvenlik:** Form verisi loglara tam olarak yazılmaz (telefon ve e-posta maskelenir). Ortam değişkenleri `env.ts` içinde zod ile doğrulanır; eksikse build başarısız olur.

`.env.example`:
```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=
CONTACT_TO_EMAIL=merhaba@ornek.com
NEXT_PUBLIC_SUPABASE_URL=        # faz 2
NEXT_PUBLIC_SUPABASE_ANON_KEY=   # faz 2
SUPABASE_SERVICE_ROLE_KEY=       # faz 2, yalnızca sunucu
```

---

## 9. Test ve kalite

Her değişiklikten sonra:
```
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

UI değişikliklerinde ek olarak `pnpm test:e2e`. E2E senaryoları:
- Ana sayfa yüklenir, dil değiştirilir, `/en` açılır.
- Ön kayıt formu: boş gönderim hataları, geçerli gönderim, başarı ekranı.
- Blog listesi → detay → geri dönüş.
- Her ana sayfada axe-core ihlali yok.
- Mobil menü klavye ile açılıp kapanır.

Lighthouse CI ile performans bütçesi PR'larda kontrol edilir.

---

## 10. Geliştirme kuralları (Claude için)

- Değişiklikten önce ilgili dosyayı oku; tahmin etme.
- Kapsam dışı "iyileştirme" yapma. İstenen işi bitir, öneriyi kısaca not et.
- Yeni bağımlılık eklemeden önce nedenini kısaca açıkla.
- Gerçek bir kurumun adı, telefonu, adresi veya içeriği bu projeye eklenmez.
- Gizli anahtarlar koda, commit'e veya loga yazılmaz.
- TypeScript `strict`; `any` yerine `unknown` + daraltma.
- Metinler doğrudan JSX'e gömülmez; `messages/` veya `content/` üzerinden gelir.
- Türkçe metinler doğal ve sıcak olur; "siz" hitabı kullanılır. Çeviri kalıbı gibi durmamalı.
- Commit: Conventional Commits (`feat:`, `fix:`, `content:`, `style:`, `docs:`, `chore:`, `test:`).
- Branch: `feat/<ad>`, `fix/<ad>`, `content/<ad>`. Main'e doğrudan push yok.

---

## 11. Yol haritası

**Faz 1 — Statik demo (1–2 hafta)**
- Proje kurulumu, token'lar, layout, tema ve dil değiştirici
- Ana sayfa, programlar, eğitim modeli, kadro, galeri
- Blog (MDX), iletişim, ön kayıt formu (demo modunda)
- SEO, sitemap, OG görseli, JSON-LD
- Testler, CI, Lighthouse, README ve ekran görüntüleri

**Faz 2 — Admin ve veri (opsiyonel, 1 hafta)**
- Supabase ile ön kayıt ve blog yönetimi
- Korumalı admin paneli
- Form verisinin gerçek kayda yazılması

**Faz 3 — Cila (opsiyonel)**
- Sayfa geçiş animasyonları (View Transitions)
- Kampüs / program filtreleme
- Basit analitik olay takibi (çerez onayı ile)

---

## 12. Yayın öncesi kontrol listesi

- [ ] Tüm metinler ve iletişim bilgileri örnek veri, gerçek kurum bilgisi yok
- [ ] "İlke Anaokulu" adı için internette aynı isimde gerçek bir kurum olup olmadığı kontrol edildi (ad yaygın olduğu için; gerekirse farklı bir marka adı seçilir)
- [ ] Form uçtan uca çalışıyor (demo modunda konsol kaydı)
- [ ] Lighthouse mobil: Performans, Erişilebilirlik, SEO ≥ 95
- [ ] axe-core ihlali yok
- [ ] JSON-LD Rich Results Test'ten geçiyor
- [ ] README'de ekran görüntüleri, canlı link ve kullanılan teknolojiler var
- [ ] 404 sayfası ve OG görseli hazır
