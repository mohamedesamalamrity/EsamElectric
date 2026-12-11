# Esam Electric | عصام إلكتريك

موقع متجر عصام إلكتريك — دلايات ونجف ليد، أدوات كهربائية وإضاءة موفرة للطاقة.
الموقع: https://mohamedesamalamrity.github.io/EsamElectric/

## الصفحات
| الملف | الصفحة |
|---|---|
| `index.html` | الصفحة الرئيسية |
| `products.html` | كل المنتجات (بحث، تصنيفات، سلة، مفضلة) |
| `product.html?id=EE-01` | صفحة منتج واحد |
| `electricians.html` | دليل الكهربائيين |
| `404.html` | صفحة غير موجودة |
| `Electrical Man.html` | تحويل تلقائي للرابط القديم إلى `electricians.html` |

## التعديلات اليومية
- **المنتجات:** `js/products-data.js` — الاسم، السعر، الوصف، التصنيف، الصورة، `badge` ("جديد" / "الأكثر طلبًا" / "عرض")، و`featured` للعرض في الرئيسية.
- **بيانات المتجر:** `js/store-config.js` — أرقام واتساب، فيسبوك، العنوان، مواعيد العمل، الخريطة، آراء العملاء، Google Analytics / Meta Pixel. أي قيمة فارغة يتم إخفاؤها من الموقع.
- **صور المنتجات:** `img2/` (نسخة `.webp` للموقع + `.jpeg` أصلية).
- **شعارات الشركاء:** `img/partners/`.

## التصميم (Tailwind CSS)
الموقع يستخدم ملف CSS واحد مُجمّع: `css/tailwind.css`.
عند تعديل الألوان أو التصميم في `tailwind/input.css` أو `tailwind/tailwind.config.js` أعد البناء:

```bash
cd tailwind
npm install      # مرة واحدة فقط
npm run build    # أو: npm run watch أثناء التعديل
```

## ملفات JavaScript
- `js/catalog.js` — يبني كروت المنتجات وصفحة المنتج من `products-data.js`.
- `js/script.js` — السلة، المفضلة، البحث والترتيب، معاينة الصور، إرسال الطلب عبر واتساب.
- `js/theme.js` — القائمة، الوضع الليلي، شريط الموبايل، بحث الكهربائيين، الإحصائيات.
