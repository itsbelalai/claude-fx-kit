# Claude FX Kit: ٢٠ إيفكت فيديو من غير After Effects

دي الإيفكتات اللي في الفيديو، و١٢ كمان ماعرضتهمش. **Claude Code هو اللي عملهم كلهم.** وبما إنهم code، بيشتغلوا على فيديوك إنت، على جهازك، وبتعدّل فيهم بكلام عادي.

| | | | |
|---|---|---|---|
| 1. Pop out | 6. Orbit ring | 11. Live cursor | 16. Predict keys |
| 2. Layer explode | 7. Incoming call | 12. Word stamp | 17. Storyboard deck |
| 3. Title card dive | 8. Press front | 13. VHS rewind | 18. Code body |
| 4. Sticker cutout | 9. Blow away | 14. Phone zoom | 19. Shockwave |
| 5. Character intro | 10. Paper tear | 15. Video backdrop | 20. Post wall |

كل إيفكت بيتستخدم في إيه، والبرومبت بالظبط بتاع كل واحد: **[PROMPTS.md](PROMPTS.md)**.

بيطلع أحسن حاجة على **فيديو طولي (9:16) وإنت بتتكلم**، والكاميرا ثابتة (ترايبود أو على المكتب)، وشخص واحد في الكادر.

---

## ١. نزّله

في الصفحة دي، دوس على الزرار الأخضر **Code**، وبعدين **Download ZIP**، وفك الضغط.

## ٢. افتحه في Claude

محتاج **تطبيق Claude على الكمبيوتر** و**اشتراك مدفوع**.

افتح تبويب **Code**، اختار الفولدر اللي فكيت ضغطه، وابعت:

```
جهّزلي الـ kit ده، وسطّب كل اللي محتاجه (Node.js وffmpeg وباكدجات Python).
```

## ٣. حط فيديوك

حط الفيديو بتاعك في فولدر **public** وسمّيه `my-video.mp4`. وبعدين ابعت:

```
اعمل خطوة القص (cutout) على الفيديو بتاعي.
```

دي بتقصّك من الخلفية، مرة واحدة لكل فيديو. نص الإيفكتات محتاجاها. بتاخد كام دقيقة، ومفيش حاجة بتترفع على النت.

## ٤. شوف الـ ٢٠ على فيديوك

```
اعمل render للـ gallery.
```

هيطلعلك `out/gallery.mp4`: كل الإيفكتات على فيديوك إنت، ورا بعض، وعلى كل واحد اسمه.

## ٥. حط الإيفكتات في المكان اللي إنت عايزه

خد البرومبتات من [PROMPTS.md](PROMPTS.md)، غيّر التوقيتات، وابعتهم. مثلاً:

```
حط live cursor على وشي من الثانية 0:10، وword stamp مكتوب عليه "ببلاش" لما أقول "ببلاش"، وvideo backdrop ورايا من 0:23. وبعدين اعمل render للـ edit بتاعي.
```

هيطلعلك `out/my-edit.mp4`. وكمّل اطلب بكلام عادي: "أخّر الـ backdrop ثانيتين"، "خلي اللون أزرق"، "اكتب اسمي في الـ character intro".

**نصيحة:** في الـ word stamp والـ backdrop وأي إيفكت فيه كلام، قول لـ Claude "على الكلمة الفلانية" بدل ما تحسب الثانية بنفسك، وهو هيجيب التوقيت من صوتك.

## ٦. اعمل إيفكت بتاعك

كل إيفكت ليه كمان برومبت **from scratch** في PROMPTS.md: البرومبت الكامل اللي بيبنيه من غير الـ kit ده. غيّر فيه، ويبقى عندك إيفكت جديد.

---

## جوّه الفولدر فيه إيه

- `edit.json`: الـ timeline بتاعك (أنهي إيفكت، إمتى، قد إيه، ومكتوب عليه إيه). Claude هو اللي بيعدّله.
- `src/effects/`: ملف لكل إيفكت.
- `scripts/cutout.py`: خطوة القص.
- `CLAUDE.md`: ملاحظات بتعلّم Claude Code الـ kit شغال إزاي، عشان برومبتاتك تفضل قصيرة.

## الحقوق والتراخيص

- الـ code بتاع الـ kit: MIT، استخدمه وغيّر فيه براحتك.
- [Remotion](https://www.remotion.dev) هو اللي بيعمل الـ render. ببلاش للأفراد وللشركات لحد 3 أشخاص، والشركات الأكبر محتاجة [رخصة Remotion للشركات](https://www.remotion.dev/license).
- خطوة القص بتستخدم [Robust Video Matting](https://github.com/PeterL1n/RobustVideoMatting) (GPL-3.0). الموديل بتاعه بيتنزّل من الإصدار الرسمي أول مرة تشغّله.
- الخط: [Archivo](https://fonts.google.com/specimen/Archivo) (SIL Open Font License).

من [@thebelal.ai](https://www.instagram.com/thebelal.ai/). تابعني لأدوات زي دي.
