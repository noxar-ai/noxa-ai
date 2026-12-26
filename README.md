# NOXA AI 🤖

بوت تيليجرام مساعد شخصي، مكتوب بالمصري وبيشتغل على Cloudflare Workers + D1، وبموديلات مجانية بس.
الهدف: مساعد ذكي خفيف، بذاكرة، وبأدوات حقيقية (بحث، تذكيرات، صور، ملفات، إيميل) من غير أي تكلفة شهرية.

> ده مشروع مستقل تمامًا. مفيش أي علاقة له بأي بوت أو شركة تانية.

---

## المميزات

- **شخصية مصرية كاريزما**: ردود قصيرة، عامية، دفء وطُرفة، وبتقلب جدية على طول لو المستخدم زعلان أو محتاج مساعدة جدية.
- **ذاكرة لكل شات**: آخر رسائل + ملخص تلقائي + حقائق طويلة المدى عن المستخدم، وكلها في D1.
- **أدوات حقيقية (function calling بأسلوب JSON)**:
  - بحث ويب (أخبار + عملات + ويكيبيديا)
  - تذكيرات (دقايق أو تاريخ ووقت بتوقيت القاهرة) مع كرون بيبعت التذكير في وقته
  - توليد صور (Workers AI / flux)
  - قراءة صور (vision) وملفات PDF (استخراج نص) وملفات نصية
  - فويس → نص (Whisper)
  - إيميل جيميل: بحث/قراءة/مسودة رد (اختياري، محتاج OAuth)
  - تصعيد للمهام الكبيرة: البوت بيسجل الطلب ويرجع للمستخدم بالنتيجة، ومعاه لعبة سريعة تسلّيه
- **صوت مصري**: البوت بيرد بـ voice/audio مصري (موديل Chatterbox مدرّب على اللهجة المصرية) لما المستخدم يبعت فويس، وفيه حد يومي للاستخدام.
- **مرايا الأسلوب**: بيرد بنفس لغة ولهجة وطول وإيموجي اللي بيكلمه (عامية/فصحى/إنجليزي/خليجي)، ونفس درجة الرسمية.
- **أخبار حقيقية**: أي طلب أخبار صريح بيرجع أخبار من RSS (BBC عربي/Bing) بالتاريخ واللينك، ومفيش اختراع أخبار. التحيات زي «ايه الاخبار» بتاخد رد اجتماعي مش نشرة.
- **جروبات**: بيرد لما حد ينادي اسمه (نوكسا / NOXA) أو يعمله منشن أو يرد على رسالته — وبيرد reply على نفس الرسالة وباختصار.
- **رياكشنات**: بيتفاعل بإيموجي مناسب على الرسايل اللي تستاهل (بنسبة معقولة، ومش على رسالة زعلانة، ومش مكرر).
- **ستيكرات**: لستة مقفولة من `file_id`s (مفيش أي ستيكر برة الليستة)، والبوت بيبعتها بمزاجه.
- **ميقفش**: إعادة محاولة على أي خطأ، وطابور رسايل مش متردود عليها، وكرون احتياطي، وفحص ذاتي يومي.
- **فيلوفر**: endpoints تسمح لأي منفذ تاني يرد مكان البوت بنفس الشخصية لو وقع.

---

## الأوامر

| الأمر | بيعمل إيه |
| --- | --- |
| `/start` | ترحيب وتعريف سريع |
| `/help` | كل الأوامر والمميزات |
| `/about` | مين مطوّر البوت وطريقة التواصل وألعاب الاستوديو |
| `/reset` | يمسح المحادثة والذاكرة |
| `/id` | رقم الشات واليوزر |
| `/email on\|off` | تنبيهات الإيميل (لصاحب البوت) |
| `/digest 21` | ميعاد ملخص اليوم |
| `/export` | تصدير المحادثة JSON |
| `/health` | حالة البوت |

## المتطلبات

- حساب Cloudflare (الخطة المجانية كفاية).
- توكن بوت من [@BotFather](https://t.me/BotFather).
- (اختياري) مفتاح Groq مجاني لو عايز موديل أسرع/أقوى. لو مش موجود، البوت بيشتغل على Workers AI لوحده.

---

## التشغيل خطوة بخطوة

### 1) اعمل البوت
افتح [@BotFather](https://t.me/BotFather) → `/newbot` → اختار اسم ويوزر → هيديك توكن شكله `123456:ABC...`.
خلي التوكن في مكان آمن، مش هيتحط في الكود.

### 2) اعمل قاعدة D1
من Cloudflare Dashboard → **Storage & Databases → D1** → *Create database* باسم `noxa-ai`.
خد الـ **Database ID** وحطه في `wrangler.toml`.

### 3) نزّل الكود وانشره

```bash
npm install -g wrangler
wrangler login
git clone https://github.com/<your-user>/noxa-ai.git
cd noxa-ai
# عدّل database_id و OWNER_ID في wrangler.toml
wrangler deploy
```

### 4) الأسرار (secrets) — مش في الكود أبدًا

```bash
wrangler secret put BOT_TOKEN          # توكن BotFather
wrangler secret put ADMIN_KEY          # أي نص عشوائي طويل (بيحمي endpoints الإدارة)
wrangler secret put WEBHOOK_SECRET     # أي نص عشوائي تاني (مسار الـ webhook + state للـ OAuth)
wrangler secret put ESCALATION_KEY     # مفتاح لـ API التصعيد (اختياري بس مستحسن)
wrangler secret put GROQ_API_KEY       # اختياري: موديل أسرع
wrangler secret put HF_TOKEN           # اختياري: لتشغيل الصوت المصري (Hugging Face)
```

### 5) اعمل الجداول

```bash
# مرة واحدة: افتح الداتابيز واشغل schema.sql، أو:
curl "https://noxa-ai.<your-subdomain>.workers.dev/setup?key=$ADMIN_KEY"
```

### 6) اربط الـ webhook وشغّل الكرون

```bash
curl "https://noxa-ai.<your-subdomain>.workers.dev/setwebhook?key=$ADMIN_KEY"
```

الكرون متعرّف في `wrangler.toml` (`* * * * *`) وبيلف كل دقيقة: تذكيرات مستحقة، فحص إيميل، ملخص يومي، ومتابعة التصعيدات.

---

## المتغيرات

| المتغير | النوع | إيه هو |
|---|---|---|
| `DB` | D1 binding | قاعدة البيانات |
| `AI` | Workers AI binding | الموديل المجاني + الصور + الصوت |
| `BOT_TOKEN` | secret | توكن البوت |
| `ADMIN_KEY` | secret | حماية `/setup` و`/setwebhook` وendpoints الإدارة |
| `WEBHOOK_SECRET` | secret | مسار الـ webhook السري |
| `ESCALATION_KEY` | secret | مفتاح API التصعيد والفيلوفر |
| `GROQ_API_KEY` | secret (اختياري) | موديل أساسي أسرع مع fallback على Workers AI |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | secret (اختياري) | لربط جيميل |
| `OWNER_ID` | var | آيدي تيليجرام صاحب البوت (أدوات الإيميل مقفولة عليه) |
| `STICKERS_ON` | var | `1` أو `0` |

---

## أوامر البوت

`/start` · `/help` · `/reset` · `/id` · `/email on|off` · `/digest HH` · `/health`

---

## الإيميل (اختياري)

1. اعمل مشروع في Google Cloud وفعّل **Gmail API**، واعمل **OAuth client (Web)**.
2. حدد Redirect URI: `https://<your-worker>/oauth/google/callback`.
3. ضيف `GOOGLE_CLIENT_ID` و`GOOGLE_CLIENT_SECRET` كـ secrets.
4. افتح `https://<your-worker>/oauth/google/start?key=$WEBHOOK_SECRET` ووافق من حسابك.

> **مهم:** لو التطبيق في وضع *Testing* في جوجل، توكن التجديد بيخلص بعد ~7 أيام وبيحتاج موافقة تانية. البوت نفسه بيفكّر صاحبه بلينك لما التوكن يموت.
> كمان جوجل بقت بتطلب **توثيق بخطوتين (2SV)** على الحساب عشان تدخل Google Cloud خالص (من ديسمبر 2026).

---

## API التصعيد والفيلوفر

كلها محمية بـ`ESCALATION_KEY`:

- `GET /queue` — الرسايل اللي محدش رد عليها
- `POST /reply` — `{chat_id, text}` يبعت باسم البوت، أو `{chat_id, auto:true}` يولّد الرد بنفس الشخصية
- `GET /escalations?status=new` — الطلبات المسجلة
- `POST /escalations/claim` — `{id}`
- `POST /escalations/result` — `{id, status: "done"|"failed", result}` (بيبعت النتيجة للمستخدم)
- `GET /health` — حالة البوت + heartbeat

---

## مجاني بالكامل

- Cloudflare Workers: 100k طلب/يوم مجانًا
- D1: 5GB قراءة/يوم ضمن الخطة المجانية
- Workers AI: حصة يومية مجانية (نص + صور + صوت)
- Groq: خطة مجانية (اختياري)

---

## الترخيص

MIT — اعمل اللي تحبه.
