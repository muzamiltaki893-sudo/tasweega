# تسويقة | Tasweega

موقع تسويقي ثابت (Static) بلا سيرفر وبلا قاعدة بيانات — يعمل بالكامل على GitHub Pages. الطلبات تُرسل كتقرير جاهز إلى واتساب.

## النشر على GitHub Pages
1. أنشئ مستودعًا جديدًا وارفع كل محتويات هذا المجلد في الجذر.
2. Settings ← Pages ← Source: `Deploy from a branch` ← `main` / `(root)`.
3. افتح الرابط الذي يظهر. (للتجربة محليًا: `python3 -m http.server` ثم افتح localhost:8000 — لا يعمل بفتح الملف مباشرة).

## إضافة منتج
ضع الصور في `assets/products/` ثم أضف عنصرًا في `data/products.json`:
```json
{"id":"p3","category":"clothes","store":{"ar":"اسم المتجر","en":"Store"},
 "name":{"ar":"اسم","en":"Name"},"description":{"ar":"وصف","en":"Desc"},
 "price":30000,"oldPrice":40000,"discount":25,
 "images":["assets/products/a.jpg","assets/products/b.jpg"],
 "cities":{"ar":["الخرطوم"],"en":["Khartoum"]},
 "colors":[{"name":{"ar":"أحمر","en":"Red"},"hex":"#e11d2e"}],
 "sizes":["S","M","L"]}
```
- `category`: أحد معرفات `data/categories.json` (digital, clothes, misc, phones, appliances).
- `id` يجب أن يكون فريدًا. `colors` و`sizes` اختياريان (اتركهما `[]`).

## ملفات البيانات
- `data/config.json`: رقم الواتساب، العملة، البانرات.
- `data/categories.json`: الأقسام وأيقوناتها (headset, shirt, bag, device, zap, grid).
- `data/notifications.json`: التنبيهات (أضف عنصرًا جديدًا بـ id جديد فيظهر عداد جديد).

السلة والمفضلة واللغة والوضع الداكن تُحفظ في متصفح الزائر (localStorage).

## الأقسام والخدمات الرقمية
- أضف قسمًا جديدًا بإضافة عنصر في `data/categories.json` (يظهر تلقائيًا في الشريط وصفحة الأقسام). القسم الذي فيه `"service": true` تُعامل كل منتجاته كخدمات.
- الخدمة (`"type":"service"` أو داخل قسم خدمات) لا تدخل السلة: زر "اطلب الخدمة" يرسل استفسارًا إلى الواتساب. حقولها الإضافية: `priceFrom`, `duration`, `features`.
- أي منتج جديد يظهر تلقائيًا في الرئيسية وفي قسمه. `tags` اختيارية لتحسين البحث.

## البانر العلوي
في `data/config.json` ← `banners`: لكل شريحة `image` (صورة الخلفية) و`title` و`highlight` و`sub` و`button`، والرابط `category` أو `product`.
`autoDiscountBanners: true` ينشئ شرائح تلقائيًا للمنتجات ذات الخصم الأعلى (`autoDiscountMin`, `autoDiscountMax`).

## الحساب المحلي
صفحة "حسابي": الاسم والهاتف والمدينة والعنوان وطريقة التواصل، تُحفظ في الجهاز وتُضاف لكل طلب. المفضلة والسلة ترفع المنتجات والأقسام المشابهة في ترتيب الرئيسية. البحث يتجاوز اختلاف الهمزات والتشكيل ويتحمل خطأ حرف واحد.
