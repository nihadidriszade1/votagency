# Üç dil: az (kök), /en, /ru

- Mətni həmişə **Azərbaycanca** yaz (JSX-də və `src/data`-da). Tərcümə `luget.json`-dadır: `["az", "en", "ru"]`.
- JSX mətni, `alt`, `aria-label`, `title`, `placeholder` özü tərcümə olunur (`jsx-runtime.ts`). `waLink`, `usePageSeo` və JSON-LD (`ld(...)`) də.
- Dəyişən hissə `{0}`, `{1}` ilə yazılır: `["{0} demosu", "{0} demo", "Демо: {0}"]`.
- Bir cümlənin içində `<b>` və ya `{dəyişən}` varsa, hər parça ayrıca sətirdir.
- `npm run build` tərcüməsi olmayan mətnləri göstərir. **Yeni səhifənin tərcüməsi yarımçıqdırsa, o səhifənin en/ru versiyası yaranmır** və linklər az səhifəyə gedir.
- Rus axtarışı üçün ayrıca yazılmış səhifələr (`src/data/ruSehifeler.ts`, `/ru/crm-sistema`…) tərcümənin yerinə açılır; linklər `yol()` ilə özü ora gedir (`src/data/yollar.ts` → RU_CUT).
- Demoların içi yalnız Azərbaycancadır.
