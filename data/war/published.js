/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-30T1812__yemen-202612301812.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-30T18:12:56+00:00",
   "window": {
    "from": "2026-12-29T18:12:56+00:00",
    "to": "2026-12-30T18:12:56+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612301812"
   },
   "summary": "הלחימה בתימן מסלימה באופן חד עם פתיחת מתקפת נגד נרחבת של כוחות הממשלה בתמיכת הקואליציה לשבירת המצור החות'י על העיר תעז והשתלטות על שטחים סמוכים. במקביל, החות'ים מרחיבים את פעולותיהם ומשגרים טילים וכלי טיס לעבר שורת יעדי תשתית, אנרגיה ונמלים בערב הסעודית לצד איומים ישירים על תנועת השיט בים האדום. חילופי המהלומות מתרחשים על רקע התמוטטות הפסקת האש והחרפת המשבר ההומניטרי והפגיעה באוכלוסייה האזרחית.",
   "fronts": [
    {
     "name": "חזית דרום-מערב תימן (תעז ולחג')",
     "status": "לחימה עצימה; מתקפת נגד של צבא תימן לשבירת המצור מול תקיפות טילים והפגזות חות'יות על שכונות מגורים"
    },
    {
     "name": "חזית תימן - ערב הסעודית והים האדום",
     "status": "הסלמה בתקיפות חוצות-גבול; שיגורי טילים ומל\"טים חות'יים לעבר נמלים ומתקני נפט בסעודיה ותקיפות מנע של הקואליציה"
    },
    {
     "name": "החזיתות הצפוניות והמרכזיות (מארב, אל-ג'וף, חג'ה וא-דאלע)",
     "status": "חילופי אש ותקיפות אוויריות ויבשתיות של כוחות הממשלה נגד עמדות ומחסני נשק של החות'ים"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12301812-01",
     "title": "פגיעת טיל בליסטי של החות'ים בשכונת מגורים בתעז",
     "summary": "החות'ים שיגרו טיל בליסטי שפגע בשכונת מגורים בצפון תעז, מה שהביא לנפגעים בקרב אזרחים ולנזק ברכוש, בעוד גורמים מקומיים וממשלתיים גינו את הפעולה.",
     "axis": "פנים-תימן: מחוז תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T14:54:03+00:00",
     "last_update_at": "2026-12-30T17:36:56+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק אינו אחיד בדיווחים ונע בין פציעת עשרה אזרחים לדיווח על יותר מארבעים נפגעים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_4fcbc3a712168e62",
       "url": "https://www.sabanew.net/viewstory/158629",
       "published_at": "2026-12-30T17:36:56+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_6c439b03a72292e3",
       "url": "https://www.sabanew.net/viewstory/158628",
       "published_at": "2026-12-30T17:11:11+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_4fcbc3a712168e62",
       "url": "https://www.newarab.com/news/houthi-missile-strike-kills-and-wounds-civilians-yemens-taiz",
       "published_at": "2026-12-30T15:10:06+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_d120c2b1863e87d4",
       "url": "https://www.sabanew.net/viewstory/158609",
       "published_at": "2026-12-30T14:54:03+00:00"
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
     "id": "YEMEN-12301812-02",
     "title": "מתקפה נרחבת של כוחות ממשלת תימן להסרת המצור על תעז וקרבות במחוזות שכנים",
     "summary": "כוחות ממשלת תימן פתחו במבצע צבאי נרחב במספר חזיתות כולל תעז, לחג', מארב ואל-ג'וף כדי לפרוץ את המצור החות'י על תעז, כאשר במהלך הקרבות נהרג מפקד בכיר בצבא התימני ונכבשו מחדש מספר עמדות.",
     "axis": "פנים-תימן: תעז, לחג' ומחוזות נוספים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T16:26:39+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T16:26:39+00:00",
     "last_update_at": "2026-12-30T15:10:06+00:00",
     "what_is_not_verified": "היקף האבדות של הצדדים ומספר המבצעים הצבאיים שנמסרו על ידי דובר הצבא התימני אינם מאומתים ממקור עצמאי.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthi-missile-strike-kills-and-wounds-civilians-yemens-taiz",
       "published_at": "2026-12-30T15:10:06+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/cuba-rejects-us-drone-claims-iran-reports-hormuz-tanker-attacks",
       "published_at": "2026-12-30T07:31:03+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50843",
       "published_at": "2026-12-29T18:46:48+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-kill-senior-yemeni-army-officer-amid-taiz-offensive",
       "published_at": "2026-12-29T16:26:39+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      },
      {
       "name": "לחג', תימן",
       "lat": 13.0578,
       "lon": 44.8836
      }
     ]
    },
    {
     "id": "YEMEN-12301812-03",
     "title": "תקיפות ושיגורי טילים ומל\"טים של החות'ים לעבר מתקנים בסעודיה",
     "summary": "החות'ים הכריזו על תקיפות נגד שורת אתרי אנרגיה ונמלים בסעודיה, כולל פגיעה במכלית נפט במזח ג'אזאן ונפילת קליע בשטח סעודיה, לצד אזהרת פינוי לשבעה נמלים בים האדום.",
     "axis": "תימן - ערב הסעודית והים האדום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T07:31:03+00:00",
     "last_update_at": "2026-12-30T17:07:03+00:00",
     "what_is_not_verified": "היקף הפגיעות המדויק בארבעת האתרים הנטענים בסעודיה לא אושר רשמית על ידי סעודיה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_f7e336779e148263",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-they-attacked-four-sites-across-saudi-arabia",
       "published_at": "2026-12-30T17:07:03+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_f7e336779e148263",
       "url": "https://www.sabanew.net/viewstory/158624",
       "published_at": "2026-12-30T16:32:41+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_f7e336779e148263",
       "url": "https://www.al-monitor.com/originals/2026/12/houthis-warn-7-saudi-ports-evacuate-putting-oil-exports-risk",
       "published_at": "2026-12-30T13:12:09+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "fh_f7e336779e148263",
       "url": "https://www.france24.com/en/tanker-hit-at-saudi-arabian-port",
       "published_at": "2026-12-30T09:34:05+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_f7e336779e148263",
       "url": "https://www.newarab.com/news/cuba-rejects-us-drone-claims-iran-reports-hormuz-tanker-attacks",
       "published_at": "2026-12-30T07:31:03+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'אזאן, ערב הסעודית",
       "lat": 16.8947,
       "lon": 42.558
      },
      {
       "name": "ריאד, ערב הסעודית",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "ג'דה, ערב הסעודית",
       "lat": 21.5504,
       "lon": 39.1742
      }
     ]
    },
    {
     "id": "YEMEN-12301812-04",
     "title": "תקיפות הקואליציה נגד אתרי ייצור צבאיים של החות'ים",
     "summary": "הקואליציה בהובלת סעודיה ביצעה תקיפות אוויריות נגד מתקנים חות'יים המשמשים לייצור רכיבים לכלי טיס בלתי מאוישים ולטילים.",
     "axis": "תימן - ערב הסעודית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T07:31:03+00:00",
     "last_update_at": "2026-12-30T07:31:03+00:00",
     "what_is_not_verified": "מיקומם המדויק של אתרי הייצור שהותקפו והנזק שנגרם להם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/cuba-rejects-us-drone-claims-iran-reports-hormuz-tanker-attacks",
       "published_at": "2026-12-30T07:31:03+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12301812-05",
     "title": "קריאת מזכ\"ל האו\"ם לשחרור עובדי הארגון המוחזקים בידי החות'ים",
     "summary": "מזכ\"ל האו\"ם הפורש דרש מהרשויות החות'יות לשחרר עשרות עובדי או\"ם וסיוע הומניטרי המוחזקים במעצר שרירותי בתימן, וציין כי הדבר פוגע באספקת הסיוע לאוכלוסייה.",
     "axis": "הזירה ההומניטרית והמדינית בתימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T16:55:20+00:00",
     "last_update_at": "2026-12-30T17:23:59+00:00",
     "what_is_not_verified": "מצבם ותנאי כליאתם של 71 עובדי האו\"ם המוחזקים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/guterres-urges-houthis-free-arbitrarily-detained-un-staff",
       "published_at": "2026-12-30T17:23:59+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/outgoing-un-chief-urges-yemens-houthis-free-detained-staff",
       "published_at": "2026-12-30T16:55:20+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספר האבדות המדויק של החות'ים בפעולות צבא תימן (נטען כי נפגעו מאות לוחמים)",
    "מידת הפגיעה הממשית במתקני האנרגיה בריאד, ינבוע, נג'ראן וג'דה",
    "המספר המדויק של הנפגעים האזרחים מפגיעת הטיל הבליסטי בשכונת אום אל-קורה בתעז"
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
     "value": 3.3227,
     "unit": "ILS",
     "change_pct": 0.1,
     "source_id": "src_ecb",
     "as_of": "2026-12-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "תנועת החות'ים (אנצאר אללה)",
     "declared": [
      "תקיפת מתקני אנרגיה ונמלים בסעודיה בתגובה לפעולות נגדם",
      "דרישה לפינוי שבעה נמלים בים האדום בסעודיה"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי וצבאי על סעודיה כדי לבלום את הסיוע למתקפת ממשלת תימן",
      "הידוק המצור על תעז ושימור הישגים טריטוריאליים בדרום-מערב תימן"
     ],
     "forecast": [
      "המשך ניסיונות פגיעה בשיט ובנמלים לאורך הים האדום ושיגור כלי טיס וטילים לעומק סעודיה",
      "החרפת הלחץ הצבאי על מוקדים עירוניים בתימן כקלף מיקוח"
     ]
    },
    {
     "actor": "ממשלת תימן והקואליציה בהובלת סעודיה",
     "declared": [
      "הסרת המצור החות'י מעל העיר תעז במסגרת מבצע שחר תימן",
      "השמדת יכולות ייצור הטילים והמל\"טים של החות'ים"
     ],
     "inferred": [
      "פגיעה בצירי האספקה של החות'ים בדרום-מערב המדינה ודחיקתם מעמדות שליטה אסטרטגיות",
      "הגנה על תשתיות הנפט והתחבורה הימית והאווירית בשטח סעודיה"
     ],
     "forecast": [
      "המשך הקרבות הקרקעיים במחוזות תעז ולחג' לצד תקיפות אוויריות ממוקדות של הקואליציה",
      "קושי בהשגת הכרעה מהירה מול ביצורי החות'ים והמשך שחיקה הדדית"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/houthis-warn-7-saudi-ports-evacuate-putting-oil-exports-risk",
     "accessed_at": "2026-12-30T18:12:56+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/tanker-hit-at-saudi-arabian-port",
     "accessed_at": "2026-12-30T18:12:56+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/guterres-urges-houthis-free-arbitrarily-detained-un-staff",
     "accessed_at": "2026-12-30T18:12:56+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/outgoing-un-chief-urges-yemens-houthis-free-detained-staff",
     "accessed_at": "2026-12-30T18:12:56+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158624",
     "accessed_at": "2026-12-30T18:12:56+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50843",
     "accessed_at": "2026-12-30T18:12:56+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-30T00:43:16+00:00",
  "changes": {
   "YEMEN-12301812-01": {
    "kind": "possible",
    "prev": "טענת צבא תימן על פגיעה במאות חות'ים ובלימת התקדמותם",
    "score": 0.633
   },
   "YEMEN-12301812-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "העברת סיוע רפואי דחוף של הצלב האדום לעיר תעז הנצורה",
    "score": 1.0
   },
   "YEMEN-12301812-03": {
    "kind": "possible",
    "prev": "אזהרת ביטחון אמריקאית בסעודיה מפני איומי תקיפה חות'יים",
    "score": 0.633
   },
   "YEMEN-12301812-04": {
    "kind": "possible",
    "prev": "תקיפות הקואליציה נגד סדנאות נשק ומטרות חות'יות בתימן",
    "score": 0.467
   },
   "YEMEN-12301812-05": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-30T1757__iran-202612301757.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-30T17:57:54+00:00",
   "window": {
    "from": "2026-12-29T17:57:54+00:00",
    "to": "2026-12-30T17:57:54+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612301757"
   },
   "summary": "העימות בין איראן לבין ישראל וארצות הברית כולל מתיחות צבאית, האשמות הדדיות על חיסולים ושיבוש נתיבי סחר ימי. במקביל, נמשכים מאבקים מדיניים וביטחוניים סביב אחיזתה של איראן בזירות הפרוקסי, ובפרט מול התפתחויות בעיראק ולבנון ועיצומים אמריקניים. בישראל ובאיראן מוחלפות הצהרות תקיפות על יעדי המערכה, חסימת נתיבי שיט במפרץ ומניעת התעצמות צבאית.",
   "fronts": [
    {
     "name": "איראן מול ישראל",
     "status": "האשמות בהתנקשויות בתוך איראן, היערכות ישראלית לאיומים בלתי-קונבנציונליים ודיון על הפלת המשטר"
    },
    {
     "name": "מצר הורמוז והמפרץ",
     "status": "שיבוש התנועה הימית והצבת תנאים איראניים מוקדמים להסדרים מול ארצות הברית"
    },
    {
     "name": "הזירה העיראקית",
     "status": "מאמצי ממשלת עיראק להכפיף מיליציות פרו-איראניות למדינה מול השפעה מתמשכת של מפקדים איראנים"
    },
    {
     "name": "הזירה הלבנונית",
     "status": "תקיפות ממוקדות של צה\"ל נגד שרשראות אספקה ומשלוחי נשק עבור חזבאללה"
    }
   ],
   "events": [
    {
     "id": "IRAN-12301757-01",
     "title": "האשמות איראן על חיסול מדען ואיש בסיג בפיצוץ רכב באזור טהראן",
     "summary": "באיראן פורסם כי איש הבסיג והמדען עלי-אסע'ר אבהרי, וכן מהנדס נוסף, נהרגו בפיצוץ מכונית במחוז מלארד ממערב לטהראן, וסוכנויות הידיעות באיראן ייחסו את הפעולה לישראל.",
     "axis": "איראן-ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T11:46:52+00:00",
     "last_update_at": "2026-12-30T13:53:22+00:00",
     "what_is_not_verified": "אין אימות או קבלת אחריות ישראלית רשמית בנוגע לחיסול או למעורבות בפרויקט נשק כימי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22176294",
       "published_at": "2026-12-30T13:53:22+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-accuses-israel-assassinating-scientist-near-tehran",
       "published_at": "2026-12-30T13:40:39+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hyq5rwmzxe",
       "published_at": "2026-12-30T12:02:23+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136156",
       "published_at": "2026-12-30T12:02:16+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612300646",
       "published_at": "2026-12-30T11:55:43+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95526",
       "published_at": "2026-12-30T11:53:49+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22175447",
       "published_at": "2026-12-30T11:46:52+00:00"
      }
     ],
     "places": [
      {
       "name": "מלארד, איראן",
       "lat": 35.6668,
       "lon": 50.979
      },
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12301757-02",
     "title": "תקיפה ישראלית נגד משלוח אמל\"ח עבור חזבאללה בטריפולי",
     "summary": "צבא ישראל תקף כלי רכב אזרחי שהוביל משלוח נשק עבור ארגון חזבאללה בעיר טריפולי שבצפון לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T16:46:28+00:00",
     "last_update_at": "2026-12-30T16:46:28+00:00",
     "what_is_not_verified": "לא פורטו סוגי אמצעי הלחימה שהותקפו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/israeli-military-says-it-struck-weapons-shipment-lebanon-intended-hezbollah",
       "published_at": "2026-12-30T16:46:28+00:00"
      }
     ],
     "places": [
      {
       "name": "טריפולי, לבנון",
       "lat": 34.4374,
       "lon": 35.8349
      }
     ]
    },
    {
     "id": "IRAN-12301757-03",
     "title": "היערכות בישראל להגנה מפני אפשרות של נשק כימי איראני",
     "summary": "בפיקוד העורף החלו בגיבוש תוכניות מיגון לאוכלוסייה ולמוסדות ציבור לקראת תרחיש של נשק כימי מאיראן, לצד עמדת המודיעין כי אין איום מיידי.",
     "axis": "איראן-ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T16:52:58+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T16:52:58+00:00",
     "last_update_at": "2026-12-30T16:52:58+00:00",
     "what_is_not_verified": "מידת ההתקדמות של פרויקט כימי כלשהו באיראן.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/sycqoymgml",
       "published_at": "2026-12-30T16:52:58+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12301757-04",
     "title": "תנאי איראן לפתיחת מצר הורמוז ומגעים עם ארצות הברית",
     "summary": "סגן יו\"ר הפרלמנט באיראן הצהיר כי ארצו דוחה שיחות ישירות עם ארצות הברית עד שוושינגטון תקבל שבעה תנאים שהציבה טהראן ביחס למצר הורמוז.",
     "axis": "מצר הורמוז",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T10:42:35+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T10:42:35+00:00",
     "last_update_at": "2026-12-30T10:42:35+00:00",
     "what_is_not_verified": "פירוט שבעת התנאים המדויקים שהציבה איראן.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-rules-out-us-talks-until-seven-conditions-strait-hormuz-met",
       "published_at": "2026-12-30T10:42:35+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12301757-05",
     "title": "חסימת טיסות של אנשי משמרות המהפכה בתאילנד",
     "summary": "משרד האוצר של ארצות הברית פעל מול רשויות תאילנד לעצירת טיסות שנועדו להחזיר אנשי משמרות המהפכה ובני משפחותיהם מנופש בפוקט.",
     "axis": "סנקציות ולחץ כלכלי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T06:46:01+00:00",
     "last_update_at": "2026-12-30T06:46:01+00:00",
     "what_is_not_verified": "מספר האנשים המדויק שהושפע מהמהלך והסטטוס הנוכחי שלהם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136139",
       "published_at": "2026-12-30T06:46:01+00:00"
      }
     ],
     "places": [
      {
       "name": "פוקט, תאילנד",
       "lat": 7.9366,
       "lon": 98.3529
      }
     ]
    },
    {
     "id": "IRAN-12301757-06",
     "title": "מידע מודיעיני ישראלי על אספקת כטב\"מים איראניים לקובה",
     "summary": "פורסם כי ישראל העבירה לארצות הברית מידע מודיעיני שלפיו איראן העבירה כטב\"מים לקובה שעשויים להוות איום על אדמת ארצות הברית.",
     "axis": "איראן-ארה\"ב",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T23:21:44+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T23:21:44+00:00",
     "last_update_at": "2026-12-30T07:45:15+00:00",
     "what_is_not_verified": "האם המידע המודיעיני הוא זה שהוביל ישירות לתקיפה האמריקנית בקובה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136143",
       "published_at": "2026-12-30T07:45:15+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383968520",
       "published_at": "2026-12-29T23:21:44+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12301757-07",
     "title": "מהלכים ממשלתיים בעיראק לשילוב מיליציות פרו-איראניות",
     "summary": "ממשלת עיראק הודיעה על שילוב מיליציות המזוהות עם איראן, בהן גדודי חזבאללה ותנועת נוג'בא, תחת ארגון אל-חשד א-שעבי הממלכתי במקביל לשיחות על פירוק נשק.",
     "axis": "עיראק",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T18:51:37+00:00",
     "last_update_at": "2026-12-30T17:20:12+00:00",
     "what_is_not_verified": "האם הנשק של המיליציות והשליטה המבצעית בהן אכן יועברו בפועל לידי המדינה העיראקית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22177958",
       "published_at": "2026-12-30T17:20:12+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/30/how-close-iraq-getting-control-over-iran-aligned-kataib-hezbollah?traffic_source=rss",
       "published_at": "2026-12-30T15:56:32+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612309543",
       "published_at": "2026-12-30T12:03:17+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136147",
       "published_at": "2026-12-30T09:17:44+00:00"
      },
      {
       "source_id": "src_lwj",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.longwarjournal.org/archives/2026/12/iraq-moves-to-integrate-iran-backed-nujaba-units-as-tensions-with-tehran-rise.php",
       "published_at": "2026-12-29T18:51:37+00:00"
      }
     ],
     "places": [
      {
       "name": "בגדאד, עיראק",
       "lat": 33.3062,
       "lon": 44.3872
      }
     ]
    },
    {
     "id": "IRAN-12301757-08",
     "title": "הצהרות על יעדי הפלת המשטר האיראני במערכת הפוליטית בישראל",
     "summary": "בכנסת נשמעו דברים לפיהם תוכנית להפלת המשטר האיראני הוכנה בעבר, לצד הצהרות כי מניעת התחמשות גרעינית וכימית והפלת השלטון בטהראן צריכות להיות היעד המרכזי.",
     "axis": "איראן-ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T16:33:12+00:00",
     "last_update_at": "2026-12-30T16:59:10+00:00",
     "what_is_not_verified": "קיומה המעשי ופרטיה של תוכנית מבצעית מוכנה להפלת המשטר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/bkfcfhmz7x",
       "published_at": "2026-12-30T16:59:10+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/politics/article/22177798",
       "published_at": "2026-12-30T16:33:12+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "אחריותה הממשית של ישראל להתנקשות במדען עלי-אסע'ר אבהרי ובמהנדס במלארד",
    "מידת ההתקדמות של פרויקט נשק כימי באיראן והאיום המיידי ממנו",
    "הסכמתן בפועל של המיליציות בעיראק לוותר על נשקן העצמאי ועל הפיקוד האיראני",
    "מהות שבעת התנאים שהציבה איראן עבור פתיחת מצר הורמוז",
    "הקשר הישיר בין המודיעין הישראלי לתקיפה האמריקנית נגד כטב\"מים בקובה"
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
     "value": 3.3227,
     "unit": "ILS",
     "change_pct": 0.1,
     "source_id": "src_ecb",
     "as_of": "2026-12-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "מניעת השגת נשק גרעיני ונשק כימי בידי איראן",
      "הפלת משטר השלטון באיראן כיעד מרכזי",
      "סיכול העברות אמצעי לחימה לחזבאללה בלבנון"
     ],
     "inferred": [
      "החלשת ההשפעה האיראנית דרך לחץ מודיעיני וסיכולים ממוקדים",
      "דחיפת ארצות הברית לפעולות צבאיות וכלכליות רחבות יותר נגד איראן"
     ],
     "forecast": [
      "המשך תקיפות מנע ממוקדות בלבנון ופגיעה בנתיבי הברחות",
      "העמקת תוכניות המיגון וההגנה האזרחית מפני תרחישים לא-קונבנציונליים"
     ]
    },
    {
     "actor": "איראן",
     "declared": [
      "התניית פתיחת מצר הורמוז ביישום שבעה תנאים מול ארצות הברית",
      "דרישה מארצות הברית להכיר בהפסדה במשבר",
      "תגובה על פעולות של גורמים זרים ואי-מענה ללחצים בינלאומיים"
     ],
     "inferred": [
      "שימור השליטה במרחב האזורי באמצעות מיליציות בעיראק ובלבנון",
      "שימוש במצר הורמוז כקלף מיקוח אסטרטגי לצמצום העיצומים"
     ],
     "forecast": [
      "המשך שיבוש השיט או דחיית פתרונות דיפלומטיים במפרץ עד להשגת ויתורים",
      "הידוק פעילות ארגוני השליחים תוך ניסיון להסוות מעורבות רשמית"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "אכיפת הגבלות תנועה ועיצומים נגד אנשי משמרות המהפכה ומשפחותיהם",
      "סיכול איומי כטב\"מים ופגיעה בפעילות צבאית עוינת"
     ],
     "inferred": [
      "הימנעות מהרחבת מלחמה כוללת לצד הפעלת לחץ כלכלי וסיכולים נקודתיים",
      "בלימת התפשטות אמצעי לחימה איראניים בזירות שונות"
     ],
     "forecast": [
      "המשך הפעלת צעדים פיננסיים ומנהליים נגד בכירי השלטון האיראני",
      "התנגדות לחידוש מערכה צבאית ישירה בעצימות גבוהה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/30/how-close-iraq-getting-control-over-iran-aligned-kataib-hezbollah?traffic_source=rss",
     "accessed_at": "2026-12-30T17:57:54+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/israeli-military-says-it-struck-weapons-shipment-lebanon-intended-hezbollah",
     "accessed_at": "2026-12-30T17:57:54+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612309543",
     "accessed_at": "2026-12-30T17:57:54+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/politics/article/22177798",
     "accessed_at": "2026-12-30T17:57:54+00:00"
    },
    {
     "source_id": "src_lwj",
     "url": "https://www.longwarjournal.org/archives/2026/12/iraq-moves-to-integrate-iran-backed-nujaba-units-as-tensions-with-tehran-rise.php",
     "accessed_at": "2026-12-30T17:57:54+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-rules-out-us-talks-until-seven-conditions-strait-hormuz-met",
     "accessed_at": "2026-12-30T17:57:54+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136147",
     "accessed_at": "2026-12-30T17:57:54+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95526",
     "accessed_at": "2026-12-30T17:57:54+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383968520",
     "accessed_at": "2026-12-30T17:57:54+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/bkfcfhmz7x",
     "accessed_at": "2026-12-30T17:57:54+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-30T00:40:51+00:00",
  "changes": {
   "IRAN-12301757-01": {
    "kind": "possible",
    "prev": "התבטאות יו\"ר הפרלמנט האיראני על חיסול בכיר חזבאללה בידי ישראל",
    "score": 0.633
   },
   "IRAN-12301757-02": {
    "kind": "new"
   },
   "IRAN-12301757-03": {
    "kind": "possible",
    "prev": "האשמות אמריקניות באו\"ם על דמיון בין מערכות הנשק בקובה לנשק איראני",
    "score": 0.467
   },
   "IRAN-12301757-04": {
    "kind": "possible",
    "prev": "התייעצויות בממשל האמריקני לגבי תגובה לתקיפות במצר הורמוז",
    "score": 0.467
   },
   "IRAN-12301757-05": {
    "kind": "new"
   },
   "IRAN-12301757-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "assessment",
    "prev": "חשיפת מידע מודיעיני ישראלי בנוגע לאספקת כטב\"מים מאיראן לקובה",
    "score": 1.0
   },
   "IRAN-12301757-07": {
    "kind": "possible",
    "prev": "הגברת משלוחי נשק וכספים מאיראן למיליציית גדודי חזבאללה בעיראק",
    "score": 0.633
   },
   "IRAN-12301757-08": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-30T1801__ukraine-202612301801.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-30T18:01:54+00:00",
   "window": {
    "from": "2026-12-29T18:01:54+00:00",
    "to": "2026-12-30T18:01:54+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "ukraine-202612301801"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה נמשכת בעוצמה גבוהה עם מתקפות אוויריות נרחבות וירי טילים הדדי, שעות ספורות לפני מועד כניסתה לתוקף של הפסקת אש זמנית לרגל השנה החדשה. התקיפות הרוסיות פגעו קשות במערכות אספקת החשמל והאנרגיה במספר אזורים באוקראינה, במקביל לפגיעות שדווחו במחוזות גבול בתוך שטח רוסיה. לצד ההסלמה הצבאית, הצדדים מקדמים מהלכי חילופי שבויים בהיקף נרחב ומתאמים שיחות מדיניות עתידיות.",
   "fronts": [
    {
     "name": "מחוז קורסק והגבול הצפון-מזרחי",
     "status": "תקיפות כטב\"מים וטילים הדדיות שגרמו לנפגעים ולנזק"
    },
    {
     "name": "העורף האוקראיני ותשתיות האנרגיה",
     "status": "מתקפות טילים וכטב\"מים מסיביות שגרמו לעלטה ולפגיעה ברשתות חשמל וגז"
    },
    {
     "name": "השטחים הכבושים באוקראינה",
     "status": "תקיפות פגיעה של צבא אוקראינה נגד יעדים צבאיים וגשרים רוסיים"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12301801-01",
     "title": "החלפת מאות שבויי מלחמה בין רוסיה לאוקראינה",
     "summary": "רוסיה ואוקראינה החלו בביצוע שלב בחילופי שבויים רחבי היקף, שבמסגרתו הוחזרו מאות שבויים לבתיהם.",
     "axis": "משא ומתן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T13:10:36+00:00",
     "last_update_at": "2026-12-30T17:46:28+00:00",
     "what_is_not_verified": "המספרים המדויקים משתנים בין המקורות השונים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cm4gg0113lwwo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-30T17:46:28+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-society/4200380-third-phase-of-major-exchange-brings-350-ukrainians-home.html",
       "published_at": "2026-12-30T15:59:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-russia-swap-350-pows-each-in-first-stage-of-new-years-exchange/",
       "published_at": "2026-12-30T14:44:12+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50867",
       "published_at": "2026-12-30T14:20:22+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/s1syadfzxe",
       "published_at": "2026-12-30T13:10:36+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12301801-02",
     "title": "מתקפות אוויריות רוסיות על מתקני אנרגיה ותשתיות באוקראינה",
     "summary": "תקיפות נרחבות של טילים וכלי טיס בלתי מאוישים פגעו במתקני אנרגיה וגרמו להפסקות חשמל ושיבושים באספקה בערים שונות.",
     "axis": "תקיפות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T01:13:22+00:00",
     "last_update_at": "2026-12-30T17:46:28+00:00",
     "what_is_not_verified": "היקף הנפגעים והנזק המדויק בכל אזור",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cm4gg0113lwwo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-30T17:46:28+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/30/8070146/",
       "published_at": "2026-12-30T17:00:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/30/8070133/",
       "published_at": "2026-12-30T16:52:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-economy/4200397-eight-ukrainian-regions-hit-by-widespread-power-outages-ukrenergo.html",
       "published_at": "2026-12-30T16:20:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/30/ukraine-hit-by-huge-missile-and-drone-attack-on-eve-of-new-year-ceasefire",
       "published_at": "2026-12-30T16:02:46+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/30/explosion-near-nuclear-safety-agency-office-in-kyiv-partially-collapses-building-injures-four",
       "published_at": "2026-12-30T15:20:47+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/s1syadfzxe",
       "published_at": "2026-12-30T13:10:36+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/30/ukraine-war-briefing-russian-air-strikes-hit-kyiv-ahead-of-new-year-ceasefire",
       "published_at": "2026-12-30T01:13:22+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      },
      {
       "name": "קריבי ריה, אוקראינה",
       "lat": 47.9103,
       "lon": 33.3918
      }
     ]
    },
    {
     "id": "UKRAINE-12301801-03",
     "title": "פגיעות וקורבנות באזורי גבול ברוסיה מתקיפות אוקראיניות",
     "summary": "גורמים רשמיים ברוסיה דיווחו על נפגעים רבים ועל הרוגים כתוצאה מתקיפות אוקראיניות בעיירה לבגוב ובמחוזות סמוכים.",
     "axis": "תקיפות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T13:10:36+00:00",
     "last_update_at": "2026-12-30T16:52:57+00:00",
     "what_is_not_verified": "אופן הפגיעה המדויק וסך ההרוגים הסופי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2243677",
       "published_at": "2026-12-30T16:52:57+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2243673",
       "published_at": "2026-12-30T16:34:44+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/s1syadfzxe",
       "published_at": "2026-12-30T13:10:36+00:00"
      }
     ],
     "places": [
      {
       "name": "לבגוב, רוסיה",
       "lat": 51.6907,
       "lon": 35.284
      },
      {
       "name": "קורסק, רוסיה",
       "lat": 51.727,
       "lon": 36.1922
      },
      {
       "name": "בריאנסק, רוסיה",
       "lat": 53.2789,
       "lon": 34.3659
      }
     ]
    },
    {
     "id": "UKRAINE-12301801-04",
     "title": "שיחת טלפון בין נשיא ארצות הברית לנשיא רוסיה",
     "summary": "פוטין וטראמפ שוחחו על המלחמה, החלפות השבויים וקיום סבב שיחות משא ומתן עתידי באבו דאבי.",
     "axis": "משא ומתן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T14:20:22+00:00",
     "last_update_at": "2026-12-30T16:02:46+00:00",
     "what_is_not_verified": "פרטי השיחה המלאים מעבר להצהרות של שני הצדדים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/30/ukraine-hit-by-huge-missile-and-drone-attack-on-eve-of-new-year-ceasefire",
       "published_at": "2026-12-30T16:02:46+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2243659",
       "published_at": "2026-12-30T15:52:17+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/30/kremlin-announces-new-round-of-ukraine-peace-talks-in-january-after-putin-calls-trump",
       "published_at": "2026-12-30T15:48:21+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50878",
       "published_at": "2026-12-30T15:26:26+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50867",
       "published_at": "2026-12-30T14:20:22+00:00"
      }
     ],
     "places": [
      {
       "name": "אבו דאבי, איחוד האמירויות הערביות",
       "lat": 24.4538,
       "lon": 54.3774
      }
     ]
    },
    {
     "id": "UKRAINE-12301801-05",
     "title": "תקיפת צבא אוקראינה נגד מטרות צבאיות רוסיות בשטחים כבושים",
     "summary": "הכוחות המזוינים של אוקראינה פגעו באחד-עשר יעדים צבאיים רוסיים בשטחים כבושים, בהם גשר רכבת ומחסנים.",
     "axis": "תקיפות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T17:41:00+00:00",
     "last_update_at": "2026-12-30T17:41:00+00:00",
     "what_is_not_verified": "היקף הנזק הממשי בשטח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4200421-ukraines-defense-forces-strike-11-russian-military-targets-in-tot.html",
       "published_at": "2026-12-30T17:41:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12301801-06",
     "title": "פיצוץ במבנה משרדים בסמוך למרכז בטיחות גרעינית בקייב",
     "summary": "ארבעה בני אדם נפצעו בפיצוץ ברובע סביאטושינסקי בקייב, שלפי הודעת המשטרה נגרם משריפת סוללות במרתף ללא התרעת תקיפה אווירית.",
     "axis": "תקיפות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T15:17:51+00:00",
     "last_update_at": "2026-12-30T17:09:20+00:00",
     "what_is_not_verified": "הסיבה המוחלטת והסופית לפיצוץ",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/daytime-explosion-with-no-air-raid-alert-near-kyiv-office-of-nuclear-safety-center-injures-4/",
       "published_at": "2026-12-30T17:09:20+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-emergencies/4200398-explosion-at-kyiv-office-center-leaves-four-injured.html",
       "published_at": "2026-12-30T16:40:00+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/30/explosion-near-nuclear-safety-agency-office-in-kyiv-partially-collapses-building-injures-four",
       "published_at": "2026-12-30T15:20:47+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2243585",
       "published_at": "2026-12-30T15:17:51+00:00"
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
     "id": "UKRAINE-12301801-07",
     "title": "העברת אזרחים רוסים במסגרת שחרור עצורים אזרחיים",
     "summary": "אוקראינה העבירה אזרחים רוסים לידי רוסיה ומצפה לצעדים הדדיים מצד מוסקבה.",
     "axis": "משא ומתן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T17:00:00+00:00",
     "last_update_at": "2026-12-30T17:00:00+00:00",
     "what_is_not_verified": "זהות וכמות האזרחים שהועברו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4200402-budanov-reports-progress-on-exchange-of-civilian-detainees.html",
       "published_at": "2026-12-30T17:00:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12301801-08",
     "title": "סגירת עשרות חברות וחשבונות בנק בקירגיזסטן בשל חשש מעקיפת סנקציות",
     "summary": "שלטונות קירגיזסטן הודיעו על סגירת 96 חברות ומאות חשבונות בנק על רקע חסימות אירופיות וחשש מעקיפת סנקציות על רוסיה.",
     "axis": "סנקציות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T13:07:51+00:00",
     "last_update_at": "2026-12-30T13:07:51+00:00",
     "what_is_not_verified": "זהות החברות שנסגרו ומעורבותן המדויקת בסחר עם רוסיה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/after-eus-unprecedented-crypto-ban-kyrgyzstan-shuts-down-96-companies-amid-russia-sanctions-evasion-concerns/",
       "published_at": "2026-12-30T13:07:51+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות ערוצים צבאיים על מעבר רוסי מוחלט לשימוש בכטב\"מי נפץ סילוניים במקום מנועי בוכנה",
    "מספרם הכולל והמדויק של האסירים והשבויים שהוחלפו בכל שלב",
    "הסיבה הרשמית להסרת שירי האמן ורקה סרדוצ'קה מפלטפורמות מוזיקה רוסיות",
    "שיוך שברי כלי הטיס הבלתי מאוישים שנפלטו לחופי אסטוניה לצבא אוקראינה",
    "טענת גורמים ברוסיה כי אתר הפרודיה המקוון הופעל כפרובוקציה של המודיעין האוקראיני",
    "נתוני המטה הכללי של צבא אוקראינה בנוגע להיקף אבדות כלי הרכב הצבאיים של רוסיה בשנת 2026"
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
     "value": 1.0597,
     "unit": "USD",
     "change_pct": -0.61,
     "source_id": "src_ecb",
     "as_of": "2026-12-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "השגת הסדר יציב וארוך טווח המבטיח את ביטחונה ולא רק הפסקת אש קצרת מועד",
      "שמירה על היוזמה האסטרטגית בשדה הקרב במסגרת המערכה הצבאית"
     ],
     "inferred": [
      "הפעלת לחץ כבד על האוכלוסייה וההנהגה באוקראינה באמצעות פגיעה ממוקדת בתשתיות חשמל וגז לפני החורף",
      "שיפור עמדות המיקוח לקראת סבב השיחות הצפוי"
     ],
     "forecast": [
      "המשך שימוש בלחץ צבאי לסירוגין בין הפסקות האש המתוכננות",
      "השתתפות במשא ומתן המתוכנן באבו דאבי לקידום דרישותיה הטריטוריאליות והביטחוניות"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "השבת כל השבויים והאזרחים המוחזקים ברוסיה",
      "פגיעה צבאית ביכולות ובמתקנים של רוסיה בעומק שטחה ובשטחים הכבושים"
     ],
     "inferred": [
      "יצירת מאזן הרתעה וגביית מחיר ישיר מרוסיה באמצעות ירי טילים בליסטיים עצמאיים",
      "שימור התמיכה והסיוע הפיננסי הבינלאומי לאור עלויות המלחמה הגבוהות"
     ],
     "forecast": [
      "המשך ביצוע תקיפות ארוכות טווח נגד יעדים צבאיים ותשתיות בתוך שטח רוסיה",
      "המשך ביצוע עסקאות שחרור שבויים מול מוסקבה במקביל להיערכות לשיחות המדיניות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cm4gg0113lwwo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-30T18:01:54+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/30/ukraine-hit-by-huge-missile-and-drone-attack-on-eve-of-new-year-ceasefire",
     "accessed_at": "2026-12-30T18:01:54+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/after-eus-unprecedented-crypto-ban-kyrgyzstan-shuts-down-96-companies-amid-russia-sanctions-evasion-concerns/",
     "accessed_at": "2026-12-30T18:01:54+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/30/explosion-near-nuclear-safety-agency-office-in-kyiv-partially-collapses-building-injures-four",
     "accessed_at": "2026-12-30T18:01:54+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/30/8070133/",
     "accessed_at": "2026-12-30T18:01:54+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2243585",
     "accessed_at": "2026-12-30T18:01:54+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50867",
     "accessed_at": "2026-12-30T18:01:54+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4200402-budanov-reports-progress-on-exchange-of-civilian-detainees.html",
     "accessed_at": "2026-12-30T18:01:54+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/s1syadfzxe",
     "accessed_at": "2026-12-30T18:01:54+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-30T00:41:52+00:00",
  "changes": {
   "UKRAINE-12301801-01": {
    "kind": "new"
   },
   "UKRAINE-12301801-02": {
    "kind": "new"
   },
   "UKRAINE-12301801-03": {
    "kind": "new"
   },
   "UKRAINE-12301801-04": {
    "kind": "new"
   },
   "UKRAINE-12301801-05": {
    "kind": "new"
   },
   "UKRAINE-12301801-06": {
    "kind": "possible",
    "prev": "מתקפת טילים בליסטיים על קייב",
    "score": 0.633
   },
   "UKRAINE-12301801-07": {
    "kind": "new"
   },
   "UKRAINE-12301801-08": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-30T1824__north-202612301824.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-30T18:24:17+00:00",
   "window": {
    "from": "2026-12-29T18:24:17+00:00",
    "to": "2026-12-30T18:24:17+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612301824"
   },
   "summary": "בגזרה הצפונית מתרחבת הפעילות המבצעית הישראלית נגד העברות אמל\"ח לחזבאללה לעומק צפון לבנון, לצד חיכוך מתמשך בדרום המדינה. במקביל, בביירות גוברת המתיחות הפנימית סביב צעדי הממשלה נגד משלוחי חבלה המיוחסים לארגון. בזירה הסורית מתנהלים שינויים כלכליים לצד איתותים על שיח מדיני אפשרי, כאשר ישראל השיבה גופות של פעילי חדירה לשטח סוריה.",
   "fronts": [
    {
     "name": "צפון לבנון (טריפולי)",
     "status": "התרחבות פעילות הסיכול הישראלית לעומק לבנון נגד ניסיונות הברחת אמל\"ח"
    },
    {
     "name": "דרום לבנון",
     "status": "השלמת פעילות מבצעית והשמדת תשתיות לצד שמירה על מוכנות"
    },
    {
     "name": "הזירה הפנים-לבנונית (ביירות)",
     "status": "מתיחות פוליטית וביטחונית סביב חסימות כבישים והפגנות תומכי חזבאללה"
    },
    {
     "name": "גבול ישראל-סוריה",
     "status": "רגיעה מתוחה עם מחוות מסירת גופות חמושים ודיווחים על נכונות לשיח"
    },
    {
     "name": "צפון-מערב סוריה",
     "status": "התנתקות הדרגתית מהתלות במטבע הטורקי ומעבר למסחר בלירה סורית"
    }
   ],
   "events": [
    {
     "id": "NORTH-12301824-01",
     "title": "תקיפת אוטובוס בצפון לבנון על ידי כוחות ישראליים",
     "summary": "כלי טיס צבאי ישראלי תקף אוטובוס בעל לוחיות רישוי סוריות באזור העיר טריפולי. מצה\"ל נמסר כי האוטובוס הוביל אמצעי לחימה עבור חזבאללה, בעוד שמקורות לבנוניים דיווחו על נוסעים שנמלטו לפני שהרכב עלה באש.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T14:30:29+00:00",
     "last_update_at": "2026-12-30T17:00:08+00:00",
     "what_is_not_verified": "קיומו של משלוח נשק באוטובוס, מספר הנפגעים המדויק, ומספר הטילים ששוגרו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-military-says-it-struck-weapons-shipment-lebanon-intended",
       "published_at": "2026-12-30T17:00:08+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/israeli-military-says-it-struck-weapons-shipment-lebanon-intended-hezbollah",
       "published_at": "2026-12-30T16:46:28+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/israel-says-hezbollah-arms-shipment-hit-rare-strike-lebanons-tripoli",
       "published_at": "2026-12-30T16:07:40+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-army-strikes-bus-tripoli-northern-lebanon",
       "published_at": "2026-12-30T15:32:14+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-drone-targets-passenger-bus-in-northern-lebanon/4176043",
       "published_at": "2026-12-30T15:24:37+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50877",
       "published_at": "2026-12-30T15:23:20+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50874",
       "published_at": "2026-12-30T14:56:05+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136171",
       "published_at": "2026-12-30T14:46:40+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25935",
       "published_at": "2026-12-30T14:45:34+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/defense/article/22176946",
       "published_at": "2026-12-30T14:43:52+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/rkfvu9ffxe",
       "published_at": "2026-12-30T14:37:34+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1404023",
       "published_at": "2026-12-30T14:37:10+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95531",
       "published_at": "2026-12-30T14:30:29+00:00"
      }
     ],
     "places": [
      {
       "name": "טריפולי, לבנון",
       "lat": 34.4374,
       "lon": 35.8349
      },
      {
       "name": "בדאווי, לבנון",
       "lat": 34.4459,
       "lon": 35.8673
      }
     ]
    },
    {
     "id": "NORTH-12301824-02",
     "title": "גינוי חזבאללה לתקיפה באזור טריפולי",
     "summary": "ארגון חזבאללה פרסם הודעה שבה גינה את הפגיעה באוטובוס ליד טריפולי, הגדיר אותה כפגיעה בריבונות לבנון וטען כי הטענות בדבר הימצאות אמל\"ח על גבי האוטובוס הן שקריות וחסרות בסיס.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T18:21:22+00:00",
     "last_update_at": "2026-12-30T18:22:14+00:00",
     "what_is_not_verified": "אין אימות עצמאי לתוכן האוטובוס מעבר לגרסאות הצדדים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_928d40c47826b69f",
       "url": "https://english.almanar.com.lb/article/169887/",
       "published_at": "2026-12-30T18:22:14+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_4118b711c871c186",
       "url": "https://english.almanar.com.lb/article/169872/",
       "published_at": "2026-12-30T18:21:22+00:00"
      }
     ],
     "places": [
      {
       "name": "טריפולי, לבנון",
       "lat": 34.4374,
       "lon": 35.8349
      }
     ]
    },
    {
     "id": "NORTH-12301824-03",
     "title": "החזרת שש גופות מחבלים לסוריה",
     "summary": "ישראל העבירה לסוריה את גופותיהם של שישה חמושים שניסו לחדור לשטחה לפני כשלושה שבועות וחוסלו, במקביל לדיווחים על שיח מדיני אפשרי בין המדינות בתיווך אמריקני.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T10:41:00+00:00",
     "last_update_at": "2026-12-30T13:39:54+00:00",
     "what_is_not_verified": "האם העברת הגופות מהווה מחווה רשמית או מהלך שגרתי, ומה מידת ההתקדמות במגעים המדיניים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22176395",
       "published_at": "2026-12-30T13:39:54+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/rjqn98mzmg",
       "published_at": "2026-12-30T10:41:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12301824-04",
     "title": "הפגנות וחסימות צירים בביירות על ידי תומכי חזבאללה",
     "summary": "מפגינים המזוהים עם חזבאללה חסמו צירים מרכזיים בביירות, לרבות באמצעות הבערת צמיגים, במחאה על העברת תיק משאית חומרי הנפץ שנתפסה בדהר אל-בידר למועצה המשפטית.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T11:26:19+00:00",
     "last_update_at": "2026-12-30T12:18:53+00:00",
     "what_is_not_verified": "היקף המפגינים המדויק ומשך הזמן שבו נותרו הצירים חסומים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/30/tensions-flare-in-beirut-as-hezbollah-supporters-block-major-roads?traffic_source=rss",
       "published_at": "2026-12-30T12:18:53+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/hezbollah-supporters-block-roads-in-lebanese-capital-as-protests-enter-30th-day/4175799",
       "published_at": "2026-12-30T12:13:51+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95524",
       "published_at": "2026-12-30T11:26:19+00:00"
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
     "id": "NORTH-12301824-05",
     "title": "סיום משימת חטיבת כפיר בדרום לבנון",
     "summary": "כוחות חטיבת כפיר השלימו את פעילותם המבצעית, שכללה השמדת מאות תשתיות לחימה וטרור במרחב דרום לבנון.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T10:09:53+00:00",
     "last_update_at": "2026-12-30T10:09:53+00:00",
     "what_is_not_verified": "אין אימות בלתי תלוי להיקף התשתיות שהושמדו מעבר לדיווח הרשמי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25933",
       "published_at": "2026-12-30T10:09:53+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום לבנון",
       "lat": 33.2481,
       "lon": 35.5119
      }
     ]
    },
    {
     "id": "NORTH-12301824-06",
     "title": "מעבר לשימוש בלירה סורית והגבלת הלירה הטורקית בצפון-מערב סוריה",
     "summary": "הנחיה חדשה המחייבת ביצוע עסקאות מסחריות בלירה סורית בלבד גררה תגובות מעורבות בצפון-מערב המדינה, לאחר שנים של שימוש נרחב בלירה הטורקית בשטחים אלה.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T17:45:31+00:00",
     "last_update_at": "2026-12-30T17:45:31+00:00",
     "what_is_not_verified": "מידת האכיפה הכוללת של ההנחיה בכלל האזורים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "fh_027317720908ca60",
       "url": "https://english.enabbaladi.net/archives/2026/12/syrian-pound-mandate-wins-support-but-strains-currency-exchange-in-northern-syria/",
       "published_at": "2026-12-30T17:45:31+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-באב, סוריה",
       "lat": 36.3711,
       "lon": 37.5144
      },
      {
       "name": "אידליב, סוריה",
       "lat": 35.9302,
       "lon": 36.6353
      },
      {
       "name": "חלב, סוריה",
       "lat": 36.1992,
       "lon": 37.1637
      }
     ]
    }
   ],
   "not_verified": [
    "טענת צה\"ל כי האוטובוס שהותקף בטריפולי הכיל בפועל אמצעי לחימה",
    "הכחשת חזבאללה בדבר הימצאות נשק באוטובוס",
    "הדיווחים שלפיהם ישראל הסכימה לנסיגה משטחים מול סוריה במסגרת דיאלוג",
    "הסיבה המדויקת לפיצוצים ברובע הדאחייה בביירות (תקלה בייצור כטב\"מים או סיבה אחרת)"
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
     "value": 3.3227,
     "unit": "ILS",
     "change_pct": 0.1,
     "source_id": "src_ecb",
     "as_of": "2026-12-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "מניעת התעצמות ובנייה מחדש של כוחו הצבאי של חזבאללה",
      "הסרת איומים על אזרחי ישראל וכוחות הביטחון תוך מחויבות להסכמים קיימים"
     ],
     "inferred": [
      "שימור חופש פעולה אווירי והרחבת הסיכולים לכל רחבי לבנון",
      "יצירת מנופי לחץ על סוריה ולבנון לעצירת נתיבי האספקה"
     ],
     "forecast": [
      "המשך סיכול ממוקד של שיירות וכלי רכב חשודים בצירים המחברים את סוריה ולבנון"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "הגנה על ריבונות לבנון ומניעת הטלת כללי עימות חדשים על ידי ישראל",
      "שלילת הטענות הישראליות על שימוש בתחבורה אזרחית להעברת אמצעי לחימה"
     ],
     "inferred": [
      "שיקום יכולות צבאיות שנפגעו באמצעות הברחות מסוריה ומקורות נוספים",
      "הפעלת לחץ פוליטי פנימי בביירות למניעת פיקוח הדוק של צבא וממשלת לבנון"
     ],
     "forecast": [
      "החרפת מחאות הרחוב בלבנון וחיכוך גובר מול מנגנוני המדינה בעניין הברחות נשק"
     ]
    },
    {
     "actor": "הממשל בסוריה",
     "declared": [
      "חיוב השימוש הבלעדי בלירה הסורית במסחר וצמצום השימוש במטבעות זרים",
      "קידום תוכניות להחזרת עקורים לסגירת מחנות הפליטים"
     ],
     "inferred": [
      "השבת הריבונות הכלכלית והשלטונית באזורי הצפון על חשבון ההשפעה הטורקית",
      "בחינת אפשרויות להסדרים מול ישראל בתיווך בינלאומי"
     ],
     "forecast": [
      "העמקת תהליך הדחיקה של גורמים ומטבעות זרים מהמסחר המקומי"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/30/tensions-flare-in-beirut-as-hezbollah-supporters-block-major-roads?traffic_source=rss",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/169872/",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/israel-says-hezbollah-arms-shipment-hit-rare-strike-lebanons-tripoli",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/hezbollah-supporters-block-roads-in-lebanese-capital-as-protests-enter-30th-day/4175799",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/syrian-pound-mandate-wins-support-but-strains-currency-exchange-in-northern-syria/",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22176395",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1404023",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-military-says-it-struck-weapons-shipment-lebanon-intended",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/israeli-army-strikes-bus-tripoli-northern-lebanon",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136171",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50874",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25933",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95524",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/rjqn98mzmg",
     "accessed_at": "2026-12-30T18:24:17+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-30T00:45:23+00:00",
  "changes": {
   "NORTH-12301824-01": {
    "kind": "new"
   },
   "NORTH-12301824-02": {
    "kind": "new"
   },
   "NORTH-12301824-03": {
    "kind": "new"
   },
   "NORTH-12301824-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "חסימות כבישים והפגנות של תומכי חיזבאללה בביירות",
    "score": 1.0
   },
   "NORTH-12301824-05": {
    "kind": "possible",
    "prev": "תקרית ירי והפעלת כלי טיס בלתי מאויש בדרום לבנון",
    "score": 0.467
   },
   "NORTH-12301824-06": {
    "kind": "new"
   }
  }
 }
};
