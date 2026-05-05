# Basic Syntax

## Opening and Closing tags

```php
<?php echo 'PHP code တွေကို XML, XHTML ထဲမှာ ရောရေးချင်ရင် ဒီလိုသုံး။ echo သည် string တွေကို output ထုပ်ဖို့သုံး။'; ?>

echo အစားအတိုကောက်အနေနဲ့ <?= 'အတိုကောက်ထုပ်နိုင်' ?>

<? echo 'ဒီ tag ကတော့ အတိုကောက် tag ပါ။ Default အနေနဲ့ သုံးနိုင်ပေမဲ့ php.ini configuration ဖိုင်ထဲမှာ  short_open_tag ကိုတော့ enable လုပ်ထားခြင်းရှိမရှိ စစ်ရမယ်။ အကယ်၍ --disable-short-tags နဲ့ ဆိုရင်တော့ default အနေနဲ့ သုံးလို့ရမှာမဟုတ်ပါ။'; ?>

// Note! short tag က disabled ဖြစ်နေတာဟာ ရိုးရိုး tag ကိုပဲ အသုံးပြုဖို့ အကြံပေးတာပဲဖြစ်ပါတယ်။

<?php
echo "line 1";
echo "line 2";
echo "line 3";
echo "line 4";
echo "ဒါက php code file သီးသန့်ရေးတဲ့အခါမှာသုံး";
```

## Escaping from HTML

Opening and closing tags တွေဖြစ်တဲ့ `<?php .... ?>` tags တွေရဲ့ ပြင်ပက ဘယ်အရာကိုမဆို PHP parser က ignored လုပ်ပြီး output တန်းထုတ်ပေးပါတယ်။ ဆိုလိုတာ PHP parser သည် opening and closing tags ထဲက code တွေကိုပဲ php code အဖြစ်မှတ်ယူတာဖြစ်တယ်။ ဒါကြောင့် HTML file ထဲမှာ PHP code တွေကို ဒီလိုရေးသားလို့ရတယ်။

```php
<p>This is going to be ignored by PHP and displayed by the browser.</p>
<?php echo 'While this is going to be parsed.'; ?>
<p>This will also be ignored by PHP and displayed by the browser.</p>
```

ဒီနေရာမှာ Parser ဆိုတာဘာလဲမှတ်ထားရမယ်။

## Parsing

Parsing, သူ့ကို syntax analysis ( syntax ခွဲခြမ်းစိတ်ဖြာခြင်း ) လို့လဲခေါ်တယ်။ string တစ်ခုကို သို့မဟုတ် syntax တွေနဲ့ ဖွဲ့စည်းထားတဲ့ statement တစ်ကြောင်းကို ကွန်ပြူတာက နားလည်စေဖို့ သတ်မှတ်ထားတဲ့ သဒ္ဒါစည်းမျဉ်းတွေပေါ်အခြေခံပြီး အစိတ်အပိုင်းလေးတွေအဖြစ် ခွဲခြမ်းစိတ်ဖြာတဲ့ လုပ်ငန်းစဉ်ကို Parsing လုပ်တယ်လို့ခေါ်တယ်။ Parsing ဆိုတဲ့ ဝေါဟာရက လက်တင်ဘာသာစကား "pars (orationis)" မှ ဆင်းသက်လာပြီး "အစိတ်အပိုင်း (စကားပြောအစိတ်အပိုင်း)" လို့ အဓိပ္ပာယ်ရတယ်။ အဲ့တော့ Parser ကို **ကွန်ပြူတာနားလည်အောင် အစိတ်ပိုင်းလေးတွေ အဖြစ်ခွဲခြမ်းစိတ်ဖြာပေးသူ** လို့ ယေဘုယျအားဖြင့် မှတ်လို့ရတယ်။

## Advanced escaping using conditions

```php
<?php if ($expression == true): ?>
  statement 1.
<?php else: ?>
  statement 2.
<?php endif; ?>
```

အထက်ပါ ဥပမာမှာ Coditions တွေရေးသားနည်းတွေကို နောက်မှကြည့်ပါမယ်။ စောနက ပြောခဲ့သလို `<?php ... ?>` တွေရဲ့ အပြင်က ဘယ်အရာကို မဆို PHP parser က ignored လုပ်ပြီး တန်းထုတ်ပေးမယ်လို့ပြောခဲ့တယ်။ ဒါပေမဲ့ ဒီ ဥပမာမှာ statement 1 သာ output ထွက်လာမှာဖြစ်တယ်။ expression က false ဖြစ်ရင်တော့ statement 2 ထွက်လာမယ်။ ဒါက ဘာကြောင့်လဲဆိုတော့ PHP interpreter က မှားနေတဲ့ condition ထဲမှာပါ‌ဝင်နေတဲ့ blocks တွေကို ကျော်ပစ်လိုက်လို့ပါ။

ကြီးမားတဲ့ text blocks တွေကို output ထုပ်တဲ့အခါ PHP parsing mode ထဲကထွက်လိုက်တာက `echo`, `print` တွေသုံးတာထက်ပိုပြီး ကောင်းမွန်ပါတယ်။

```bash
Note! PHP ကို XML, XHTML တွေထဲမှာ သုံးမယ်ဆိုရင်တော့ standard အရ <?php ... ?> ကိုသာ အတိအကျသုံးပေးရမယ်။
```

