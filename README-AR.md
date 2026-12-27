# Pexil Panel TV — مشروع التطبيقات الأصلية

هذا المجلد يُنتج تطبيق «Pexil Panel TV» لكل الأنظمة من مصدر واحد. التطبيق يفتح الخدمة من الخادم:
`https://pexiltv.xyz/app/1`
لذلك أي فيلم أو مسلسل أو تغيير في الاسم أو الشعار يظهر فوراً بدون إصدار نسخة جديدة.

| النظام | المجلد | الناتج |
|---|---|---|
| أندرويد (جوال وتابلت) | الجذر (Capacitor) | APK للتثبيت المباشر، AAB لمتجر Google Play |
| Android TV / Google TV / Fire TV | نفس نسخة أندرويد | يظهر في واجهة التلفاز ويعمل بالريموت |
| iPhone / iPad | الجذر (Capacitor) | مشروع Xcode، و IPA بعد التوقيع |
| Windows / macOS / Linux | desktop | EXE / DMG / AppImage / DEB |
| Samsung TV (Tizen) | tv/tizen | يُحزَّم بـ Tizen Studio إلى WGT |
| LG TV (webOS) | tv/webos | IPK |
| أي جهاز آخر | المتصفح | افتح الرابط واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية» |

## الطريقة الأسهل: البناء على GitHub بدون أي برامج
1. أنشئ مستودعاً خاصاً على GitHub وارفع محتوى هذا المجلد كما هو.
2. افتح تبويب Actions ثم build-apps ثم Run workflow.
3. بعد انتهاء البناء نزّل الملفات من قسم Artifacts: android (APK و AAB)، ios، desktop لكل نظام، webos.

### توقيع نسخة أندرويد للمتجر (اختياري)
أنشئ مفتاحاً مرة واحدة:
`keytool -genkey -v -keystore release.jks -alias t1 -keyalg RSA -keysize 2048 -validity 10000`
ثم أضف في GitHub > Settings > Secrets: `ANDROID_KEYSTORE_BASE64` (ناتج `base64 -w0 release.jks`)، `ANDROID_KEYSTORE_PASSWORD`، `ANDROID_KEY_ALIAS`، `ANDROID_KEY_PASSWORD`. احتفظ بالمفتاح، فكل تحديثات المتجر يجب أن توقَّع به.

### نسخة iPhone
النسخة الناتجة غير موقّعة. للتثبيت على الأجهزة أو النشر في App Store افتح المشروع على جهاز Mac بـ `npm run setup && npm run ios:open`، اختر حساب Apple Developer في Signing & Capabilities، ثم Product > Archive > Distribute (TestFlight أو App Store). يمكن أيضاً تثبيت التطبيق على iPhone بدون متجر من Safari: افتح الرابط ثم مشاركة > إضافة إلى الشاشة الرئيسية.
ملاحظة: Apple تراجع التطبيقات التي تعرض محتوى عبر الويب؛ ميزات مثل متابعة المشاهدة والبحث الذكي والتحكم بالريموت تساعد في القبول، والقرار النهائي لـ Apple.

## البناء على جهازك
- أندرويد: Node 20 و Android Studio (أو JDK 21 + Android SDK) ثم `npm run setup` ثم `npm run android:apk`.
- سطح المكتب: `cd desktop && npm install && npm run dist`.
- Samsung: افتح tv/tizen في Tizen Studio > Build Signed Package (يتطلب شهادة Samsung مجانية).
- LG: `npm i -g @webos-tools/cli && ares-package tv/webos`.

## البيانات المضمّنة
- الاسم: Pexil Panel TV
- معرّف التطبيق: `tv.pexil.t1` (يمكن تغييره من اللوحة قبل التنزيل، ولا تغيّره بعد نشر التطبيق في المتجر)
- الإصدار: 1.0.0 (رقم البناء 10000)
- الخادم: https://pexiltv.xyz
- جميع حقوق الملكية الفكرية لهذا التطبيق محفوظة لمالك منصة Pexil Panel TV
