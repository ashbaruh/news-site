/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-29T1000__yemen-202612291000.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-29T10:00:34+00:00",
   "window": {
    "from": "2026-12-28T10:00:34+00:00",
    "to": "2026-12-29T10:00:34+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612291000"
   },
   "summary": "העימות הצבאי בין סעודיה לחות'ים התלקח מחדש בעוצמה גבוהה, כאשר סעודיה מנחיתה תקיפות אוויריות נרחבות בצנעא ובמחוזות נוספים, והחות'ים מגיבים בפגיעה בתשתיות קריטיות בתוך שטח הממלכה. במקביל, נמשכים קרבות עזים בתוך תימן עצמה, במיוחד במחוז תעז, בין כוחות הממשלה המוכרת לבין המיליציה החות'ית. החיכוך הביטחוני משפיע קשות על האוכלוסייה האזרחית ומשבש את שגרת החיים והחינוך בערים הגדולות.",
   "fronts": [
    {
     "name": "חזית תימן – סעודיה",
     "status": "הסלמה חריפה הכוללת תקיפות אוויריות סעודיות נרחבות ותקיפות תגמול חות'יות על תשתיות בסעודיה"
    },
    {
     "name": "חזית פנים-תימנית (תעז)",
     "status": "לחימה קרקעית פעילה ומתמשכת בין צבא ממשלת תימן לכוחות החות'יים"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12291000-01",
     "title": "גל תקיפות אוויריות וטיליות של סעודיה ברחבי תימן",
     "summary": "סעודיה ביצעה מאות תקיפות מהאוויר ושיגורי טילים לעבר צנעא ומחוזות נוספים בהם תעז, לחג ומאריב, תוך פגיעה באזורים מאוכלסים ונפגעים בקרב אזרחים.",
     "axis": "סעודיה – חות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-28T17:33:00+00:00",
     "last_update_at": "2026-12-29T09:00:29+00:00",
     "what_is_not_verified": "מספר התקיפות המדויק (נטען 204) ומספר הנפגעים לא אומתו על ידי גורם בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-attacks-targeted-civilians-killed-children-yemen-houthis-say",
       "published_at": "2026-12-28T17:33:00+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/middle-east-eye-picks-year-2026",
       "published_at": "2026-12-29T09:00:29+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/features/2026/12/29/children-in-yemens-sanaa-live-in-fear-of-going-to-school?traffic_source=rss",
       "published_at": "2026-12-29T07:42:50+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      },
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      },
      {
       "name": "מאריב, תימן",
       "lat": 15.4579,
       "lon": 45.323
      }
     ]
    },
    {
     "id": "YEMEN-12291000-02",
     "title": "חדירת מערכות ההגנה ותקיפת תשתיות סעודיות על ידי החות'ים",
     "summary": "החות'ים הצליחו לחדור את מערכי ההגנה הסעודיים ולפגוע בשדות תעופה, מתקני נפט, גורדי שחקים ותשתיות אסטרטגיות בממלכה.",
     "axis": "חות'ים – סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T09:00:29+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T09:00:29+00:00",
     "last_update_at": "2026-12-29T09:00:29+00:00",
     "what_is_not_verified": "היקף הנזק המדויק באתרי התשתית בסעודיה ומועדי הפגיעות המדויקים אינם מפורטים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/middle-east-eye-picks-year-2026",
       "published_at": "2026-12-29T09:00:29+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12291000-03",
     "title": "הסלמת הלחימה במחוז תעז ומות מפקד בכיר של ממשלת תימן",
     "summary": "עימותים עזים מתנהלים במחוז תעז שבהם נהרג מפקד בכיר בצבא ממשלת תימן המוכרת, לצד פעולות שבהן נפגעו מאות אנשי המיליציה החות'ית.",
     "axis": "ממשלת תימן – חות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-28T17:13:43+00:00",
     "last_update_at": "2026-12-29T07:25:55+00:00",
     "what_is_not_verified": "המספר הכולל של אבדות החות'ים המדווח על ידי צבא תימן לא אומת על ידי מקור עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_a975e5d9a0189936",
       "url": "https://www.newarab.com/news/after-us-strikes-cuba-iran-says-trump-threat-global-peace",
       "published_at": "2026-12-29T07:25:55+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_a975e5d9a0189936",
       "url": "https://www.sabanew.net/viewstory/158516",
       "published_at": "2026-12-28T17:13:43+00:00"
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
     "id": "YEMEN-12291000-04",
     "title": "תיעוד הוצאות להורג ומקרי רצח מצד המיליציה החות'ית",
     "summary": "ארגון אזרחי תיעד מקרים של הרג והוצאות להורג בשטח שבוצעו בידי כוחות חות'יים נגד עשרות קורבנות.",
     "axis": "פנים-תימני",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T09:34:05+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T09:34:05+00:00",
     "last_update_at": "2026-12-29T09:34:05+00:00",
     "what_is_not_verified": "זהות הקורבנות ופרטי האירועים שבהם נהרגו לא פורטו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158530",
       "published_at": "2026-12-29T09:34:05+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת החות'ים על 204 תקיפות סעודיות ביממה אחת",
    "היקף האבדות המדויק בקרב פעילי החות'ים במחוז תעז",
    "פרטי הפגיעות בתשתיות הנפט ושדות התעופה בסעודיה"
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
     "value": 3.3249,
     "unit": "ILS",
     "change_pct": 0.67,
     "source_id": "src_ecb",
     "as_of": "2026-12-28T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "התנועה החות'ית (אנצאר אללה)",
     "declared": [
      "תגובה והרתעה מול התקיפות האוויריות של הקואליציה הסעודית"
     ],
     "inferred": [
      "שימור השליטה בצפון תימן ובצנעא תוך גביית מחיר כלכלי ותשתיתי מסעודיה",
      "הרחבת האחיזה הקרקעית במחוזות שבמחלוקת כמו תעז ומאריב"
     ],
     "forecast": [
      "המשך ניסיונות שיגור כטב\"מים וטילים לעבר מטרות בעומק שטח סעודיה"
     ]
    },
    {
     "actor": "סעודיה",
     "declared": [],
     "inferred": [
      "החלשת היכולות הצבאיות של החות'ים והגנה על ערי הממלכה ומתקני הנפט",
      "הפעלת לחץ צבאי כבד באזורי השליטה החות'יים כדי לכפות עצירת מתקפות"
     ],
     "forecast": [
      "המשך גיחות הפצצה אוויריות אינטנסיביות מבסיסים בדרום הממלכה לעבר מטרות בצפון תימן"
     ]
    },
    {
     "actor": "ממשלת תימן המוכרת בינלאומית",
     "declared": [
      "המשך המערכה הצבאית נגד החות'ים ופגיעה בריכוזי כוחותיהם"
     ],
     "inferred": [
      "בלימת התקדמות החות'ים במחוז תעז והשבת שטחים לשליטת הממשלה"
     ],
     "forecast": [
      "המשך קרבות שחיקה מקומיים במוקדי החיכוך המרכזיים ללא הכרעה מהירה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/features/2026/12/29/children-in-yemens-sanaa-live-in-fear-of-going-to-school?traffic_source=rss",
     "accessed_at": "2026-12-29T10:00:34+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/news/middle-east-eye-picks-year-2026",
     "accessed_at": "2026-12-29T10:00:34+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/after-us-strikes-cuba-iran-says-trump-threat-global-peace",
     "accessed_at": "2026-12-29T10:00:34+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158530",
     "accessed_at": "2026-12-29T10:00:34+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-28T21:21:02+00:00",
  "changes": {
   "YEMEN-12291000-01": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "דיווח של החות'ים על תקיפות אוויריות סעודיות נרחבות",
    "score": 1.0
   },
   "YEMEN-12291000-02": {
    "kind": "possible",
    "prev": "יירוט כלי טיס בלתי מאוישים של החות'ים בידי סעודיה",
    "score": 0.467
   },
   "YEMEN-12291000-03": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "דיווח צבא תימן על פגיעה במאות פעילי חות'ים בתעז",
    "score": 1.0
   },
   "YEMEN-12291000-04": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-29T0958__iran-202612290958.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-29T09:58:28+00:00",
   "window": {
    "from": "2026-12-28T09:58:28+00:00",
    "to": "2026-12-29T09:58:28+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612290958"
   },
   "summary": "המערכה בין איראן לבין ארצות הברית וישראל מתאפיינת בלחץ ימי מתמשך, מצור כלכלי ותקריות פגיעה בכלי שיט במצר הורמוז. טהראן מסרבת לנהל שיחות ישירות עם וושינגטון כל עוד מוטלות עליה סנקציות ומצור, ומגבה תגובה צבאית של שלוחותיה נגד ישראל. במקביל, ארצות הברית מגבירת לחץ בינלאומי להרחבת נוכחות בעלות בריתה בזירה הימית.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ הפרסי",
     "status": "פגיעות חוזרות במכליות נפט לצד מצור ימי אמריקאי והרחבת נוכחות בינלאומית"
    },
    {
     "name": "העימות המדיני איראן - ארצות הברית",
     "status": "מבוי סתום במגעים, הצבת תנאים מוקדמים של הסרת סנקציות והאשמות הדדיות"
    },
    {
     "name": "הציר מול ישראל ושלוחות איראן",
     "status": "מתיחות צבאית על רקע סיכולים ממוקדים ואיומי תגובה מצד חזבאללה וטהראן"
    }
   ],
   "events": [
    {
     "id": "IRAN-12290958-01",
     "title": "פגיעות במכליות נפט וכלי שיט במצר הורמוז",
     "summary": "מספר מכליות נפגעו מעצמים או קליעים לא מזוהים ליד עומאן, כולל מכלית גז קטארית, ומשמרות המהפכה דיווחו על דליקות בשלוש מכליות שלטענתם נעו בנתיבים לא מורשים.",
     "axis": "מצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-28T17:04:56+00:00",
     "last_update_at": "2026-12-29T07:29:48+00:00",
     "what_is_not_verified": "זהות המשגרים של העצמים או טיב הקליעים שפגעו בכלי השיט לא אומתה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86362238/Three-oil-tankers-explode-west-of-Strait-of-Hormuz-North-of",
       "published_at": "2026-12-29T07:29:48+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/29/qatari-gas-carrier-struck-by-unidentified-objects-in-strait-of-hormuz?traffic_source=rss",
       "published_at": "2026-12-29T06:37:58+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/tanker-hit-unknown-projectile-hormuz-ukmto",
       "published_at": "2026-12-28T21:55:56+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/ukmto-tanker-struck-unknown-projectile-hormuz",
       "published_at": "2026-12-28T17:04:56+00:00"
      }
     ],
     "places": [
      {
       "name": "ח'סב, עומאן",
       "lat": 26.1841,
       "lon": 56.247
      },
      {
       "name": "כומזאר, עומאן",
       "lat": 26.3383,
       "lon": 56.4099
      }
     ]
    },
    {
     "id": "IRAN-12290958-02",
     "title": "הצבת תנאים איראניים למשא ומתן עם ארצות הברית",
     "summary": "דובר משרד החוץ של איראן הבהיר כי לא יתקיים משא ומתן מול ארצות הברית ללא הסרת הסנקציות וסיום המצור הימי האמריקאי.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T04:46:29+00:00",
     "last_update_at": "2026-12-29T04:46:29+00:00",
     "what_is_not_verified": "האם הועברו מסרים נוספים בערוצים חשאיים מעבר להצהרה הפומבית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-says-no-talks-us-unless-sanctions-lifted-naval-blockade-ended",
       "published_at": "2026-12-29T04:46:29+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12290958-03",
     "title": "מצור ימי אמריקאי על מכליות נפט איראניות",
     "summary": "עשרות מכליות המובילות נפט גולמי ומוצרי אנרגיה איראניים נותרו מרותקות מול חופי המדינה תחת פיקוח מצור ימי אמריקאי.",
     "axis": "המפרץ הפרסי",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T01:41:29+00:00",
     "last_update_at": "2026-12-29T01:41:29+00:00",
     "what_is_not_verified": "המספר המדויק של המכליות המרותקות בפועל נמסר מגוף מחקר ולא מגורם רשמי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612298442",
       "published_at": "2026-12-29T01:41:29+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12290958-04",
     "title": "הצהרות טראמפ על הלחימה והשליטה בנתיבי הנפט",
     "summary": "נשיא ארצות הברית טען כי ארצו שולטת לחלוטין במצר הורמוז, מפיקה נפט רב יותר מבעבר ואינה מנהלת לחימה פעילה עם איראן בחודשים האחרונים.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T15:46:59+00:00",
     "last_update_at": "2026-12-28T15:46:59+00:00",
     "what_is_not_verified": "מידת השליטה המוחלטת של ארצות הברית במצר אינה מאומתת נוכח הפגיעות בכלי שיט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-describes-iran-shell-country",
       "published_at": "2026-12-28T15:46:59+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12290958-05",
     "title": "תגובת משמרות המהפכה להצהרות הממשל האמריקאי",
     "summary": "דובר משמרות המהפכה דחה את דברי נשיא ארצות הברית וטען כי כלי שיט וכטב\"מים נפגעים, מחירי הנפט מאמירים ומכליות עולות באש.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T18:15:18+00:00",
     "last_update_at": "2026-12-28T18:15:18+00:00",
     "what_is_not_verified": "היקף הפגיעות המדויק בכוחות אמריקאיים הנטען בדברי הדובר לא אומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_c4a0c80f3a6eba45",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-trump-lost-touch-reality",
       "published_at": "2026-12-28T18:15:18+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12290958-06",
     "title": "התרחבות הפריסה הימית של דרום קוריאה בקרבת מצר הורמוז",
     "summary": "הפרלמנט בסיאול אישר להאריך ולהרחיב את אזור הפעילות של הכוח הימי לאזור דרום עומאן בעקבות לחץ אמריקאי להשתתף במערכה מול איראן.",
     "axis": "מצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T07:46:32+00:00",
     "last_update_at": "2026-12-29T07:46:32+00:00",
     "what_is_not_verified": "מועד הכניסה המעשי של הכוח הימי לאזור המורחב לא צוין.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/south-korean-parliament-approves-expanded-naval-mission-near-hormuz",
       "published_at": "2026-12-29T07:46:32+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12290958-07",
     "title": "התייחסות יו\"ר הפרלמנט האיראני לחיסול בכיר בחזבאללה",
     "summary": "יו\"ר הפרלמנט של איראן הכריז כי לחזבאללה יש זכות מלאה להגיב באופן מרתיע על חיסול דמות בכירה בארגון בידי ישראל.",
     "axis": "איראן - ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T06:47:01+00:00",
     "last_update_at": "2026-12-29T06:47:01+00:00",
     "what_is_not_verified": "פרטי הפעולה הישראלית שהביאה לחיסול לא נמסרו במקור.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136087",
       "published_at": "2026-12-29T06:47:01+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12290958-08",
     "title": "התכנסות דיפלומטית סביב הצעת שיחות אמריקאית שהודלפה",
     "summary": "באיראן הגדירו מכתב אמריקאי שדלף ובו הצעה למשא ומתן ישיר כתעמולה שמטרתה להכשיר קרקע לתקיפה צבאית נוספת.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T17:16:46+00:00",
     "last_update_at": "2026-12-28T17:16:46+00:00",
     "what_is_not_verified": "ערוצי העברת המכתב המדויקים ותוכנו המלא אינם מאומתים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/28/iran-dismisses-us-proposal-of-direct-talks",
       "published_at": "2026-12-28T17:16:46+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "סוג ומקור הקליעים או העצמים שפגעו במכליות במצר הורמוז",
    "מספרן המדויק של המכליות האיראניות המרותקות תחת המצור",
    "טענת איראן על פגיעה ממשית בכלי שיט צבאיים של ארצות הברית",
    "טענות על פגיעה באקדמאים ואוניברסיטאות באיראן במסגרת העימות"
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
     "value": 3.3249,
     "unit": "ILS",
     "change_pct": 0.67,
     "source_id": "src_ecb",
     "as_of": "2026-12-28T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "הסרת העיצומים הכלכליים של ארצות הברית",
      "סיום המצור הימי האמריקאי כתנאי לפתיחת שיחות",
      "מימוש זכות התגובה של בעלות בריתה באזור נגד ישראל"
     ],
     "inferred": [
      "הפעלת לחץ בנתיבי הסחר הימי כדי לייקר מחירי נפט ולשבור את המצור",
      "שמירה על הנהגת המשטר והישרדות כלכלית מול לחצים גוברים"
     ],
     "forecast": [
      "המשך שיבוש מכוון של תנועת מכליות סביב מצר הורמוז",
      "הימנעות ממשא ומתן רשמי ללא הקלות כלכליות מוחשיות"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "שמירה על חופש השיט ומעבר פתוח של נפט במצר הורמוז",
      "חתירה למשא ומתן ישיר עם ההנהגה בטהראן",
      "פתרון סופי של העימותים המתמשכים מול איראן"
     ],
     "inferred": [
      "חניקת עורקי הייצוא של הנפט האיראני באמצעות מצור פיזי",
      "גיוס קואליציה בינלאומית להפחתת הנטל הצבאי של אבטחת הנתיבים"
     ],
     "forecast": [
      "הגברת הלחץ הכלכלי והימי על כלי שיט המפרים את המצור",
      "שילוב כוחות ימיים נוספים של בעלות ברית במרחב עומאן והמצר"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [],
     "inferred": [
      "פגיעה ביכולות הפיקוד והשליטה של ארגוני הפרוקסי של איראן",
      "שימור הלחץ הצבאי והמדיני הבינלאומי נגד תוכנית הגרעין וההתעצמות האיראנית"
     ],
     "forecast": [
      "המשך סיכול מפקדים ותשתיות של שלוחות איראן בצפון",
      "דריכות לקראת אפשרות של פעולות גמול מצד חזבאללה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/29/qatari-gas-carrier-struck-by-unidentified-objects-in-strait-of-hormuz?traffic_source=rss",
     "accessed_at": "2026-12-29T09:58:28+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/south-korean-parliament-approves-expanded-naval-mission-near-hormuz",
     "accessed_at": "2026-12-29T09:58:28+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/28/iran-dismisses-us-proposal-of-direct-talks",
     "accessed_at": "2026-12-29T09:58:28+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612298442",
     "accessed_at": "2026-12-29T09:58:28+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86362238/Three-oil-tankers-explode-west-of-Strait-of-Hormuz-North-of",
     "accessed_at": "2026-12-29T09:58:28+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-trump-lost-touch-reality",
     "accessed_at": "2026-12-29T09:58:28+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136087",
     "accessed_at": "2026-12-29T09:58:28+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-28T21:05:53+00:00",
  "changes": {
   "IRAN-12290958-01": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "פגיעה במכלית במצר הורמוז",
    "score": 1.0
   },
   "IRAN-12290958-02": {
    "kind": "possible",
    "prev": "אזהרת ארצות הברית בעקבות פעילות צבאית איראנית",
    "score": 0.467
   },
   "IRAN-12290958-03": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "התמודדות איראן עם המצור הימי האמריקאי",
    "score": 0.65
   },
   "IRAN-12290958-04": {
    "kind": "new"
   },
   "IRAN-12290958-05": {
    "kind": "possible",
    "prev": "דיווח משמרות המהפכה על פיצוץ שתי מכליות נפט",
    "score": 0.467
   },
   "IRAN-12290958-06": {
    "kind": "possible",
    "prev": "התייחסות נשיא ארצות הברית לשליטה במצר הורמוז ולמערכה מול איראן",
    "score": 0.467
   },
   "IRAN-12290958-07": {
    "kind": "new"
   },
   "IRAN-12290958-08": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "דחיית הצעה אמריקאית לשיחות בידי טהראן",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-29T0959__ukraine-202612290959.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-29T09:59:26+00:00",
   "window": {
    "from": "2026-12-28T09:59:26+00:00",
    "to": "2026-12-29T09:59:26+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612290959"
   },
   "summary": "הלחימה בין צבא רוסיה לצבא אוקראינה מתאפיינת בחילופי מהלומות אוויריות נרחבים, כאשר רוסיה משגרת כטב\"מים וטילים לעבר תשתיות אנרגיה ואזורי מגורים ומביאה לנפגעים ולהפסקות חשמל ממושכות באוקראינה. במקביל, כוחות אוקראינה פועלים בעומק השטח הרוסי ובשטחים הכבושים נגד מתקני ייצור צבאיים ומערכי כטב\"מים. במישור המדיני והאסטרטגי, העמדות נותרות נוקשות על רקע דרישות מוסקבה להסדרי ביטחון נרחבים מול נאט\"ו ותקריות גבול באזור הבלטי.",
   "fronts": [
    {
     "name": "חזית זפוריז'יה",
     "status": "תקיפות אוויריות על אזורי תעשייה ומגורים ודיווחים על שיבושי לוחמה אלקטרונית בתקשורת הלוויינית"
    },
    {
     "name": "עורף אוקראינה (מחוזות אודסה, קייב, חרקוב, סומי ופולטבה)",
     "status": "מתקפות כטב\"מים רוסיות מסיביות, פגיעה במתקני אנרגיה והפעלת השבתות חשמל נרחבות"
    },
    {
     "name": "חצי האי קינבורן והים השחור",
     "status": "מתיחות הומניטרית ודיווחים על פינוי כפוי של עשרות תושבים בידי כוחות רוסיים"
    },
    {
     "name": "הגבול הבינלאומי של נאט\"ו (המרחב האווירי של פינלנד)",
     "status": "מתיחות לאחר יירוט טיל שיוט רוסי שהוגדר על ידי מוסקבה כתקלה טכנית"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12290959-01",
     "title": "מתקפת כלי טיס בלתי מאוישים רוסית נרחבת על אוקראינה ופגיעה באתרי תשתית",
     "summary": "כוחות רוסיים שיגרו מאה שישים ותשעה כלי טיס בלתי מאוישים לעבר יעדים באוקראינה. מערכות ההגנה האווירית יירטו או שיבשו מאה ושלושים מהם, בעוד פגיעות אותרו בעשרים ושלושה מוקדים.",
     "axis": "עורף אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T18:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T05:48:00+00:00",
     "last_update_at": "2026-12-29T06:40:00+00:00",
     "what_is_not_verified": "אין אימות עצמאי להיקף היירוטים המדויק או לכל אתרי הפגיעה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199796-ukraines-air-defenses-shoot-down-or-jam-130-russian-drones-overnight.html",
       "published_at": "2026-12-29T06:40:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/29/8069855/",
       "published_at": "2026-12-29T05:48:00+00:00"
      }
     ],
     "places": [
      {
       "name": "אוריול, רוסיה",
       "lat": 52.9709,
       "lon": 36.0642
      },
      {
       "name": "מילרובו, רוסיה",
       "lat": 48.9196,
       "lon": 40.3919
      },
      {
       "name": "הווארדייסקה, קרים",
       "lat": 45.1157,
       "lon": 34.0239
      }
     ]
    },
    {
     "id": "UKRAINE-12290959-02",
     "title": "פגיעות במחסנים ומתקן אנרגיה במחוז אודסה",
     "summary": "תקיפה לילית רוסית גרמה לנזקים למחסנים, מבנה מנהלה ומתקן אנרגיה באזור מחוז אודסה.",
     "axis": "מחוז אודסה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T09:33:00+00:00",
     "last_update_at": "2026-12-29T09:33:00+00:00",
     "what_is_not_verified": "היקף הנזק המדויק למתקן האנרגיה אינו מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199864-russian-attack-damages-warehouses-energy-facility-in-odesa-region.html",
       "published_at": "2026-12-29T09:33:00+00:00"
      }
     ],
     "places": [
      {
       "name": "אודסה, אוקראינה",
       "lat": 46.4843,
       "lon": 30.7323
      }
     ]
    },
    {
     "id": "UKRAINE-12290959-03",
     "title": "תקיפה רוסית על מבני מגורים ומפעל בזפוריז'יה",
     "summary": "פגיעות רוסיות בשכונות שווצ'נקיבסקי ודניפרובסקי בעיר זפוריז'יה הביאו למותה של אישה ולפציעתם של מספר אזרחים, לצד נזק למבני תעשייה ובתי מגורים.",
     "axis": "חזית זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T08:02:00+00:00",
     "last_update_at": "2026-12-29T08:35:00+00:00",
     "what_is_not_verified": "קיימת סתירה בדיווחים לגבי מספר הפצועים, בין ארבעה לשבעה נפגעים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199845-russian-strike-on-industrial-facility-in-zaporizhzhia-injures-four.html",
       "published_at": "2026-12-29T08:35:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/29/8069867/",
       "published_at": "2026-12-29T08:02:00+00:00"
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
     "id": "UKRAINE-12290959-04",
     "title": "הפסקות חשמל במחוזות קייב, חרקוב, סומי ופולטבה",
     "summary": "הפסקות חשמל במתכונת חירום הופעלו במספר מחוזות באוקראינה, בעוד באזור קייב נמשכו ניתוקים יזומים תחת הגבלות חמורות ברשת.",
     "axis": "עורף אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T07:19:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T07:19:00+00:00",
     "last_update_at": "2026-12-29T08:56:00+00:00",
     "what_is_not_verified": "משך הזמן הצפוי של הפסקות החירום אינו מצוין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-economy/4199854-emergency-power-outages-affect-three-more-regions.html",
       "published_at": "2026-12-29T08:56:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-economy/4199840-emergency-power-outages-continue-in-kyiv-extensive-scheduled-cuts-in-surrounding-region.html",
       "published_at": "2026-12-29T08:21:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-economy/4199816-emergency-power-outages-in-four-districts-of-kyiv-region.html",
       "published_at": "2026-12-29T07:19:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      },
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      },
      {
       "name": "פולטבה, אוקראינה",
       "lat": 49.5897,
       "lon": 34.5508
      }
     ]
    },
    {
     "id": "UKRAINE-12290959-05",
     "title": "תקיפות כטב\"מים רוסיות קטלניות בחרקוב ובסומי",
     "summary": "פגיעות כלי טיס בלתי מאוישים רוסיים הובילו למותם של ארבעה אזרחים שנעו ברכבים במחוז חרקוב, וכן לשלושה הרוגים מפגיעה במבנה מקלט בעיר שוסטקה שבמחוז סומי.",
     "axis": "צפון-מזרח אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T20:12:58+00:00",
     "last_update_at": "2026-12-29T02:52:42+00:00",
     "what_is_not_verified": "סוג החימוש המדויק שפגע במקלט אינו מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-drone-attack-kills-4-civilians-in-kharkiv-oblast/",
       "published_at": "2026-12-29T02:52:42+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/3-killed-after-russian-drone-strikes-entrance-to-shelter-in-shostka-officials-say/",
       "published_at": "2026-12-28T20:12:58+00:00"
      }
     ],
     "places": [
      {
       "name": "שוסטקה, אוקראינה",
       "lat": 51.8644,
       "lon": 33.4729
      },
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      }
     ]
    },
    {
     "id": "UKRAINE-12290959-06",
     "title": "הודאת פוטין בחדירת טיל שיוט רוסי למרחב האווירי של פינלנד",
     "summary": "נשיא רוסיה שוחח בטלפון עם נשיא פינלנד והודה כי טיל שיוט רוסי מדגם קיי-אייץ'-101 חדר למרחב האווירי הפיני בגלל כשל טכני, כאשר נשיא פינלנד מסר שפוטין התנצל על כך.",
     "axis": "הזירה הבינלאומית והגבול הצפוני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T15:18:45+00:00",
     "last_update_at": "2026-12-29T01:01:16+00:00",
     "what_is_not_verified": "הקרמלין טרם פרסם הודעה פומבית רשמית משלו על השיחה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/29/ukraine-war-briefing-putin-apology-cruise-missile-finland",
       "published_at": "2026-12-29T01:01:16+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-putin-confesses-to-missile-incursion-in-call-with-finnish-president/",
       "published_at": "2026-12-28T19:17:30+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/28/putin-called-finnish-president-alexander-stubb-about-a-russian-missile-shot-down-in-finland-and-blamed-the-incident-on-a-technical-malfunction-helsinki-says",
       "published_at": "2026-12-28T16:09:50+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50811",
       "published_at": "2026-12-28T15:18:45+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12290959-07",
     "title": "תקיפות אוקראיניות על מרכז הגנה אווירית באדלר ונמל כטב\"מים בדונייצק",
     "summary": "המטה הכללי של צבא אוקראינה דיווח כי כוחותיו תקפו מתקן לייצור מערכות פנציר באזור קרסנודאר וכן בסיס לשיגור והכנת כלי טיס בלתי מאוישים בשטח הכבוש בדונייצק.",
     "axis": "עומק רוסיה ודונייצק הכבושה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T19:17:30+00:00",
     "last_update_at": "2026-12-29T01:01:16+00:00",
     "what_is_not_verified": "היקף הנזק בפועל במתקנים הרוסיים לא אומת בידי גורם ניטרלי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/29/ukraine-war-briefing-putin-apology-cruise-missile-finland",
       "published_at": "2026-12-29T01:01:16+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-putin-confesses-to-missile-incursion-in-call-with-finnish-president/",
       "published_at": "2026-12-28T19:17:30+00:00"
      }
     ],
     "places": [
      {
       "name": "אדלר, רוסיה",
       "lat": 43.4254,
       "lon": 39.9237
      },
      {
       "name": "דונייצק, אוקראינה",
       "lat": 48.0159,
       "lon": 37.8013
      },
      {
       "name": "סמולנסק, רוסיה",
       "lat": 54.7814,
       "lon": 32.0461
      }
     ]
    },
    {
     "id": "UKRAINE-12290959-08",
     "title": "דרישת רוסיה להחזרת נאט\"ו לגבולות 1997 ותגובת הנגד של קייב",
     "summary": "שר החוץ הרוסי סרגיי לברוב חזר על הדרישה המשפטית שהברית הצפון-אטלנטית תיסוג לקווי שנת 1997. בתגובה הציע שר החוץ של אוקראינה שרוסיה תיסוג קודם משטחי אוקראינה וגאורגיה.",
     "axis": "מגעים מדיניים ודרישות ביטחון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T07:40:00+00:00",
     "last_update_at": "2026-12-29T09:20:00+00:00",
     "what_is_not_verified": "אין אישור לקיומו של משא ומתן פעיל על בסיס דרישות אלו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/29/8069875/",
       "published_at": "2026-12-29T09:20:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/29/8069863/",
       "published_at": "2026-12-29T07:40:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12290959-09",
     "title": "דיווח אוקראיני על מאה שבעים ותשעה עימותים בחזית",
     "summary": "צבא אוקראינה דיווח על מאה שבעים ותשעה קרבות לאורך קווי העימות מול הכוחות הרוסיים במהלך יממה אחת.",
     "axis": "קווי המגע במזרח ובדרום אוקראינה",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T07:02:00+00:00",
     "last_update_at": "2026-12-29T07:02:00+00:00",
     "what_is_not_verified": "פירוט המיקומים המדויקים של כלל העימותים אינו מופיע בטקסט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4199812-ukraine-reports-179-clashes-with-russian-forces-along-front-line.html",
       "published_at": "2026-12-29T07:02:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12290959-10",
     "title": "טענות רוסיות ליירוט עשרות כטב\"מים אוקראיניים",
     "summary": "קבוצת הכוחות הרוסית מערב דיווחה על יירוט שמונים ותשעה כלי טיס בלתי מאוישים אוקראיניים והשמדת עשרות עמדות שליטה במהלך יממה.",
     "axis": "הגזרה המערבית של צבא רוסיה",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T02:25:28+00:00",
     "last_update_at": "2026-12-29T02:25:28+00:00",
     "what_is_not_verified": "הנתונים נמסרו מצד אחד בלבד וללא אימות חיצוני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2242563",
       "published_at": "2026-12-29T02:25:28+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12290959-11",
     "title": "שיבושים ברשת סטארשילד בחזית זפוריז'יה",
     "summary": "אוקראינה דיווחה על שיבושים בתפקוד מערכת סטארשילד בגזרת זפוריז'יה, כאשר החשד מיוחס לפעילות לוחמה אלקטרונית רוסית.",
     "axis": "חזית זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T19:17:30+00:00",
     "last_update_at": "2026-12-28T19:17:30+00:00",
     "what_is_not_verified": "הגורם המדויק לשיבושים טרם אומת באופן רשמי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-putin-confesses-to-missile-incursion-in-call-with-finnish-president/",
       "published_at": "2026-12-28T19:17:30+00:00"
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
     "id": "UKRAINE-12290959-12",
     "title": "פינוי בכפייה של אזרחים מלשון היבשה קינבורן",
     "summary": "הצבא האוקראיני טען כי כוחות רוסיים העבירו בכפייה למעלה משלושים אזרחים מחצי האי קינבורן שבים השחור בעקבות משלחת סיוע הומניטרי.",
     "axis": "לשון היבשה קינבורן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T22:01:56+00:00",
     "last_update_at": "2026-12-28T22:01:56+00:00",
     "what_is_not_verified": "המניעים המדויקים ויעד העברת האזרחים אינם מאומתים מעבר לטענות צבא אוקראינה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russia-forcibly-relocates-over-30-civilians-from-kinburn-spit-after-ukrainian-humanitarian-mission-delivers-aid-ukrainian-military-says/",
       "published_at": "2026-12-28T22:01:56+00:00"
      }
     ],
     "places": [
      {
       "name": "לשון היבשה קינבורן, אוקראינה",
       "lat": 46.5503,
       "lon": 31.5377
      }
     ]
    },
    {
     "id": "UKRAINE-12290959-13",
     "title": "מעצר מנהל חברה ברוסיה באשמת סיוע למודיעין האוקראיני",
     "summary": "שירות הביטחון הפדרלי של רוסיה עצר מנכ\"ל חברה בגין מתן גישה בלתי מורשית למערכות מידע ממשלתיות לצורך איסוף נתונים על גורמי ביטחון רוסיים עבור אוקראינה.",
     "axis": "הזירה הפנימית ברוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T07:23:27+00:00",
     "last_update_at": "2026-12-29T07:23:27+00:00",
     "what_is_not_verified": "זהות העצור והחברה שבראשה עמד לא פורסמו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_fsb",
       "url": "https://tass.com/society/2242647",
       "published_at": "2026-12-29T07:23:27+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת הצבא האוקראיני בדבר אבדות רוסיות מצטברות של מעל מיליון ושבע מאות אלף חיילים",
    "מספר הנפגעים המדויק בתקיפה על העיר זפוריז'יה (קיימת סתירה בין ארבעה לשבעה פצועים)",
    "מידת המעורבות הרוסית בסדרת פיצוצים והצתות במפעלים צבאיים ומחסנים ברחבי אירופה",
    "הטענה לגבי ניסיונות כפייה לגיוס צעירות לשירות צבאי במחוז קמרובו ברוסיה"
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
     "value": 1.0677,
     "unit": "USD",
     "change_pct": -0.17,
     "source_id": "src_ecb",
     "as_of": "2026-12-28T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "החזרת התפרסות ברית נאט\"ו לקווי שנת 1997 ומניעת הרחבתה",
      "עיגון עקרון אי-חלוקת הביטחון בהסכמים משפטיים מחייבים מול המערב"
     ],
     "inferred": [
      "שחיקת רשת החשמל והתשתיות האזרחיות של אוקראינה להגברת הלחץ החברתי והכלכלי",
      "פגיעה ביכולות השיגור והשליטה של מערכי הכטב\"מים האוקראיניים"
     ],
     "forecast": [
      "המשך מתקפות אוויריות מרוכזות על מערכות האנרגיה באוקראינה במהלך החורף",
      "שימור עמדה נוקשה במגעים בינלאומיים והימנעות מוויתורים טריטוריאליים"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "נסיגה מלאה של הכוחות הרוסיים מכל שטחי המדינה ומגאורגיה",
      "המשך הגנה על המרחב האווירי ושחרור מאות שבויי מלחמה"
     ],
     "inferred": [
      "שיבוש שרשראות הייצור הצבאיות הרוסיות באמצעות פגיעה ממוקדת במפעלים ובסיסי כטב\"מים בעומק רוסיה",
      "שימור תשומת הלב הבינלאומית והסיוע הצבאי מהמערב מחשש להסטת קשב לעימותים אחרים"
     ],
     "forecast": [
      "האצת חיבור מתקני אנרגיה מתחדשת כמענה לפגיעות בתחנות הכוח המסורתיות",
      "המשך פעולות ממוקדות נגד מערכי הגנה אווירית ומוקדי ייצור בעומק רוסיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/29/ukraine-war-briefing-putin-apology-cruise-missile-finland",
     "accessed_at": "2026-12-29T09:59:26+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/russia-forcibly-relocates-over-30-civilians-from-kinburn-spit-after-ukrainian-humanitarian-mission-delivers-aid-ukrainian-military-says/",
     "accessed_at": "2026-12-29T09:59:26+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/28/putin-called-finnish-president-alexander-stubb-about-a-russian-missile-shot-down-in-finland-and-blamed-the-incident-on-a-technical-malfunction-helsinki-says",
     "accessed_at": "2026-12-29T09:59:26+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/29/8069863/",
     "accessed_at": "2026-12-29T09:59:26+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/society/2242647",
     "accessed_at": "2026-12-29T09:59:26+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50811",
     "accessed_at": "2026-12-29T09:59:26+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4199812-ukraine-reports-179-clashes-with-russian-forces-along-front-line.html",
     "accessed_at": "2026-12-29T09:59:26+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-28T21:07:52+00:00",
  "changes": {
   "UKRAINE-12290959-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "עיכובים באספקת טילי יירוט מערביים ואזהרה ממתקפת טילים רוסית נרחבת",
    "score": 0.65
   },
   "UKRAINE-12290959-02": {
    "kind": "new"
   },
   "UKRAINE-12290959-03": {
    "kind": "new"
   },
   "UKRAINE-12290959-04": {
    "kind": "new"
   },
   "UKRAINE-12290959-05": {
    "kind": "possible",
    "prev": "פגיעת כטב\"ם רוסי בסמוך למקלט בעיר שוסטקה",
    "score": 0.4
   },
   "UKRAINE-12290959-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הודאת רוסיה בחדירת טיל שיוט למרחב האווירי של פינלנד עקב תקלה",
    "score": 1.0
   },
   "UKRAINE-12290959-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות אוקראיניות בעומק רוסיה באמצעות טילים בליסטיים ושיוט מתוצרת עצמית",
    "score": 1.0
   },
   "UKRAINE-12290959-08": {
    "kind": "new"
   },
   "UKRAINE-12290959-09": {
    "kind": "new"
   },
   "UKRAINE-12290959-10": {
    "kind": "new"
   },
   "UKRAINE-12290959-11": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "שיבושי תקשורת לוויינית ותגבור מערכי הגנה בחזית זפוריז'יה",
    "score": 1.0
   },
   "UKRAINE-12290959-12": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "פינוי כפוי של עשרות אזרחים על ידי כוחות רוסיים בלשון היבשה קינבורן",
    "score": 1.0
   },
   "UKRAINE-12290959-13": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-29T1005__north-202612291005.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-29T10:05:38+00:00",
   "window": {
    "from": "2026-12-28T10:05:38+00:00",
    "to": "2026-12-29T10:05:38+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "north-202612291005"
   },
   "summary": "בגזרה הצפונית נרשמת מתיחות גבוהה מול לבנון בעקבות סיכולו של מפקד בכיר בחזבאללה ופיצוצים מסתוריים במעוזי הארגון בביירות, על רקע עימות פנימי בין חזבאללה לממשלה הלבנונית סביב פירוק נשקו. בגזרה הסורית מתקיימת פעילות מבצעית ישראלית מקומית בקוניטרה לצד מגעים דיפלומטיים אמריקאיים וערביים לעיצוב הסדרי ביטחון ונורמליזציה עם השלטון החדש. חיזבאללה מנסה להתעצם מחדש תוך ניצול הריק השלטוני בסוריה, בעוד ישראל ואיראן מחליפות אזהרות הדדיות.",
   "fronts": [
    {
     "name": "חזית ישראל - לבנון (חזבאללה)",
     "status": "מתיחות גבוהה הכוללת סיכולים ממוקדים, פיצוצים במתקני חזבאללה ואיומים בהסלמה צבאית"
    },
    {
     "name": "הזירה הפנים-לבנונית",
     "status": "משבר פוליטי וביטחוני חריף, מחאות וחסימות צירי תנועה בשל ניסיונות הממשלה להגביל את נשק חזבאללה"
    },
    {
     "name": "חזית ישראל - סוריה",
     "status": "חיכוך צבאי נקודתי בגבול קוניטרה לצד בחינת ערוצי משא ומתן בתיווך אמריקאי"
    },
    {
     "name": "הציר האזורי (טורקיה - סוריה - סעודיה)",
     "status": "הידוק מגעים דיפלומטיים ותיאום עמדות על רקע השינויים המשטריים בדמשק"
    }
   ],
   "events": [
    {
     "id": "NORTH-12291005-01",
     "title": "פיצוצים עזים במחסן בדאחייה של ביירות",
     "summary": "סדרת פיצוצים ושריפה אירעו בשכונת מאדי בדאחייה. לפי דיווחים שונים מדובר במחסן אמצעי לחימה של חזבאללה או במפעל נעליים וחומרים כימיים, כאשר ישראל הכחישה תקיפה באזור ונטען לארבעה הרוגים.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T01:20:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T09:51:09+00:00",
     "last_update_at": "2026-12-28T20:32:36+00:00",
     "what_is_not_verified": "סיבת הפיצוץ המדויקת (הצתה מכוונת, פעולה ביטחונית או תאונה כימית) וייעודו האמיתי של המבנה (מחסן אמל\"ח או מפעל נעליים).",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_01c469dc4779e309",
       "url": "https://t.me/alexmehacarmel/50820",
       "published_at": "2026-12-28T20:32:36+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_01c469dc4779e309",
       "url": "https://t.me/abualiexpress/136070",
       "published_at": "2026-12-28T18:01:44+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "fh_01c469dc4779e309",
       "url": "https://t.me/lelotsenzura/95506",
       "published_at": "2026-12-28T15:02:48+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_01c469dc4779e309",
       "url": "https://www.al-monitor.com/originals/2026/12/israel-military-denies-strikes-caused-large-fire-near-beirut",
       "published_at": "2026-12-28T13:46:29+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "fh_14bda39c9fb0555e",
       "url": "https://israel-alma.org/the-explosions-in-the-al-madi-neighborhood-of-beiruts-dahieh-a-shoe-factory-malfunction-or-the-exposure-of-concealed-hezbollah-military-infrastructure/",
       "published_at": "2026-12-28T12:58:47+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_01c469dc4779e309",
       "url": "https://t.me/abualiexpress/136036",
       "published_at": "2026-12-28T09:51:09+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12291005-02",
     "title": "חיסול מפקד בכיר בחזבאללה בדוחה אל-חוס",
     "summary": "המפקד הבכיר בחזבאללה מוחמד עלי שרף חוסל בתקיפה ישראלית מדרום לביירות. חזבאללה קיים עבורו הלוויה ואירוע קבלת תנחומים בדאחייה, ובכירים איראנים הגיבו בהבטחה לזכות התגובה.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-26T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T22:39:30+00:00",
     "last_update_at": "2026-12-29T09:46:42+00:00",
     "what_is_not_verified": "נסיבות החיסול המדויקות ואופיו הצבאי של המפקד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_54e147074bcf227b",
       "url": "https://english.almanar.com.lb/article/169072/",
       "published_at": "2026-12-29T09:46:42+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_0540a25f35636f0d",
       "url": "https://english.almanar.com.lb/article/169022/",
       "published_at": "2026-12-29T08:50:44+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_54e147074bcf227b",
       "url": "https://www.newarab.com/analysis/lebanon-enters-2027-facing-threats-israeli-war-civil-unrest",
       "published_at": "2026-12-29T07:59:34+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_515627c6f23accf6",
       "url": "https://english.almanar.com.lb/article/168997/",
       "published_at": "2026-12-29T07:38:23+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_54e147074bcf227b",
       "url": "https://www.ynet.co.il/news/article/s11t0mlgqx",
       "published_at": "2026-12-28T22:39:30+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12291005-03",
     "title": "הפגנות וחסימת צירים סביב נמל התעופה בביירות",
     "summary": "תומכי חזבאללה חסמו צירים בביירות, לרבות הכביש לנמל התעופה הבינלאומי, במחאה על צעדי ממשלת לבנון המכוונים לפירוק הנשק של הארגון. בעקבות השיבושים הופעלו שדות חלופיים ונחתם הסכם גיבוי עם סוריה.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-28T19:00:19+00:00",
     "last_update_at": "2026-12-29T07:59:34+00:00",
     "what_is_not_verified": "היקף ההשפעה המלא על טיסות ומספר המפגינים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_bddb63186df83f97",
       "url": "https://www.newarab.com/analysis/lebanon-enters-2027-facing-threats-israeli-war-civil-unrest",
       "published_at": "2026-12-29T07:59:34+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_bddb63186df83f97",
       "url": "https://www.newarab.com/news/syria-lebanon-agree-airport-backup-plan-if-beirut-disrupted",
       "published_at": "2026-12-28T19:14:57+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_af60a131b4d37daf",
       "url": "https://english.almanar.com.lb/article/168967/",
       "published_at": "2026-12-28T19:00:19+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    },
    {
     "id": "NORTH-12291005-04",
     "title": "ירי ארטילרי וטנקים של צה\"ל במזרעת אל-פתיאן בקוניטרה",
     "summary": "תושבים בדרום קוניטרה בסוריה דיווחו על הפגזה ארטילרית וירי טנקים של כוחות ישראליים שפגעו במבני מגורים בעקבות הודעה על הריגת חמוש באזור.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T02:30:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T20:23:43+00:00",
     "last_update_at": "2026-12-28T20:23:43+00:00",
     "what_is_not_verified": "האם אכן בוצע ירי מצד חמושים מקומיים כפי שנטען בגרסה הישראלית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "fh_7249192faefb630f",
       "url": "https://english.enabbaladi.net/archives/2026/12/quneitra-residents-recount-israeli-shelling-of-their-village/",
       "published_at": "2026-12-28T20:23:43+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12291005-05",
     "title": "דיווח על גיוס מומחי נשק כימי מסוריה לשורות חזבאללה",
     "summary": "פורסם כי ארגון חזבאללה ניצל את קריסת שלטון אסד בסוריה לבזיזת בסיסים, שיקום רשתות הברחה וגיוס מומחי סייבר ונשק כימי במטרה לבנות כוח צללים.",
     "axis": "חזבאללה-סוריה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T07:06:38+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T07:06:38+00:00",
     "last_update_at": "2026-12-29T07:06:38+00:00",
     "what_is_not_verified": "היקף הגיוס של מומחי הנשק הכימי בפועל והימצאות נשק כזה בידי חזבאללה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_ynet",
       "url": "https://www.ynet.co.il/news/article/bkpbv0gfxx",
       "published_at": "2026-12-29T07:06:38+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12291005-06",
     "title": "הכחשת מגעים לנסיגה ישראלית מסוריה לצד מאמצי תיווך",
     "summary": "ראש ממשלת ישראל גדי איזנקוט הכחיש שיחות לנסיגה מסוריה, בעוד גורמים מדווחים על יוזמה אמריקאית לקיים פגישה משולשת בחודש הבא במטרה לקדם הסכם ביטחוני.",
     "axis": "ישראל-סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-28T18:58:46+00:00",
     "last_update_at": "2026-12-29T02:02:26+00:00",
     "what_is_not_verified": "הסכמת הצדדים לקיום הפגישה וזהות הנציג הישראלי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_a49a34bba5ef2f06",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-prime-minister-backs-2-year-state-budget-warns-of-security-challenges/4174103",
       "published_at": "2026-12-29T02:02:26+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_a49a34bba5ef2f06",
       "url": "https://www.ynet.co.il/news/article/rkiriakz7e",
       "published_at": "2026-12-28T22:52:02+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_a49a34bba5ef2f06",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-seeks-hold-syria-israel-talks-next-month-israeli-media-reports",
       "published_at": "2026-12-28T18:58:46+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12291005-07",
     "title": "שיחות תיאום דיפלומטיות בין שרי החוץ של סעודיה, טורקיה וסוריה",
     "summary": "שר החוץ הסעודי שוחח טלפונית בנפרד עם מקביליו מסוריה ומטורקיה כדי לדון בהתפתחויות האזוריות ובהשלכותיהן על הביטחון והיציבות.",
     "axis": "טורקיה-סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-28T19:38:23+00:00",
     "last_update_at": "2026-12-28T20:49:32+00:00",
     "what_is_not_verified": "תוכן השיחות המפורט מעבר לניסוחים הכלליים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_middle_east_eye",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-foreign-minster-discusses-regional-developments-syrian-turkish",
       "published_at": "2026-12-28T20:49:32+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_middle_east_eye",
       "url": "https://www.aa.com.tr/en/turkiye/turkish-saudi-foreign-ministers-discuss-regional-developments-over-phone/4173993",
       "published_at": "2026-12-28T19:38:23+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "נסיבות הפיצוץ המדויקות במחסן בדאחייה של ביירות והאם מדובר בחבלה יזומה של המוסד הישראלי",
    "מספר הנפגעים המדויק בפיצוץ בדאחייה (דיווח על ארבעה הרוגים אינו מאומת רשמית)",
    "טענות על גיוס מומחי לוחמה כימית מסוריה בידי חזבאללה",
    "הטענה הישראלית כי חמוש פתח באש טרם התקיפה במזרעת אל-פתיאן בקוניטרה",
    "הסכמת ישראל וסוריה לקיום פגישת משא ומתן משולשת רשמית בחודש הבא"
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
     "value": 3.3249,
     "unit": "ILS",
     "change_pct": 0.67,
     "source_id": "src_ecb",
     "as_of": "2026-12-28T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חזבאללה",
     "declared": [
      "הגנה על זכות הארגון לנשק והתנגדות להחלטות ממשלת לבנון להגבלתו",
      "מימוש זכות התגובה על תוקפנות צה\"ל וחיסול מפקדיו"
     ],
     "inferred": [
      "שיקום מערכי הכוח והאמל\"ח באמצעות ניצול הכאוס והתשתיות בסוריה",
      "שימור אחיזה פוליטית ואסטרטגית במוקדי הכוח ובמעברי הגבול בלבנון"
     ],
     "forecast": [
      "המשך חסימות צירים והפעלת לחץ פנימי בביירות לסיכול ניסיונות פירוקו מנשק",
      "שאיפה להוציא לפועל תגובה מדודה נגד ישראל על סיכול מפקדו הבכיר"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "שלילת נסיגה מסוריה לפי דברי ראש הממשלה איזנקוט",
      "המשך פגיעה בכל איום ביטחוני מלבנון ומניעת התעצמות חיזבאללה"
     ],
     "inferred": [
      "סיכול התבססות מחדש של חיזבאללה ותשתיות איראניות בלבנון ובסוריה",
      "מינוף תיווך אמריקאי מול דמשק להשגת הסדרי ביטחון ופירוק הציר השיעי"
     ],
     "forecast": [
      "המשך פעילות ממוקדת נגד צמרת חזבאללה ומחסני נשק בלבנון",
      "שמירה על נוכחות צבאית במרחב הגבול בסוריה תוך ניהול מגעים מדיניים זהירים"
     ]
    },
    {
     "actor": "סוריה (המשטר החדש)",
     "declared": [
      "שיתוף פעולה עם לבנון למתן מענה תעופתי בשעת חירום",
      "חיזוק מנגנוני ביקורת ושיקום מוסדות המדינה והכלכלה"
     ],
     "inferred": [
      "ביסוס לגיטימציה בינלאומית וערבית והסרת הגבלות סחר וסנקציות",
      "שמירה על ריבונות מול פעילות צה\"ל והימנעות מעימות צבאי ישיר עם ישראל"
     ],
     "forecast": [
      "המשך תיאום עם מדינות ערב וטורקיה לחיזוק היציבות הפנימית",
      "כניסה זהירה לשיחות ביטחוניות בערוץ אמריקאי לגיבוש הבנות מול ישראל"
     ]
    },
    {
     "actor": "טורקיה",
     "declared": [
      "התנגדות עקרונית לשינויי משטר כפויים ולפגיעה בריבונות מדינות",
      "שמירה על קשרים דיפלומטיים ותיאום אזורי עם סעודיה וסוריה"
     ],
     "inferred": [
      "הבטחת האינטרסים הביטחוניים וההשפעה הפוליטית בצפון סוריה",
      "איזון היחסים בין שיתוף הפעולה עם ארה\"ב לשמירה על יציבות מרחבית"
     ],
     "forecast": [
      "המשך שיחות תיאום מדיניות עם מדינות האזור בנוגע לעתיד סוריה",
      "שמירה על מעורבות פעילה בעיצוב ההסדרים המדיניים בסוריה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/the-explosions-in-the-al-madi-neighborhood-of-beiruts-dahieh-a-shoe-factory-malfunction-or-the-exposure-of-concealed-hezbollah-military-infrastructure/",
     "accessed_at": "2026-12-29T10:05:38+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/168967/",
     "accessed_at": "2026-12-29T10:05:38+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/israel-military-denies-strikes-caused-large-fire-near-beirut",
     "accessed_at": "2026-12-29T10:05:38+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/turkiye/turkish-saudi-foreign-ministers-discuss-regional-developments-over-phone/4173993",
     "accessed_at": "2026-12-29T10:05:38+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/quneitra-residents-recount-israeli-shelling-of-their-village/",
     "accessed_at": "2026-12-29T10:05:38+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-foreign-minster-discusses-regional-developments-syrian-turkish",
     "accessed_at": "2026-12-29T10:05:38+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syria-lebanon-agree-airport-backup-plan-if-beirut-disrupted",
     "accessed_at": "2026-12-29T10:05:38+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136036",
     "accessed_at": "2026-12-29T10:05:38+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50820",
     "accessed_at": "2026-12-29T10:05:38+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95506",
     "accessed_at": "2026-12-29T10:05:38+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/rkiriakz7e",
     "accessed_at": "2026-12-29T10:05:38+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-28T21:22:04+00:00",
  "changes": {
   "NORTH-12291005-01": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "פיצוצים במבנה בדאחייה של ביירות והכחשה ישראלית למעורבות",
    "score": 1.0
   },
   "NORTH-12291005-02": {
    "kind": "same",
    "from": "assessment",
    "to": "verified",
    "prev": "דריכות בישראל בעקבות חיסול רמטכ\"ל חיזבאללה",
    "score": 1.0
   },
   "NORTH-12291005-03": {
    "kind": "up",
    "from": "initial",
    "to": "verified",
    "prev": "הסכם תעופה לחירום בין סוריה ללבנון",
    "score": 1.0
   },
   "NORTH-12291005-04": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "הפגזות ארטילריה וטנקים של צה\"ל בקוניטרה",
    "score": 1.0
   },
   "NORTH-12291005-05": {
    "kind": "new"
   },
   "NORTH-12291005-06": {
    "kind": "possible",
    "prev": "הצהרת שר החוץ הסורי לגבי היחסים עם ישראל",
    "score": 0.4
   },
   "NORTH-12291005-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "שיחות שרי החוץ של סעודיה עם שרי החוץ של סוריה וטורקיה",
    "score": 1.0
   }
  }
 }
};
