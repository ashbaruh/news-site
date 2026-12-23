/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-23T0043__yemen-202612230043.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-23T00:43:13+00:00",
   "window": {
    "from": "2026-12-22T00:43:13+00:00",
    "to": "2026-12-23T00:43:13+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612230043"
   },
   "summary": "הלחימה בתימן ובחזית מול סעודיה מתאפיינת בהסלמה משמעותית וחילופי תקיפות כמעט יומיות, לאחר קריסת הפפיונים הקודמים והשתלטות החות'ים על אזורים אסטרטגיים. סעודיה פועלת לשדרג את יכולות ההגנה האווירית שלה בעזרת ארה\"ב, בעוד ארגונים בינלאומיים מתריעים מפני משבר הומניטרי חמור ועקירת מאות אלפים.",
   "fronts": [
    {
     "name": "חזית תימן הפנימית",
     "status": "פעילה ומתאפיינת בלחימה קרקעית, תקיפות אוויריות ומשבר הומניטרי קשה"
    },
    {
     "name": "החזית מול סעודיה",
     "status": "פעילה עם שיגורי טילים וכטב\"מים מצד החות'ים ותקיפות תגובה"
    },
    {
     "name": "מרחב הים האדום ובאב אל-מנדב",
     "status": "אזור חיכוך אסטרטגי לאחר התקדמות החות'ים בספטמבר"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12230043-01",
     "title": "תקיפה במחנה עקורים בסנעא והאשמות הדדיות",
     "summary": "התקפה במחנה עקורים בסנעא הביאה לנפגעים, כאשר החות'ים מאשימים את סעודיה והממשלה מטילה את האחריות על טיל בליסטי חות'י.",
     "axis": "תימן והחות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T15:37:51+00:00",
     "last_update_at": "2026-12-22T17:11:51+00:00",
     "what_is_not_verified": "הזהות המדויקת של האחראי לתקיפה על המחנה אינה מאומתת נוכח גרסאות סותרות של הצדדים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/crz99pyd2xn3o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-22T17:11:51+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/attack-sanaa-kills-17-houthis-and-saudi-backed-yemeni-government-trade-blame",
       "published_at": "2026-12-22T15:46:30+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israels-eisenkot-meets-trump-first-talks",
       "published_at": "2026-12-22T15:37:51+00:00"
      }
     ],
     "places": [
      {
       "name": "סנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    },
    {
     "id": "YEMEN-12230043-02",
     "title": "יירוט כטב\"ם וטיל שייט לעבר מערב סעודיה",
     "summary": "כוחות הקאפלה (הקואליציה) יירטו והשמידו כטב\"ם וטיל שייט שנורו מצד מיליציית החות'ים לעבר מערב סעודיה.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T23:36:32+00:00",
     "last_update_at": "2026-12-22T23:36:32+00:00",
     "what_is_not_verified": "לא צוינו פרטים מלאים על נזק מעבר להשמדת הכלים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_f1009439c8dbce15",
       "url": "https://www.sabanew.net/viewstory/158237",
       "published_at": "2026-12-22T23:36:32+00:00"
      }
     ],
     "places": [
      {
       "name": "מערב סעודיה",
       "lat": 6.9117,
       "lon": 79.8688
      }
     ]
    },
    {
     "id": "YEMEN-12230043-03",
     "title": "פגיעה באזרחים במחוז תעז",
     "summary": "דווח על תקיפות ומעשי פגיעה באזרחים ובאישה שניסתה לאסוף גופות בבתי קברות/כפרים במחוז תעז.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T16:34:51+00:00",
     "last_update_at": "2026-12-22T17:03:38+00:00",
     "what_is_not_verified": "פרטי הנפגעים המדויקים והזהות של כלל המעורבים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/uk-condemns-houthi-attacks-taiz-governorate",
       "published_at": "2026-12-22T17:03:38+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158224",
       "published_at": "2026-12-22T16:34:51+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    },
    {
     "id": "YEMEN-12230043-04",
     "title": "אישור עסקת נשק אמריקאית לסעודיה",
     "summary": "מחלקת המדינה האמריקאית הודיעה על אישור מכירת מערכת התרעה מפני טילים בליסטיים ומערכות תקשורת סעודיות בשווי 12 מיליארד דולר.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T08:29:09+00:00",
     "last_update_at": "2026-12-22T20:04:36+00:00",
     "what_is_not_verified": "מועד אספקה מדויק טרם נקבע סופית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_fd88c40d7a846066",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-arabia-purchase-ballistic-missile-early-warning-system-amid-houthi",
       "published_at": "2026-12-22T20:04:36+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_c0fdfaf2f4300e2f",
       "url": "https://www.newarab.com/news/us-approves-12bn-saudi-missile-warning-system-sale",
       "published_at": "2026-12-22T08:29:09+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    }
   ],
   "not_verified": [
    "מספר הנפגעים המדויק במחנה העקורים בסנעא שנוי במחלוקת בין הצדדים",
    "היקף הנזק המלא מן היירוטים במערב סעודיה"
   ],
   "map": {
    "confidence": "low",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3508,
     "unit": "ILS",
     "change_pct": 0.78,
     "source_id": "src_ecb",
     "as_of": "2026-12-22T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "תגובה על תקיפות נגד מחנות עקורים ואוכלוסייה",
      "המשך פעולות מול סעודיה"
     ],
     "inferred": [
      "ביסוס שליטה בנתיבי הסחר הימיים באזור באב אל-מנדב",
      "הרחבת הלחץ הצבאי על הממשלה המוכרת ועל סעודיה"
     ],
     "forecast": [
      "המשך שיגורים לעבר יעדים בסעודיה",
      "ניסיונות נוספים לאתגר את חופש השיט באזור"
     ]
    },
    {
     "actor": "סעודיה והקואליציה",
     "declared": [
      "הגנה על שטחי הממלכה ותשתיותיה",
      "בלימת התקפות החות'ים"
     ],
     "inferred": [
      "התעצמות והיערכות מחדש באמצעות רכש הגנתי מתקדם מארה\"ב",
      "שמירת יכולת תגובה אווירית בתימן"
     ],
     "forecast": [
      "הטמעת מערכות ההתרעה החדשות",
      "המשך התקיפות האוויריות נגד מעוזי החות'ים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/attack-sanaa-kills-17-houthis-and-saudi-backed-yemeni-government-trade-blame",
     "accessed_at": "2026-12-23T00:43:13+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/crz99pyd2xn3o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-23T00:43:13+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-arabia-purchase-ballistic-missile-early-warning-system-amid-houthi",
     "accessed_at": "2026-12-23T00:43:13+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/us-approves-12bn-saudi-missile-warning-system-sale",
     "accessed_at": "2026-12-23T00:43:13+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158224",
     "accessed_at": "2026-12-23T00:43:13+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-22T09:45:43+00:00",
  "changes": {
   "YEMEN-12230043-01": {
    "kind": "new"
   },
   "YEMEN-12230043-02": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "יירוט טילים וכטב\"מים שהושקו לעבר סעודיה",
    "score": 0.65
   },
   "YEMEN-12230043-03": {
    "kind": "possible",
    "prev": "תקיפות והסלמה סביב העיר תעז",
    "score": 0.633
   },
   "YEMEN-12230043-04": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-23T0040__iran-202612230040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-23T00:40:31+00:00",
   "window": {
    "from": "2026-12-22T00:40:31+00:00",
    "to": "2026-12-23T00:40:31+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612230040"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל מתאפיין בפעולות סיכול ממוקדות ובתקיפות גומלין נקודתיות, לצד המשך החיכוך הימי במצר הורמוז ומצור כלכלי על טהרן. במקביל לתקיפה אמריקנית בעיראק וירי תגובה איראני לעבר בסיס צבאי בכווית, הבהירה הנהגת ארצות הברית בפגישתה עם ראש ממשלת ישראל כי אין כוונה מיידית לצאת למתקפה רחבה נגד איראן. בזירה הדיפלומטית מתנהלים מגעים בחסות האו\"ם להסדרת מנגנון בינלאומי שיאפשר שיט מסחרי בטוח במצרי המפרץ.",
   "fronts": [
    {
     "name": "ציר ארצות הברית - איראן במפרץ הפרסי ובכווית",
     "status": "חילופי אש ישירים שכללו ירי טילים לעבר בסיס אמריקני לצד התרעות ביטחוניות לאזרחים"
    },
    {
     "name": "החזית הימית במצר הורמוז וחופי עיראק",
     "status": "התקפות כמעט יומיומיות על מכליות וספינות בליווי ליווי צבאי אמריקני ומגעים להסדר בחסות האו\"ם"
    },
    {
     "name": "הזירה העיראקית מול המיליציות הפרו-איראניות",
     "status": "סיכול ממוקד של מפקדים איראנים ובכירי מיליציות לצד לחץ ממשלתי עיראקי לפירוק חטיבות חמושות"
    },
    {
     "name": "הציר המדיני והביטחוני ישראל - ארצות הברית",
     "status": "תיאום הדוק בין הממשל בוושינגטון להנהגה החדשה בירושלים תוך שלילת פעולה צבאית מיידית נגד איראן"
    },
    {
     "name": "הזירה הפנימית באיראן",
     "status": "כוננות ביטחונית גבוהה ופריסת צלפים ברחובות טהרן לאחר סיכול מדען טילים ומשבר כלכלי מחריף"
    }
   ],
   "events": [
    {
     "id": "IRAN-12230040-01",
     "title": "פגישת טראמפ ואיזנקוט והצהרה על היעדר תוכנית מיידית לתקיפה באיראן",
     "summary": "נשיא ארצות הברית דונלד טראמפ נפגש באחוזתו בפלורידה עם ראש ממשלת ישראל גדי איזנקוט, וציין כי אין כרגע כוונה מיידית לפעולה צבאית נגד איראן, לצד אזהרה כי תתקבל החלטה אם טהרן לא תיכנע.",
     "axis": "ארצות הברית - ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T21:06:41+00:00",
     "last_update_at": "2026-12-23T00:39:40+00:00",
     "what_is_not_verified": "מידת ההסכמה המעשית בין המנהיגים לגבי אופן הטיפול בתוכנית הגרעין האיראנית מעבר להצהרות הפומביות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261223-trump-says-no-immediate-plan-for-new-strikes-on-iran-after-meeting-eisenkot",
       "published_at": "2026-12-23T00:39:40+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1401552",
       "published_at": "2026-12-23T00:27:20+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hkmhyhobxx",
       "published_at": "2026-12-22T22:12:56+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22121504",
       "published_at": "2026-12-22T21:06:41+00:00"
      }
     ],
     "places": [
      {
       "name": "מאר-א-לאגו, פלורידה, ארצות הברית",
       "lat": 26.677,
       "lon": -80.0379
      }
     ]
    },
    {
     "id": "IRAN-12230040-02",
     "title": "תקיפת כלי טיס בלתי מאויש בעיראק ואיומי תגובה של משמרות המהפכה נגד ארצות הברית",
     "summary": "בתקיפה המיוחסת לארצות הברית על כלי רכב בדרום עיראק נהרגו אזרחים ואנשי צבא איראנים לצד מפקד בגדודי חזבאללה, ובעקבותיה איימו משמרות המהפכה של איראן בתגובה חריפה.",
     "axis": "ארצות הברית - איראן - עיראק",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T13:27:25+00:00",
     "last_update_at": "2026-12-22T22:48:26+00:00",
     "what_is_not_verified": "זהות ההרוגים המדויקת, כאשר באיראן נטען שמדובר בעולי רגל ואילו מקורות אחרים מציינים שמדובר במפקדי כוח קודס",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_a6d0c348d9751f6e",
       "url": "https://en.irna.ir/news/86357169/IRGC-Aggressor-US-will-receive-harsh-response-within-framework",
       "published_at": "2026-12-22T22:48:26+00:00"
      },
      {
       "source_id": "src_lwj",
       "source_root_id": "fh_a6d0c348d9751f6e",
       "url": "https://www.longwarjournal.org/archives/2026/12/iraq-condemns-reported-us-drone-strike-as-baghdad-increases-pressure-on-kataib-hezbollah.php",
       "published_at": "2026-12-22T20:33:24+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_a6d0c348d9751f6e",
       "url": "https://www.theguardian.com/world/2026/dec/22/iran-vows-painful-revenge-us-attack-iraq",
       "published_at": "2026-12-22T13:27:25+00:00"
      }
     ],
     "places": [
      {
       "name": "כביש בצרה-בגדאד, דרום עיראק",
       "lat": 33.1224,
       "lon": 44.3674
      }
     ]
    },
    {
     "id": "IRAN-12230040-03",
     "title": "ירי טילים בליסטיים מאיראן לעבר בסיס חיל האוויר האמריקני בכווית",
     "summary": "איראן שיגרה טילי קרקע-קרקע לעבר בסיס חיל האוויר האמריקני עלי אל-סאלם בכווית, בטענה שמדובר בתגובה להפרת המרחב האווירי שלה באזור ג'אסכ.",
     "axis": "איראן - ארצות הברית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T13:27:25+00:00",
     "last_update_at": "2026-12-22T13:27:25+00:00",
     "what_is_not_verified": "מידת הנזק והנפגעים בבסיס כתוצאה מפגיעת הטילים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/22/iran-vows-painful-revenge-us-attack-iraq",
       "published_at": "2026-12-22T13:27:25+00:00"
      }
     ],
     "places": [
      {
       "name": "בסיס חיל האוויר עלי אל-סאלם, כווית",
       "lat": 29.3498,
       "lon": 47.5202
      },
      {
       "name": "ג'אסכ, איראן",
       "lat": 25.6436,
       "lon": 57.7746
      }
     ]
    },
    {
     "id": "IRAN-12230040-04",
     "title": "התקדמות במגעים בין איראן לאו\"ם להסדרת מנגנון במצר הורמוז",
     "summary": "ראש סוכנות האו\"ם לשירותי פרויקטים נועד בטהרן עם שר החוץ האיראני עבאס עראקצ'י ודיווח על התקדמות ברורה בשיחות על מנגנון מוצע למצר הורמוז.",
     "axis": "איראן - האו\"ם - המפרץ הפרסי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T22:12:46+00:00",
     "last_update_at": "2026-12-22T22:12:46+00:00",
     "what_is_not_verified": "פרטי המנגנון המוצע ומידת הנכונות של יתר הצדדים לקבל את ההסדר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_e6c7605f643e8b2e",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/un-reports-clear-progress-hormuz-mechanism-after-tehran-talks",
       "published_at": "2026-12-22T22:12:46+00:00"
      }
     ],
     "places": [
      {
       "name": "טהרן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      },
      {
       "name": "מצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12230040-05",
     "title": "עימותים ופגיעות בכלי שיט במצר הורמוז ומול חופי עיראק",
     "summary": "נרשמת עלייה בהתקפות על כלי שיט במצר הורמוז ובסמוך לחופי עיראק, לצד פעילות אמריקנית להגנה על שיירות ימיות ומצור ימי אמריקני מתמשך.",
     "axis": "איראן - ארצות הברית - עיראק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T13:27:25+00:00",
     "last_update_at": "2026-12-22T22:03:00+00:00",
     "what_is_not_verified": "זהות הגורמים המבצעים את התקיפות מול חופי עיראק, שאינן נלקחות באחריות רשמית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612223757",
       "published_at": "2026-12-22T22:03:00+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-likely-behind-ship-attacks-iraq-maritime-experts",
       "published_at": "2026-12-22T19:40:29+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/22/iran-vows-painful-revenge-us-attack-iraq",
       "published_at": "2026-12-22T13:27:25+00:00"
      }
     ],
     "places": [
      {
       "name": "מצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12230040-06",
     "title": "איתור רכיבים טכנולוגיים אמריקניים בשברי כלי טיס בלתי מאוישים איראניים",
     "summary": "רכיבים ושבבים של חברת אנבידיה האמריקנית אותרו בשברי כטב\"מים שפגעו בבסיסי ארצות הברית במזרח התיכון, ככל הנראה באמצעות רכש בשוק השחור שמקורו בסין.",
     "axis": "ארצות הברית - איראן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T21:41:52+00:00",
     "last_update_at": "2026-12-22T21:41:52+00:00",
     "what_is_not_verified": "נתיבי ההברחה המדויקים והיקף השימוש ברכיבים אלו בכלל מערך הכטב\"מים האיראני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22121786",
       "published_at": "2026-12-22T21:41:52+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12230040-07",
     "title": "דריכות ביטחונית בטהרן בעקבות חיסול מומחה טילים בליסטיים",
     "summary": "כוחות הביטחון באיראן פרסו מקלעים וצלפים ברחובות טהרן לאחר חיסולו של חוסיין שהראבי פראהאני, מומחה בכיר לטילים וללוויינים, בפיצוץ רכב בספאדשט.",
     "axis": "ישראל - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T08:23:58+00:00",
     "last_update_at": "2026-12-22T08:23:58+00:00",
     "what_is_not_verified": "זהות הגורם המבצע שעמד מאחורי פיצוץ הרכב והחיסול בספאדשט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383966982",
       "published_at": "2026-12-22T08:23:58+00:00"
      }
     ],
     "places": [
      {
       "name": "ספאדשט, איראן",
       "lat": 35.6924,
       "lon": 50.8483
      },
      {
       "name": "טהרן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12230040-08",
     "title": "בדיקת ועדת הכנסת בנוגע לתוכנית תקיפה נגד איראן",
     "summary": "ראש הממשלה גדי איזנקוט הנחה ועדת כנסת לבדוק טענות שלפיהן ראש הממשלה לשעבר בנימין נתניהו תכנן לתקוף באיראן טרם השבעת הממשלה החדשה.",
     "axis": "ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T16:10:32+00:00",
     "last_update_at": "2026-12-22T16:10:32+00:00",
     "what_is_not_verified": "האם אכן הייתה תוכנית מבצעית מוכנה לתקיפה ומי בפועל מנע או עצר את ביצועה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/knesset-to-probe-claims-of-iran-strike",
       "published_at": "2026-12-22T16:10:32+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספר והגדרת ההרוגים בתקיפה האווירית בעיראק (עולי רגל אזרחיים לפי טענת איראן מול מפקדי כוח קודס ומיליציה לפי דיווחים אחרים)",
    "מידת הנזק והפגיעה שנגרמו בבסיס עלי אל-סאלם בכווית בעקבות ירי הטילים האיראני",
    "הגורם האחראי לחיסול מדען הטילים חוסיין שהראבי פראהאני בספאדשט",
    "הזהות המדויקת של מבצעי התקיפות הימיות מול חופי עיראק",
    "הטענות ההדדיות בין נתניהו לאיזנקוט בנוגע לביטול תקיפה ישראלית מתוכננת באיראן"
   ],
   "map": {
    "confidence": "medium",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.3508,
     "unit": "ILS",
     "change_pct": 0.78,
     "source_id": "src_ecb",
     "as_of": "2026-12-22T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ארצות הברית",
     "declared": [
      "מניעת השגת נשק גרעיני בידי איראן",
      "היעדר תוכנית מיידית לתקיפה צבאית חדשה נגד איראן",
      "הגנה על חופש השיט ואבטחת כלי שיט במפרץ"
     ],
     "inferred": [
      "שאיפה להפחתת המתיחות האזורית תוך המשך לחץ כלכלי וסיכולים ממוקדים",
      "קידום נורמליזציה אזורית עם סעודיה כמשקל נגד לציר האיראני"
     ],
     "forecast": [
      "הימנעות ממתקפה כוללת באיראן כל עוד נמשכים המגעים המדיניים ואין פגיעה המונית בכוחותיה",
      "המשך פעולות ממוקדות נגד מיליציות בעיראק במקרה של איומים על חיילים אמריקניים"
     ]
    },
    {
     "actor": "איראן",
     "declared": [
      "הטלת עונש ותגובה נחרצת וקשה נגד ארצות הברית על תקיפותיה ופגיעה באזרחיה",
      "הגנה על ריבונותה ומרחבה האווירי באזור ג'אסכ ומצר הורמוז",
      "שיתוף פעולה עם האו\"ם להסדרת מנגנון פעולה במצר הורמוז"
     ],
     "inferred": [
      "הפעלת לחץ מבוקר על נתיבי הנפט והסחר הימי כדי לכפות הקלות במצור הכלכלי",
      "שמירה על מאזן הרתעה נקודתי מול ארצות הברית בלי להיגרר לעימות רחב היקף"
     ],
     "forecast": [
      "המשך הטרדות ספינות ושיגורי טילים סמליים לעבר בסיסים אמריקניים בתגובה לסיכולים",
      "ניסיון להגיע להסכמות ימיות מוגבלות עם מנגנוני האו\"ם כדי להפחית את הלחץ הכלכלי"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "ביסוס שיתוף הפעולה האסטרטגי והתיאום עם ממשל ארצות הברית",
      "בדיקת נסיבות ההחלטות הביטחוניות והתקיפות שתוכננו בעבר באיראן"
     ],
     "inferred": [
      "התמקדות בייצוב החזיתות ובלימת התעצמות הטילים והגרעין של איראן בתיאום מלא עם וושינגטון",
      "הימנעות ממהלכים צבאיים עצמאיים נרחבים באיראן ללא גיבוי אמריקני ישיר"
     ],
     "forecast": [
      "המשך פעילות חשאית לשיבוש תוכניות הטילים והגרעין בתוך איראן",
      "הידוק התיאום המדיני עם הממשל האמריקני במטרה לשמר תמיכה ביטחונית ודיפלומטית"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/knesset-to-probe-claims-of-iran-strike",
     "accessed_at": "2026-12-23T00:40:31+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/22/iran-vows-painful-revenge-us-attack-iraq",
     "accessed_at": "2026-12-23T00:40:31+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612223757",
     "accessed_at": "2026-12-23T00:40:31+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86357169/IRGC-Aggressor-US-will-receive-harsh-response-within-framework",
     "accessed_at": "2026-12-23T00:40:31+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22121786",
     "accessed_at": "2026-12-23T00:40:31+00:00"
    },
    {
     "source_id": "src_lwj",
     "url": "https://www.longwarjournal.org/archives/2026/12/iraq-condemns-reported-us-drone-strike-as-baghdad-increases-pressure-on-kataib-hezbollah.php",
     "accessed_at": "2026-12-23T00:40:31+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1401552",
     "accessed_at": "2026-12-23T00:40:31+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-likely-behind-ship-attacks-iraq-maritime-experts",
     "accessed_at": "2026-12-23T00:40:31+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383966982",
     "accessed_at": "2026-12-23T00:40:31+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hkmhyhobxx",
     "accessed_at": "2026-12-23T00:40:31+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-22T09:30:22+00:00",
  "changes": {
   "IRAN-12230040-01": {
    "kind": "possible",
    "prev": "פגישת ראש ממשלת ישראל ונשיא ארה\"ב בנושא המערכה מול איראן",
    "score": 0.467
   },
   "IRAN-12230040-02": {
    "kind": "new"
   },
   "IRAN-12230040-03": {
    "kind": "possible",
    "prev": "משמרות המהפכה תקפו סוללת פטריוט אמריקנית בכווית",
    "score": 0.633
   },
   "IRAN-12230040-04": {
    "kind": "possible",
    "prev": "איומי הנהגת הביטחון באיראן בנקמה על הסיכולים",
    "score": 0.633
   },
   "IRAN-12230040-05": {
    "kind": "possible",
    "prev": "פיצוצי מכליות מוקשים במצר הורמוז",
    "score": 0.467
   },
   "IRAN-12230040-06": {
    "kind": "new"
   },
   "IRAN-12230040-07": {
    "kind": "possible",
    "prev": "סיכול או מות מדען כימיה בפיצוץ רכב מערבית לטהראן",
    "score": 0.4
   },
   "IRAN-12230040-08": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-23T0041__ukraine-202612230041.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-23T00:41:47+00:00",
   "window": {
    "from": "2026-12-22T00:41:47+00:00",
    "to": "2026-12-23T00:41:47+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612230041"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה מתאפיינת בלחץ התקפי מוגבר של הצבא הרוסי על ערי מפתח ותשתיות אסטרטגיות, בדגש על ניסיון לפגוע ברציפות התחבורתית בזפוריז'יה ותקיפות בבירה קייב. במקביל, כוחות אוקראינה מפעילים יכולות פגיעה חדשות בעומק באמצעות טילים בליסטיים מפיתוח מקומי וממשיכים בבלימת התקפות בגזרת פוקרובסק. ברקע מתנהלים מגעים לחילופי שבויים וסבבי שיחות נוספים, לצד מחלוקות סביב אספקת מטוסי קרב מערביים וביטחון השיט בים השחור.",
   "fronts": [
    {
     "name": "זפוריז'יה",
     "status": "תקיפות אוויריות ממוקדות על גשרים ותשתיות אזרחיות במטרה לנתק את חלקי העיר"
    },
    {
     "name": "פוקרובסק",
     "status": "קרבות עצימים לאורך קו המגע עם אבדות לכוחות התוקפים"
    },
    {
     "name": "קייב",
     "status": "פגיעות של כטב\"מים וטילים במבני מגורים ושיבושי חשמל"
    },
    {
     "name": "חרקוב (איזיום)",
     "status": "הפצצות של פצצות דואות על ריכוזי אוכלוסייה והשמדת רק\"ם"
    },
    {
     "name": "הים השחור",
     "status": "פגיעה בנתיבי שיט מסחריים ותגבור מערכי יירוט ברומניה"
    },
    {
     "name": "דונצק",
     "status": "המשך ירי הדדי ופינוי של עשרות אלפי תושבים מאזורי הלחימה"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12230041-01",
     "title": "תקיפות והרס גשרים בזפוריז'יה",
     "summary": "מתקפות רוסיות כבדות פגעו בעיר זפוריז'יה, גרמו להרוגים ולפצועים, והביאו להשבתת גשרים על נהר הדנייפרו באופן שמאיים לפצל את תפקוד העיר לשני חלקים נפרדים.",
     "axis": "זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T13:42:12+00:00",
     "last_update_at": "2026-12-22T21:33:45+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק ומידת הנזק הסופית לגשרים שונים בעיר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/22/at-least-six-killed-in-zaporizhzhia-by-russian-attacks-as-kyiv-also-hit",
       "published_at": "2026-12-22T21:33:45+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2239669",
       "published_at": "2026-12-22T20:51:53+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4198038-russian-strikes-on-zaporizhzhia-leave-six-dead-nine-injured.html",
       "published_at": "2026-12-22T20:31:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4198036-russian-fpv-drone-strike-on-zaporizhzhia-apartment-kills-55yearold-woman.html",
       "published_at": "2026-12-22T20:17:08+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/22/8068927/",
       "published_at": "2026-12-22T17:41:00+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/22/as-russia-intensifies-attacks-on-zaporizhzhia-knocking-out-bridges-across-the-dnipro-the-city-prepares-to-function-as-two-separate-halves",
       "published_at": "2026-12-22T13:42:12+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-12230041-02",
     "title": "פגיעות כטב\"מים וטילים בבירה קייב",
     "summary": "מתקפות רוסיות על מתחמי מגורים במספר רבעים בקייב הובילו לנפגעים, שריפות, ונזק למבנים ולתשתיות אנרגיה.",
     "axis": "קייב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T18:52:00+00:00",
     "last_update_at": "2026-12-22T21:20:00+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק בין המקורות השונים (הרוג אחד ו-14 פצועים מול דיווחים ראשוניים על שלושה פצועים).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/fires-blackouts-reported-across-kyiv-as-russia-strikes-ahead-of-christmas-truce/",
       "published_at": "2026-12-22T21:20:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/22/8068962/",
       "published_at": "2026-12-22T18:52:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      }
     ]
    },
    {
     "id": "UKRAINE-12230041-03",
     "title": "שימוש מבצעי ראשון בטיל בליסטי מפיתוח אוקראיני",
     "summary": "הנהגת אוקראינה הודיעה על שיגור ופגיעה מוצלחת של טיל בליסטי חדש מתוצרת מקומית לעבר מטרה צבאית רוסית.",
     "axis": "העורף הרוסי / שטח הלחימה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T19:08:18+00:00",
     "last_update_at": "2026-12-22T22:53:52+00:00",
     "what_is_not_verified": "היעד המדויק שנפגע ותוצאות הפגיעה בפועל בשטח.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50658",
       "published_at": "2026-12-22T22:53:52+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cre33wvjq8qno?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-22T21:32:03+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/videos/c9lyylzgen4xo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-22T20:04:03+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-zaporizhzhia-attacks-intensify-as-zelensky-calls-trump-for-more-air-defense/",
       "published_at": "2026-12-22T19:08:18+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12230041-04",
     "title": "קרבות עזים בגזרת פוקרובסק",
     "summary": "עשרות עימותים חמושים התרחשו לאורך קו המגע, כאשר מוקד הלחימה העיקרי נרשם בגזרת פוקרובסק עם אבדות לכוחות הרוסיים.",
     "axis": "פוקרובסק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T22:03:00+00:00",
     "last_update_at": "2026-12-22T22:03:00+00:00",
     "what_is_not_verified": "היקף הנפגעים והאבדות של שני הצדדים בפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4198042-war-update-88-clashes-along-front-line-35-russian-troops-killed-in-pokrovsk-sector.html",
       "published_at": "2026-12-22T22:03:00+00:00"
      }
     ],
     "places": [
      {
       "name": "פוקרובסק, אוקראינה",
       "lat": 48.2771,
       "lon": 37.1772
      }
     ]
    },
    {
     "id": "UKRAINE-12230041-05",
     "title": "הפצצה אווירית רוסית באיזיום",
     "summary": "פצצות דואות פגעו באזור מגורים בעיר איזיום שבמחוז חרקוב וגרמו למותו של אדם אחד ולשריפות רחבות היקף.",
     "axis": "חרקוב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T19:15:00+00:00",
     "last_update_at": "2026-12-22T19:15:00+00:00",
     "what_is_not_verified": "זהות הקורבן ומידת הפגיעה המלאה בתשתיות נוספות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/22/8068989/",
       "published_at": "2026-12-22T19:15:00+00:00"
      }
     ],
     "places": [
      {
       "name": "איזיום, אוקראינה",
       "lat": 49.1913,
       "lon": 37.2784
      }
     ]
    },
    {
     "id": "UKRAINE-12230041-06",
     "title": "הכחשה איטלקית להעברת מטוסי יורופייטר",
     "summary": "משרד ההגנה האיטלקי דחה בתוקף דיווחים בתקשורת לפיהם חבילת הסיוע הצבאי החדשה של רומא כוללת 12 מטוסי קרב מסוג יורופייטר.",
     "axis": "סיוע צבאי בין-לאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T18:41:00+00:00",
     "last_update_at": "2026-12-22T20:38:36+00:00",
     "what_is_not_verified": "הרכב חבילת הסיוע האיטלקית המדויק, המסווג לפי משרד ההגנה האיטלקי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "fh_d300d5bdd6989024",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22121053",
       "published_at": "2026-12-22T20:38:36+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_d300d5bdd6989024",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/22/8068987/",
       "published_at": "2026-12-22T18:41:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12230041-07",
     "title": "מגעים לקראת סבב שיחות משולש וחילופי שבויים",
     "summary": "דובר הקרמלין ציין כי רוסיה ואוקראינה פועלות לעריכת חילופי שבויים נוספים, וכי צפוי סבב שיחות תלת-צדדי לאחר חגיגות השנה החדשה.",
     "axis": "משא ומתן ודיפלומטיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T18:57:05+00:00",
     "last_update_at": "2026-12-22T19:13:54+00:00",
     "what_is_not_verified": "זהות הצדדים הנוספים בשיחות התלת-צדדיות ומועדי הביצוע של חילופי השבויים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2239647",
       "published_at": "2026-12-22T19:13:54+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2239641",
       "published_at": "2026-12-22T18:57:05+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12230041-08",
     "title": "העברת ציוד נאט\"ו ליירוט כטב\"מים לרומניה",
     "summary": "בעלות ברית בנאט\"ו העבירו לרומניה מערכות חסימה ויירוט כטב\"מים בעקבות תקיפות על ספינות מסחר הפועלות באזור הים השחור.",
     "axis": "הים השחור",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T15:20:44+00:00",
     "last_update_at": "2026-12-22T15:20:44+00:00",
     "what_is_not_verified": "פירוט הדגמים המדויקים של הציוד שנמסר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/22/nato-sends-drone-interception-equipment-to-romania-as-black-sea-attacks-mount",
       "published_at": "2026-12-22T15:20:44+00:00"
      }
     ],
     "places": [
      {
       "name": "סולינה, רומניה",
       "lat": 45.1558,
       "lon": 29.655
      }
     ]
    },
    {
     "id": "UKRAINE-12230041-09",
     "title": "שינויי מינויים בצמרת הדיפלומטית האוקראינית",
     "summary": "הנשיא זלנסקי מינה שגרירים חדשים לבריטניה ולארצות הברית בעקבות התפטרותו של ולרי זלוז'ני בלונדון ועזיבת השגרירה הקודמת בוושינגטון.",
     "axis": "מדיניות חוץ אוקראינית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T15:41:44+00:00",
     "last_update_at": "2026-12-22T15:41:44+00:00",
     "what_is_not_verified": "הסיבות הפוליטיות המדויקות מאחורי התפטרותו של זלוז'ני, המוזכרות מפי יועצו בלבד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/22/zelensky-names-ukraine-s-current-ambassador-to-denmark-as-replacement-for-zaluzhnyi-in-london",
       "published_at": "2026-12-22T15:41:44+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12230041-10",
     "title": "שילוב מודול ניהול מטרות דיגיטלי בצבא אוקראינה",
     "summary": "המטכ\"ל האוקראיני מטמיע את מודול טארגט-האב במערכת הלחימה דלתא במטרה לחבר גורמי מודיעין, כטב\"מים וארטילריה בסביבה דיגיטלית אחידה.",
     "axis": "טכנולוגיה צבאית ופיקוד",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T12:10:49+00:00",
     "last_update_at": "2026-12-22T12:10:49+00:00",
     "what_is_not_verified": "מידת השלמת ההטמעה בכלל הקורפוסים טרם יעד הסיום המתוכנן.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50644",
       "published_at": "2026-12-22T12:10:49+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת הדיווח האיטלקי על אספקת מטוסי יורופייטר, אשר הוכחשה רשמית על ידי רומא",
    "היקף האבדות וההרוגים המדויק בצבא הרוסי מתחילת המלחמה",
    "פרטי וטיב היעד שהותקף על ידי הטיל הבליסטי האוקראיני החדש",
    "החשד בדבר מעורבות רוסית בפיצוץ מפעל חומרי הנפץ בסרביה",
    "טענות המטכ\"ל הרוסי בדבר הגעה למבואות המידיים של זפוריז'יה"
   ],
   "map": {
    "confidence": "high",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "אירו/דולר",
     "value": 1.069,
     "unit": "USD",
     "change_pct": -0.16,
     "source_id": "src_ecb",
     "as_of": "2026-12-22T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "קיום שיחות תלת-צדדיות לאחר השנה החדשה והמשך קידום עסקאות חילופי שבויים",
      "פגיעה במטרות ובתשתיות של הצד האוקראיני כחלק מהמערכה הצבאית"
     ],
     "inferred": [
      "ביתור העיר זפוריז'יה באמצעות הרס המעברים על נהר הדנייפרו לשם שיבוש הלוגיסטיקה האוקראינית",
      "הפעלת לחץ מרבי על מרכזי אוכלוסייה לקראת הפוגות אפשריות כדי לשפר עמדות מיקוח"
     ],
     "forecast": [
      "המשך ריכוז מאמצי אש על גשרים ומתקני אנרגיה בערים סמוכות לחזית",
      "שמירה על קצב לחימה גבוה עד לבירור מסגרת השיחות הדיפלומטיות הבאה"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "השגת מערכות הגנה אווירית נוספות ומטוסי קרב מתקדמים דרך שיחות עם הממשל האמריקאי",
      "פיתוח ושימוש ביכולות ייצור נשק עצמאיות, לרבות טילים בליסטיים ארוכי טווח",
      "אי-הסכמה להסדרים ביטחוניים אירופיים כל עוד נמשכת התוקפנות הרוסית"
     ],
     "inferred": [
      "שימור רציפות השליטה האזרחית והצבאית בזפוריז'יה חרף הפגיעה במעברי הנהר",
      "ייעול ודיגיטציה של תהליך סגירת מעגלי האש בחזית המזרחית באמצעות מערכות דיגיטליות"
     ],
     "forecast": [
      "הגברת מאמצי המיגון האווירי סביב מוקדי שלד תחבורתיים ותשתיות קריטיות",
      "הרחבת השימוש בטילים בליסטיים מתוצרת עצמית לפגיעה בעומק הלוגיסטיקה הרוסית"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/videos/c9lyylzgen4xo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-23T00:41:47+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/22/at-least-six-killed-in-zaporizhzhia-by-russian-attacks-as-kyiv-also-hit",
     "accessed_at": "2026-12-23T00:41:47+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22121053",
     "accessed_at": "2026-12-23T00:41:47+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/ukraine-war-latest-zaporizhzhia-attacks-intensify-as-zelensky-calls-trump-for-more-air-defense/",
     "accessed_at": "2026-12-23T00:41:47+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/22/zelensky-names-ukraine-s-current-ambassador-to-denmark-as-replacement-for-zaluzhnyi-in-london",
     "accessed_at": "2026-12-23T00:41:47+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/22/8068987/",
     "accessed_at": "2026-12-23T00:41:47+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2239641",
     "accessed_at": "2026-12-23T00:41:47+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50644",
     "accessed_at": "2026-12-23T00:41:47+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4198042-war-update-88-clashes-along-front-line-35-russian-troops-killed-in-pokrovsk-sector.html",
     "accessed_at": "2026-12-23T00:41:47+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-22T09:42:49+00:00",
  "changes": {
   "UKRAINE-12230041-01": {
    "kind": "new"
   },
   "UKRAINE-12230041-02": {
    "kind": "possible",
    "prev": "מתקפת כטב\"מים וטילים רוסית נרחבת על יעדים ותשתיות באוקראינה",
    "score": 0.467
   },
   "UKRAINE-12230041-03": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "תיעוד שימוש רוסי ראשון בטיל השיוט הקטן פילין",
    "score": 0.65
   },
   "UKRAINE-12230041-04": {
    "kind": "new"
   },
   "UKRAINE-12230041-05": {
    "kind": "new"
   },
   "UKRAINE-12230041-06": {
    "kind": "new"
   },
   "UKRAINE-12230041-07": {
    "kind": "new"
   },
   "UKRAINE-12230041-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "הצבת מערכות הגנה נגד כטב\"מים של נאט\"ו בשטח רומניה",
    "score": 0.65
   },
   "UKRAINE-12230041-09": {
    "kind": "new"
   },
   "UKRAINE-12230041-10": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-22T1140__north-202612221140.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-22T11:40:37+00:00",
   "window": {
    "from": "2026-12-21T11:40:37+00:00",
    "to": "2026-12-22T11:40:37+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612221140"
   },
   "summary": "בזירה הצפונית מתעצם המתח הפוליטי והביטחוני בתוך לבנון, כאשר חיזבאללה מפעיל לחץ עממי נרחב נגד ממשלת לבנון והמערכת המשפטית בדרישה להגן על נשקו, בעוד גורמים שיעיים אחרים כדוגמת אמל אינם מיישרים קו עם המחאות. במקביל, סיום מנדט יוניפיל הקרב יוצר דריכות בינלאומית המובילה ליוזמות צרפתיות להקמת כוח חלופי, לצד דרישות מלבנון ומסוריה לנסיגת ישראל מדרום לבנון ומדרום סוריה. בחזית הדיפלומטית-אזורית, ישראל מהדקת קשרים עם קפריסין ויוון בתגובה למדיניות טורקיה ונוכחותה האזורית, בשעה שסוריה מתמקדת בשיקום תשתיות ודרישה להסרת סנקציות.",
   "fronts": [
    {
     "name": "דרום לבנון / גבול ישראל-לבנון",
     "status": "פעילות צבאית ישראלית נמשכת, לחץ בינלאומי לנסיגה לקראת סיום מנדט כוח יוניפיל"
    },
    {
     "name": "פנים לבנון (ביירות)",
     "status": "הפגנות המוניות של חיזבאללה נגד הממשלה והמערכת המשפטית, חיכוכי רחוב ומעצרי בכירים לשעבר"
    },
    {
     "name": "דרום סוריה",
     "status": "דרישה של הממשל הסורי לחזרה להסכמי 1974 ונסיגת ישראל"
    },
    {
     "name": "ישראל - טורקיה והמזרח הים-תיכוני",
     "status": "מתיחות מול טורקיה והידוק הברית הישראלית עם קפריסין ויוון"
    }
   ],
   "events": [
    {
     "id": "NORTH-12221140-01",
     "title": "הפגנת ענק של תומכי חיזבאללה בביירות ועימות עם כוחות הביטחון",
     "summary": "המוני מפגינים תומכי חיזבאללה ובעלי בריתם התכנסו במרכז ביירות במחאה על החלטות הממשלה נגד נשק הארגון. באזור קסקס נרשם עימות נקודתי עם כוחות הביטחון שכלל ירי לפיזור, ובהמשך נטען כי אחד המפגינים נהרג.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T12:02:30+00:00",
     "last_update_at": "2026-12-22T10:50:07+00:00",
     "what_is_not_verified": "המספר המדויק של המפגינים אינו מאומת ונע בין עשרות אלפים ליותר ממאתיים אלף; נסיבות הפגיעה במפגין אינן מאומתות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/166097/",
       "published_at": "2026-12-22T10:50:07+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "or_unknown_origin",
       "url": "https://israel-alma.org/hezbollah-demonstration-in-riad-al-solh-square/",
       "published_at": "2026-12-21T12:02:30+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-12221140-02",
     "title": "אזהרות חברי פרלמנט מחיזבאללה לממשלת לבנון על רקע משאית הנשק והמחאות",
     "summary": "חברי סיעת חיזבאללה בפרלמנט הלבנוני, חסן עז א-דין וחסן פדלאללה, הצהירו כי המחאה תימשך ותסלים אם הממשלה לא תחזור בה מהחלטותיה, גינו פוליטיזציה בפרקליטות בעניין משאית הנשק, ודרשו לחקור תקיפת מפגינים.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T10:50:07+00:00",
     "last_update_at": "2026-12-22T11:07:57+00:00",
     "what_is_not_verified": "הטענה בדבר התערבות ישירה של מחלקת המדינה האמריקאית בהנחיות לשר המשפטים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/166112/",
       "published_at": "2026-12-22T11:07:57+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/166097/",
       "published_at": "2026-12-22T10:50:07+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-12221140-03",
     "title": "ביקור נשיא צרפת עמנואל מקרון בלבנון וקריאה להקמת כוח רב-לאומי חדש",
     "summary": "נשיא צרפת מקרון ביקר אצל חיילי יוניפיל הצרפתים בלבנון לקראת תחילת נסיגת כוח האו\"ם בסוף דצמבר, הציע להציב כוח רב-לאומי חדש וקרא לישראל לסגת משטחי דרום לבנון.",
     "axis": "לבנון / יחסי חוץ",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T16:13:33+00:00",
     "last_update_at": "2026-12-22T09:25:38+00:00",
     "what_is_not_verified": "מבנה הכוח הרב-לאומי המוצע והסכמת הצדדים לקבלתו אינם מפורטים או מאומתים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_france24",
       "url": "https://www.france24.com/en/emmanuel-macron-visits-french-troops-in-lebanon",
       "published_at": "2026-12-22T09:25:38+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_france24",
       "url": "https://t.me/abualiexpress/135702",
       "published_at": "2026-12-22T09:02:12+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_france24",
       "url": "https://t.me/abualiexpress/135685",
       "published_at": "2026-12-21T19:17:36+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_france24",
       "url": "https://www.france24.com/en/middle-east/20261221-macron-in-lebanon-calls-for-new-international-force-for-southern-lebanon",
       "published_at": "2026-12-21T16:13:33+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום לבנון, לבנון",
       "lat": 33.2481,
       "lon": 35.5119
      }
     ]
    },
    {
     "id": "NORTH-12221140-04",
     "title": "התרעת האו\"ם מפני ואקום ביטחוני בעקבות סיום מנדט יוניפיל בדרום לבנון",
     "summary": "תת-מזכיר האו\"ם למבצעי שלום התריע כי קיים חשש ממשי מוואקום ביטחוני בדרום לבנון עם תום מנדט כוח יוניפיל ונסיגתו ההדרגתית.",
     "axis": "לבנון",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T20:46:28+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T20:46:28+00:00",
     "last_update_at": "2026-12-21T20:46:28+00:00",
     "what_is_not_verified": "קיומו של מנגנון בינלאומי חלופי מוסכם למניעת ההידרדרות הביטחונית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/un-official-says-lebanon-needs-international-support-unifil-mandate-set-end",
       "published_at": "2026-12-21T20:46:28+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום לבנון, לבנון",
       "lat": 33.2481,
       "lon": 35.5119
      }
     ]
    },
    {
     "id": "NORTH-12221140-05",
     "title": "הוצאת צווי מעצר ובכירים לשעבר נעצרו בחקירת הפיצוץ בנמל ביירות",
     "summary": "השופט החוקר טארק ביטאר הוציא צווי מעצר חדשים בפרשת הפיצוץ בנמל ביירות משנת 2020, והרשויות עצרו בכירים ביטחוניים וצבאיים לשעבר, בהם מפקד צבא לבנון לשעבר ז'אן קהווג'י.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T09:50:55+00:00",
     "last_update_at": "2026-12-22T09:26:53+00:00",
     "what_is_not_verified": "האם כל שלושים הבכירים שזומנו אכן יתייצבו לחקירה.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_france24",
       "url": "https://www.france24.com/en/prominent-arrests-over-2020-beirut-blast",
       "published_at": "2026-12-22T09:26:53+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_france24",
       "url": "https://www.bbc.co.uk/news/articles/cvlyy8xxzl5po?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-21T17:38:19+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_france24",
       "url": "https://t.me/abualiexpress/135662",
       "published_at": "2026-12-21T14:59:01+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_france24",
       "url": "https://www.france24.com/en/middle-east/20261221-lebanon-arrests-ex-army-chief-three-senior-officials-over-2020-beirut-port-blast",
       "published_at": "2026-12-21T09:50:55+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-12221140-06",
     "title": "פתיחה מחודשת של מעבר הגבול אל-ערידה בין סוריה ללבנון",
     "summary": "מעבר הגבול אל-ערידה שבין סוריה ללבנון נפתח מחדש לתנועה מלאה לאחר ששוקם הגשר על נהר א-נהר אל-כביר שקרס בעקבות שיטפונות, ובכך חזרו כל חמשת המעברים בין המדינות לפעילות.",
     "axis": "סוריה - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T19:46:34+00:00",
     "last_update_at": "2026-12-21T19:46:34+00:00",
     "what_is_not_verified": "היקף הגידול המדויק בתנועת הסחר מאז הפתיחה המחודשת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/what-the-reopening-of-the-al-arida-border-crossing-means-for-syria-lebanon-travel-and-trade/",
       "published_at": "2026-12-21T19:46:34+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12221140-07",
     "title": "דרישה סורית לנסיגת ישראל מדרום סוריה וחזרה להסכם הפרדת הכוחות",
     "summary": "שר החוץ הסורי קיים פגישה עם שר החוץ של אסטוניה בדמשק, דרש מישראל לחזור להסכם הפרדת הכוחות מ-1974 ולסגת משטחים שכבשה בדרום סוריה, והודיע על פתיחת קונסוליית כבוד אסטונית.",
     "axis": "סוריה / מדיני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T18:31:17+00:00",
     "last_update_at": "2026-12-21T18:31:17+00:00",
     "what_is_not_verified": "עמדת ישראל הרשמית בנוגע לדרישה זו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/eu-support-economic-ties-lead-syria-estonia-talks/",
       "published_at": "2026-12-21T18:31:17+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    },
    {
     "id": "NORTH-12221140-08",
     "title": "הצהרת שר החוץ הישראלי על חיזוק הברית עם יוון וקפריסין ברקע איומי טורקיה",
     "summary": "שר החוץ יאיר לפיד נפגש עם מקבילו הקפריסאי, הדגיש את החשיבות של הברית המשולשת עם יוון וקפריסין מול מי שאינם מכבדים גבולות ביבשה ובים, ברמיזה לפעולותיה ומדיניותה של טורקיה.",
     "axis": "ישראל - טורקיה / אזורי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T21:22:18+00:00",
     "last_update_at": "2026-12-21T21:22:18+00:00",
     "what_is_not_verified": "תגובה רשמית של טורקיה להצהרות אלו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/new-israel-fm-backs-cyprus-greece-pact-amid-turkey-tension",
       "published_at": "2026-12-21T21:22:18+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12221140-09",
     "title": "האיחוד האירופי הותיר את סוריה ברשימת המדינות בסיכון גבוה",
     "summary": "הנציבות האירופית הודיעה בעדכון תקופתי על השארתה של סוריה ברשימת המדינות בעלות סיכון גבוה להלבנת הון ומימון טרור.",
     "axis": "סוריה / יחסי חוץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T22:31:50+00:00",
     "last_update_at": "2026-12-21T22:31:50+00:00",
     "what_is_not_verified": "השפעת ההחלטה על עסקאות בנקאיות פעילות בזמן אמת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/eu-keeps-syria-on-its-list-of-high-risk-countries/",
       "published_at": "2026-12-21T22:31:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12221140-10",
     "title": "שיקום תחנת שאיבת המים בג'ובר במימון יפני וסיוע יוניסף",
     "summary": "רשות המים של ריף דמשק השלימה עבודות שיקום בתחנת המים בג'ובר, המספקת מי שתייה לערים באזור ע'וטה המזרחית וחלקי דמשק, בסיוע יוניסף ומימון ממשלת יפן.",
     "axis": "סוריה / פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T15:51:13+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T15:51:13+00:00",
     "last_update_at": "2026-12-21T15:51:13+00:00",
     "what_is_not_verified": "האם התפוקה הגיעה למקסימום המתוכנן (24,000 מטר מעוקב ליום).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/12-wells-in-jobar-supply-water-to-nine-towns-east-of-damascus/",
       "published_at": "2026-12-21T15:51:13+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'ובר, סוריה",
       "lat": 33.5278,
       "lon": 36.3342
      },
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    },
    {
     "id": "NORTH-12221140-11",
     "title": "נחיתת משלוח אמצעי לחימה וציוד צבאי בנמלי אשדוד וחיפה",
     "summary": "משרד הביטחון הודיע כי שתי אוניות מטען פרקו מעל 3,700 טונות של חימוש, כלי רכב טקטיים, משאיות וציוד צבאי בנמלי אשדוד וחיפה לתמיכה בצה\"ל.",
     "axis": "ישראל / מערך ביטחוני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T13:02:59+00:00",
     "last_update_at": "2026-12-21T13:02:59+00:00",
     "what_is_not_verified": "ייעוד החימוש הספציפי בין הגזרות השונות (לבנון, עזה או איראן).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "fh_d2685a3108916ca5",
       "url": "https://www.walla.co.il/news/military/383967046",
       "published_at": "2026-12-21T13:02:59+00:00"
      }
     ],
     "places": [
      {
       "name": "חיפה, ישראל",
       "lat": 32.8191,
       "lon": 34.9984
      },
      {
       "name": "אשדוד, ישראל",
       "lat": 31.7977,
       "lon": 34.653
      }
     ]
    }
   ],
   "not_verified": [
    "היקף המשתתפים המדויק בהפגנות חיזבאללה בביירות (קיימים פערים בין עשרות אלפים למאות אלפים)",
    "נסיבות הריגתו או פגיעתו של המפגין באירועי יום ראשון בביירות",
    "טענות חיזבאללה על התערבות ישירה של גורמי ממשל אמריקאים במערכת המשפט הלבנונית",
    "היתכנות ומבנה הכוח הרב-לאומי שצרפת מציעה לפרוס במקום יוניפיל בדרום לבנון"
   ],
   "map": {
    "confidence": "medium",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.325,
     "unit": "ILS",
     "change_pct": 0.23,
     "source_id": "src_ecb",
     "as_of": "2026-12-21T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חיזבאללה",
     "declared": [
      "הגנה על זכות ההתנגדות ונשקה, וביטול החלטות ממשלת לבנון הנוגעות למשאיות הנשק ולהעמדה לדין",
      "דרישה לחקירת הפגיעה במפגינים בביירות ומיצוי הדין עם המעורבים"
     ],
     "inferred": [
      "שימור הלגיטימציה העממית והפוליטית של הארגון בלבנון על רקע ביקורת וריחוק מצידה של תנועת אמל",
      "בלימת ניסיונות ממשלתיים ומשפטיים לצמצם את חופש הפעולה הצבאי שלו"
     ],
     "forecast": [
      "המשך גיוס הרחוב והסלמת הצעדים העממיים בביירות ובבקאע עד לקבלת ערבויות מהרשויות בלבנון"
     ]
    },
    {
     "actor": "סוריה",
     "declared": [
      "דרישה לנסיגת ישראל מהשטחים שכבשה בדרום המדינה וחזרה להסכם הפרדת הכוחות מ-1974",
      "הסרת הסנקציות האירופיות ושיקום היחסים הדיפלומטיים והכלכליים עם מדינות אירופה"
     ],
     "inferred": [
      "מיקוד בשיקום תשתיות פנים וייצוב השלטון לאחר שנות המלחמה",
      "הרחבת ההכרה הבינלאומית והדיפלומטית בממשל לצורך משיכת השקעות וסיוע לשיקום"
     ],
     "forecast": [
      "המשך פעילות דיפלומטית מול האיחוד האירופי וארגונים בינלאומיים לשיקום התשתיות ולדחיקת ישראל מהגבול בדרום"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "חיזוק הבריתות האזוריות עם יוון וקפריסין מול מי שאינם מכבדים גבולות (ברמיזה לטורקיה)"
     ],
     "inferred": [
      "שמירה על חופש פעולה ביטחוני בגזרות הצפוניות והצטיידות נרחבת בחימוש וציוד לחימה",
      "מניעת התבססות צבאית טורקית או שיקומם של כוחות עוינים בסוריה ובלבנון"
     ],
     "forecast": [
      "המשך לחץ צבאי ומודיעיני לאורך הגבולות בצפון לצד מאמצים דיפלומטיים לבלימת השפעתה של טורקיה"
     ]
    },
    {
     "actor": "צרפת",
     "declared": [
      "תמיכה בריבונות לבנון, קריאה לנסיגת כוחות ישראל מדרום המדינה והצבת כוח רב-לאומי במקום יוניפיל"
     ],
     "inferred": [
      "מניעת ואקום ביטחוני בגבול ישראל-לבנון שעלול להוביל להסלמה רחבה לאחר עזיבת כוחות האו\"ם",
      "שימור מעמדה המדיני של צרפת כגורם מתווך ומשפיע בזירה הלבנונית"
     ],
     "forecast": [
      "ניסיונות לגבש קואליציה של מדינות שיתרמו כוחות למשימה חלופית בדרום לבנון בטרם יפוג מנדט יוניפיל"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/hezbollah-demonstration-in-riad-al-solh-square/",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/166097/",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/un-official-says-lebanon-needs-international-support-unifil-mandate-set-end",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cvlyy8xxzl5po?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/12-wells-in-jobar-supply-water-to-nine-towns-east-of-damascus/",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261221-lebanon-arrests-ex-army-chief-three-senior-officials-over-2020-beirut-port-blast",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/new-israel-fm-backs-cyprus-greece-pact-amid-turkey-tension",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135662",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383967046",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-21T20:16:41+00:00",
  "changes": {
   "NORTH-12221140-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנת ענק של חזבאללה בביירות ועימותים עם כוחות הביטחון",
    "score": 1.0
   },
   "NORTH-12221140-02": {
    "kind": "new"
   },
   "NORTH-12221140-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "ביקור נשיא צרפת מקרון בדרום לבנון וקריאה לכוח רב-לאומי",
    "score": 1.0
   },
   "NORTH-12221140-04": {
    "kind": "new"
   },
   "NORTH-12221140-05": {
    "kind": "new"
   },
   "NORTH-12221140-06": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "פתיחה מחדש של מעבר הגבול אל-ערידה בין סוריה ללבנון",
    "score": 1.0
   },
   "NORTH-12221140-07": {
    "kind": "new"
   },
   "NORTH-12221140-08": {
    "kind": "new"
   },
   "NORTH-12221140-09": {
    "kind": "new"
   },
   "NORTH-12221140-10": {
    "kind": "new"
   },
   "NORTH-12221140-11": {
    "kind": "new"
   }
  }
 }
};
