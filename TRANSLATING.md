# Improve a translation

The texts of this card were translated by an AI (Claude). They are complete, but **nobody who grew up with the language has read them yet**, unless the table below says so. If something sounds odd to you, you can fix it in two minutes. You need no programming knowledge, only a GitHub account.

## The quick way: tell us

Open the form [**Improve a translation**](../../issues/new?template=translation.yml), paste the wrong text and write the better one. Done.

## The direct way: change it in your browser

1. Find your language in the table below and open its file.
2. Click the **pencil** (✏️ *Edit this file*) at the top right. GitHub makes a copy for you automatically.
3. Every line is a pair: the **English text on the left**, the **translation on the right**. Change only the right side, between the quotation marks:

   ```diff
   - "needs attention": "atención necesita",
   + "needs attention": "requiere atención",
   ```

4. Click **Commit changes…**, then **Propose changes** and **Create pull request**.

An automatic check then looks for missing commas and similar slips and tells you which line it means. After your change is accepted, the card is rebuilt by itself and your texts arrive with the next release.

### What to watch for

- Leave **placeholders** such as `{0}` and names such as `sensor.…`, `configuration.yaml` or `README` as they are. You may move them to another place in the sentence.
- Keep it **short**. Many texts sit on small buttons or labels.
- Write the way **Home Assistant** does in your language, for example for *entity* or *dashboard*.
- The characters `<`, `>` and `&` are not allowed.
- Words such as *today*, *tomorrow*, *week* or *in 3 days* are not in the file. Your browser supplies them, as well as the names of months and weekdays.
- Read all the texts and they are fine? Then please say so in the form or the pull request. We will put your name in the table, if you like.

## A new language

Copy [`translations/_template.json`](translations/_template.json) to `translations/<code>.json`, fill in the right side, and add the language to [`translations/_languages.json`](translations/_languages.json). Texts you leave empty are shown in English. The card also has to know the new code: just mention it in the pull request.

English and German are part of the card itself (`prusa-xl-card.js`). Please use the form for corrections there.

Home Assistant variants without a file of their own use a related language: English (GB) → English, Español (Latinoamérica) → Spanish, Schwiizerdütsch → German, Nynorsk → Bokmål.

## Languages

<!-- table:start -->
| Code | Language | Texts | Checked by a native speaker |
|---|---|---|---|
| [`af`](translations/af.json) | Afrikaans | 74 of 74 | not yet – [be the first](../../edit/main/translations/af.json) |
| [`ms`](translations/ms.json) | Bahasa Melayu | 74 of 74 | not yet – [be the first](../../edit/main/translations/ms.json) |
| [`bs`](translations/bs.json) | Bosanski | 74 of 74 | not yet – [be the first](../../edit/main/translations/bs.json) |
| [`ca`](translations/ca.json) | Català | 74 of 74 | not yet – [be the first](../../edit/main/translations/ca.json) |
| [`cy`](translations/cy.json) | Cymraeg | 74 of 74 | not yet – [be the first](../../edit/main/translations/cy.json) |
| [`da`](translations/da.json) | Dansk | 74 of 74 | not yet – [be the first](../../edit/main/translations/da.json) |
| [`et`](translations/et.json) | Eesti | 74 of 74 | not yet – [be the first](../../edit/main/translations/et.json) |
| [`es`](translations/es.json) | Español | 74 of 74 | not yet – [be the first](../../edit/main/translations/es.json) |
| [`eo`](translations/eo.json) | Esperanto | 74 of 74 | not yet – [be the first](../../edit/main/translations/eo.json) |
| [`eu`](translations/eu.json) | Euskara | 74 of 74 | not yet – [be the first](../../edit/main/translations/eu.json) |
| [`fr`](translations/fr.json) | Français | 74 of 74 | not yet – [be the first](../../edit/main/translations/fr.json) |
| [`fy`](translations/fy.json) | Frysk | 74 of 74 | not yet – [be the first](../../edit/main/translations/fy.json) |
| [`ga`](translations/ga.json) | Gaeilge | 74 of 74 | not yet – [be the first](../../edit/main/translations/ga.json) |
| [`gl`](translations/gl.json) | Galego | 74 of 74 | not yet – [be the first](../../edit/main/translations/gl.json) |
| [`hr`](translations/hr.json) | Hrvatski | 74 of 74 | not yet – [be the first](../../edit/main/translations/hr.json) |
| [`id`](translations/id.json) | Indonesia | 74 of 74 | not yet – [be the first](../../edit/main/translations/id.json) |
| [`it`](translations/it.json) | Italiano | 74 of 74 | not yet – [be the first](../../edit/main/translations/it.json) |
| [`lv`](translations/lv.json) | Latviešu | 74 of 74 | not yet – [be the first](../../edit/main/translations/lv.json) |
| [`lt`](translations/lt.json) | Lietuvių | 74 of 74 | not yet – [be the first](../../edit/main/translations/lt.json) |
| [`lb`](translations/lb.json) | Lëtzebuergesch | 74 of 74 | not yet – [be the first](../../edit/main/translations/lb.json) |
| [`hu`](translations/hu.json) | Magyar | 74 of 74 | not yet – [be the first](../../edit/main/translations/hu.json) |
| [`nl`](translations/nl.json) | Nederlands | 74 of 74 | not yet – [be the first](../../edit/main/translations/nl.json) |
| [`nb`](translations/nb.json) | Norsk bokmål | 74 of 74 | not yet – [be the first](../../edit/main/translations/nb.json) |
| [`pl`](translations/pl.json) | Polski | 74 of 74 | not yet – [be the first](../../edit/main/translations/pl.json) |
| [`pt`](translations/pt.json) | Português | 74 of 74 | not yet – [be the first](../../edit/main/translations/pt.json) |
| [`pt-BR`](translations/pt-BR.json) | Português (BR) | 74 of 74 | not yet – [be the first](../../edit/main/translations/pt-BR.json) |
| [`ro`](translations/ro.json) | Română | 74 of 74 | not yet – [be the first](../../edit/main/translations/ro.json) |
| [`sq`](translations/sq.json) | Shqip | 74 of 74 | not yet – [be the first](../../edit/main/translations/sq.json) |
| [`sk`](translations/sk.json) | Slovenčina | 74 of 74 | not yet – [be the first](../../edit/main/translations/sk.json) |
| [`sl`](translations/sl.json) | Slovenščina | 74 of 74 | not yet – [be the first](../../edit/main/translations/sl.json) |
| [`sr-Latn`](translations/sr-Latn.json) | Srpski | 74 of 74 | not yet – [be the first](../../edit/main/translations/sr-Latn.json) |
| [`fi`](translations/fi.json) | Suomi | 74 of 74 | not yet – [be the first](../../edit/main/translations/fi.json) |
| [`sv`](translations/sv.json) | Svenska | 74 of 74 | not yet – [be the first](../../edit/main/translations/sv.json) |
| [`vi`](translations/vi.json) | Tiếng Việt | 74 of 74 | not yet – [be the first](../../edit/main/translations/vi.json) |
| [`tr`](translations/tr.json) | Türkçe | 74 of 74 | not yet – [be the first](../../edit/main/translations/tr.json) |
| [`is`](translations/is.json) | Íslenska | 74 of 74 | not yet – [be the first](../../edit/main/translations/is.json) |
| [`cs`](translations/cs.json) | Čeština | 74 of 74 | not yet – [be the first](../../edit/main/translations/cs.json) |
| [`el`](translations/el.json) | Ελληνικά | 74 of 74 | not yet – [be the first](../../edit/main/translations/el.json) |
| [`bg`](translations/bg.json) | Български | 74 of 74 | not yet – [be the first](../../edit/main/translations/bg.json) |
| [`mk`](translations/mk.json) | Македонски | 74 of 74 | not yet – [be the first](../../edit/main/translations/mk.json) |
| [`ru`](translations/ru.json) | Русский | 74 of 74 | not yet – [be the first](../../edit/main/translations/ru.json) |
| [`sr`](translations/sr.json) | Српски | 74 of 74 | not yet – [be the first](../../edit/main/translations/sr.json) |
| [`uk`](translations/uk.json) | Українська | 74 of 74 | not yet – [be the first](../../edit/main/translations/uk.json) |
| [`hy`](translations/hy.json) | Հայերեն | 74 of 74 | not yet – [be the first](../../edit/main/translations/hy.json) |
| [`he`](translations/he.json) | עברית | 74 of 74 | not yet – [be the first](../../edit/main/translations/he.json) |
| [`ur`](translations/ur.json) | اردو | 74 of 74 | not yet – [be the first](../../edit/main/translations/ur.json) |
| [`ar`](translations/ar.json) | العربية | 74 of 74 | not yet – [be the first](../../edit/main/translations/ar.json) |
| [`fa`](translations/fa.json) | فارسی | 74 of 74 | not yet – [be the first](../../edit/main/translations/fa.json) |
| [`hi`](translations/hi.json) | हिन्दी | 74 of 74 | not yet – [be the first](../../edit/main/translations/hi.json) |
| [`bn`](translations/bn.json) | বাংলা | 74 of 74 | not yet – [be the first](../../edit/main/translations/bn.json) |
| [`ta`](translations/ta.json) | தமிழ் | 74 of 74 | not yet – [be the first](../../edit/main/translations/ta.json) |
| [`te`](translations/te.json) | తెలుగు | 74 of 74 | not yet – [be the first](../../edit/main/translations/te.json) |
| [`ml`](translations/ml.json) | മലയാളം | 74 of 74 | not yet – [be the first](../../edit/main/translations/ml.json) |
| [`th`](translations/th.json) | ไทย | 74 of 74 | not yet – [be the first](../../edit/main/translations/th.json) |
| [`ka`](translations/ka.json) | ქართული | 74 of 74 | not yet – [be the first](../../edit/main/translations/ka.json) |
| [`ja`](translations/ja.json) | 日本語 | 74 of 74 | not yet – [be the first](../../edit/main/translations/ja.json) |
| [`zh-Hans`](translations/zh-Hans.json) | 简体中文 | 74 of 74 | not yet – [be the first](../../edit/main/translations/zh-Hans.json) |
| [`zh-Hant`](translations/zh-Hant.json) | 繁體中文 | 74 of 74 | not yet – [be the first](../../edit/main/translations/zh-Hant.json) |
| [`ko`](translations/ko.json) | 한국어 | 74 of 74 | not yet – [be the first](../../edit/main/translations/ko.json) |
<!-- table:end -->

---

**Deutsch, kurz:** Die Texte hat eine KI übersetzt, Muttersprachler haben sie noch nicht geprüft. Klingt etwas schief? Entweder das [Formular](../../issues/new?template=translation.yml) ausfüllen oder oben in der Tabelle die Sprachdatei öffnen, auf den Stift klicken, die rechte Seite ändern und den Vorschlag absenden.
