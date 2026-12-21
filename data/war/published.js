/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-21T0624__yemen-202612210624.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-21T06:24:04+00:00",
   "window": {
    "from": "2026-12-20T06:24:04+00:00",
    "to": "2026-12-21T06:24:04+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "yemen-202612210624"
   },
   "summary": "העימות הצבאי בין תנועת החות'ים לבין הקואליציה בהובלת סעודיה והממשלה המוכרת של תימן מסלים בחילופי מהלומות חוצי גבולות. החות'ים תקפו יעדי אנרגיה ותשתיות בנמלי ג'דה וג'זאן ובאזור ריאד באמצעות כטב\"מים וטילים, בתגובה לתקיפות אוויריות סעודיות בנמל ראס עיסא, בצנעא ובחודיידה. במקביל, נמשכים קרבות פנימיים ופגיעות באזרחים במחוז תעז שבתימן.",
   "fronts": [
    {
     "name": "סעודיה - תימן (החות'ים)",
     "status": "הסלמה בתקיפות כטב\"מים וטילים של החות'ים לעבר מתקני נפט וגז, לצד תקיפות אוויריות סעודיות בתימן"
    },
    {
     "name": "פנים תימן (מחוז תעז)",
     "status": "לחימה מקומית, מצור וחילופי אש בין כוחות הממשלה לחות'ים"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12210624-01",
     "title": "תקיפת כטב\"ם חות'י נגד מתקן גז בעיר ג'דה",
     "summary": "הקואליציה בהובלת סעודיה והחות'ים דיווחו על פגיעת כטב\"ם ששוגר על ידי החות'ים במתקן של חברת הגז ח'זין, חברת בת של גאסקו, בנמל ג'דה, אשר גרמה לנזק ולשריפות.",
     "axis": "סעודיה-חות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T08:39:48+00:00",
     "last_update_at": "2026-12-21T06:03:50+00:00",
     "what_is_not_verified": "היקף הנזק והנפגעים המדויק במתקן הגז בג'דה אינו מאומת על ידי מקור עצמאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1400818",
       "published_at": "2026-12-21T06:03:50+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-attack-lpg-firm-saudi-port-jeddah",
       "published_at": "2026-12-20T19:35:46+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/two-killed-tehran-blast-one-killed-after-hezbollah-rally",
       "published_at": "2026-12-20T08:39:48+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'דה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      }
     ]
    },
    {
     "id": "YEMEN-12210624-02",
     "title": "טענות חות'יות לתקיפת מתקנים נוספים בסעודיה",
     "summary": "החות'ים טענו כי ביצעו שלוש פעולות נגד מתקנים בסעודיה, כולל תקיפת נמל ג'זאן ותחנת שאיבה של צינור הנפט מזרח-מערב באזור ריאד.",
     "axis": "סעודיה-חות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T19:35:46+00:00",
     "last_update_at": "2026-12-20T23:32:32+00:00",
     "what_is_not_verified": "עצם הפגיעה, תוצאות התקיפה והנזקים בתחנת השאיבה בריאד ובנמל ג'זאן לא אומתו באופן עצמאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158104",
       "published_at": "2026-12-20T23:32:32+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-attack-lpg-firm-saudi-port-jeddah",
       "published_at": "2026-12-20T19:35:46+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'זאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      },
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12210624-03",
     "title": "פרסום תיעוד יירוט טיל וכטב\"ם על ידי הקואליציה",
     "summary": "הקואליציה בהובלת סעודיה פרסמה סרטון שלטענתה מתעד יירוט של טיל וכלי טיס בלתי מאויש ששוגרו על ידי החות'ים.",
     "axis": "סעודיה-חות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T02:25:07+00:00",
     "last_update_at": "2026-12-21T02:25:07+00:00",
     "what_is_not_verified": "אותנטיות התיעוד ומועד הצילום המדויק אינם מאומתים מעבר להודעת הקואליציה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/21/saudi-led-coalition-releases-video-of-houthi-missile-interceptions?traffic_source=rss",
       "published_at": "2026-12-21T02:25:07+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12210624-04",
     "title": "דיווחים על הרוגים בתקיפות סעודיות בתימן ואיומי תגובה חות'יים",
     "summary": "החות'ים דיווחו על הרוגים בתקיפות סעודיות בצנעא ובמחוז חודיידה, כולל תקיפת מפעל חמצן ונמל ראס עיסא, ושיגרו איומים לתקוף נמלים סעודיים בים האדום.",
     "axis": "סעודיה-חות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T08:02:39+00:00",
     "last_update_at": "2026-12-20T19:35:46+00:00",
     "what_is_not_verified": "מספר ההרוגים המדויק ופגיעת התקיפות במפעל חמצן בצנעא לפי סוכנות הידיעות הצרפתית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-attack-lpg-firm-saudi-port-jeddah",
       "published_at": "2026-12-20T19:35:46+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/two-killed-tehran-blast-one-killed-after-hezbollah-rally",
       "published_at": "2026-12-20T08:39:48+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-182",
       "published_at": "2026-12-20T08:02:39+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      },
      {
       "name": "ראס עיסא, תימן",
       "lat": 15.1885,
       "lon": 42.6625
      },
      {
       "name": "חודיידה, תימן",
       "lat": 14.7979,
       "lon": 42.9545
      }
     ]
    },
    {
     "id": "YEMEN-12210624-05",
     "title": "דיווחים על פגיעה באזרחים ולחימה במחוז תעז",
     "summary": "מקורות רשמיים של הממשלה המוכרת בתימן דיווחו על הרוגים ופצועים מירי וצליפה חות'ית באזור תעז, לצד גינוי בינלאומי ומבצעי סיכול של כוחות הצבא.",
     "axis": "פנים-תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T14:31:23+00:00",
     "last_update_at": "2026-12-20T21:41:38+00:00",
     "what_is_not_verified": "פרטי האירועים והמספרים נמסרו רק על ידי גורמי ממשל רשמיים של תימן ללא אימות עצמאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_41b6ed4a353fe0e3",
       "url": "https://www.sabanew.net/viewstory/158103",
       "published_at": "2026-12-20T21:41:38+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_d746c1f13544d8a1",
       "url": "https://www.sabanew.net/viewstory/158102",
       "published_at": "2026-12-20T21:27:00+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_fc220c87afb3e349",
       "url": "https://www.sabanew.net/viewstory/158099",
       "published_at": "2026-12-20T19:21:08+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_5c838e6037625fbd",
       "url": "https://www.sabanew.net/viewstory/158098",
       "published_at": "2026-12-20T19:02:28+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_d1bf9f7ef55985da",
       "url": "https://www.sabanew.net/viewstory/158097",
       "published_at": "2026-12-20T18:09:59+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_83b79a30b9fcc785",
       "url": "https://www.sabanew.net/viewstory/158074",
       "published_at": "2026-12-20T14:31:23+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    }
   ],
   "not_verified": [
    "טענת החות'ים בדבר עשרה הרוגים בתקיפות סעודיות בצנעא",
    "טענת ערוץ אל-מסירה על תקיפת מפעל חמצן בצנעא וארבעה הרוגים בחודיידה (סוכנות הידיעות הצרפתית ציינה שלא אומת)",
    "מידת הנזק והפגיעה בתחנת השאיבה בריאד ובנמל ג'זאן"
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
     "value": 3.3173,
     "unit": "ILS",
     "change_pct": -1.39,
     "source_id": "src_ecb",
     "as_of": "2026-12-18T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "תקיפת נמלי הים האדום ומתקני אנרגיה בסעודיה כתגובה לתקיפת נמל ראס עיסא"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי וביטחוני על ערב הסעודית במטרה לעצור את פעילותה הצבאית בתימן"
     ],
     "forecast": [
      "המשך ניסיונות שיגור כטב\"מים וטילים לעבר תשתיות קריטיות בסעודיה"
     ]
    },
    {
     "actor": "הקואליציה בהובלת סעודיה והממשלה התימנית",
     "declared": [
      "תגובה נחרצת לתקיפות החות'ים נגד אזרחים ותשתיות אזרחיות בסעודיה"
     ],
     "inferred": [
      "פגיעה ביכולות השיגור והשליטה של החות'ים בנמלים ובבירה צנעא והגנה על מתקני האנרגיה הסעודיים"
     ],
     "forecast": [
      "תקיפות אוויריות נוספות של הקואליציה על יעדים צבאיים ותשתיות שבשליטת החות'ים בתימן"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/21/saudi-led-coalition-releases-video-of-houthi-missile-interceptions?traffic_source=rss",
     "accessed_at": "2026-12-21T06:24:04+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1400818",
     "accessed_at": "2026-12-21T06:24:04+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-182",
     "accessed_at": "2026-12-21T06:24:04+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/two-killed-tehran-blast-one-killed-after-hezbollah-rally",
     "accessed_at": "2026-12-21T06:24:04+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158074",
     "accessed_at": "2026-12-21T06:24:04+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-20T15:59:03+00:00",
  "changes": {
   "YEMEN-12210624-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעת כטב\"ם חות'י במתקן גז בעיר ג'דה בסעודיה",
    "score": 1.0
   },
   "YEMEN-12210624-02": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "הצהרת החות'ים על תקיפת תחנות כוח ותשתיות אנרגיה בסעודיה",
    "score": 0.817
   },
   "YEMEN-12210624-03": {
    "kind": "possible",
    "prev": "פעולת הקואליציה בנמל ראס עיסא ויירוט כלי שיט",
    "score": 0.467
   },
   "YEMEN-12210624-04": {
    "kind": "possible",
    "prev": "איום חות'י לתקוף נמלים סעודיים ודרישה לפינויים",
    "score": 0.4
   },
   "YEMEN-12210624-05": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "הודעת צבא תימן על פגיעה במאות יעדים ופעילי חות'ים",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-21T0611__iran-202612210611.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-21T06:11:10+00:00",
   "window": {
    "from": "2026-12-20T06:11:10+00:00",
    "to": "2026-12-21T06:11:10+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612210611"
   },
   "summary": "העימות בין איראן לבין ארה\"ב וישראל מתמקד במצור ימי ופגיעה בכלי שיט במצר הורמוז, לצד שיבושים קשים במשק האנרגיה האיראני. במקביל, פיצוץ רכב סמוך לטהראן שבו נהרגו שני בני אדם יצר חשד לפעולת סיכול ממוקד נגד גורמי טכנולוגיה וטילים באיראן, בעוד צה\"ל הכחיש מעורבות. בחזית הלבנונית גובר הלחץ הפנימי והאמריקאי על חזבאללה לפירוקו מנשק, מה שהוביל להפגנות המוניות ואירועי ירי קטלניים בביירות.",
   "fronts": [
    {
     "name": "הזירה הימית במצר הורמוז",
     "status": "הסלמה הכוללת מצור ימי אמריקאי, פגיעות במוקשים ימיים והצתת מכליות נפט"
    },
    {
     "name": "החזית החשאית והסיכולים באיראן",
     "status": "מתיחות וחקירת פיצוץ רכב בקרבת טהראן שגרם למות מומחה טכנולוגי"
    },
    {
     "name": "הזירה הפוליטית-ביטחונית בלבנון",
     "status": "הסלמה אלימה בעקבות מחאות חזבאללה מול מאמצי הממשלה לפירוקו מנשק"
    },
    {
     "name": "הציר המדיני-צבאי ישראל-ארה\"ב מול איראן",
     "status": "תיאום אסטרטגי לקראת פגישת הנהגה והכרעות לגבי פעולה מול תוכנית הגרעין"
    }
   ],
   "events": [
    {
     "id": "IRAN-12210611-01",
     "title": "פיצוץ כלי רכב ומותם של שני בני אדם באזור טהראן",
     "summary": "רכב התפוצץ במחוז טהראן וגרם למותם של שני אנשים, כאשר בדיווחים שונים נטען כי מדובר במדען או מנהל בחברת טכנולוגיה, וגורמים באיראן בודקים חשד לחיסול ממוקד.",
     "axis": "איראן - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T08:30:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T11:27:07+00:00",
     "last_update_at": "2026-12-21T04:47:03+00:00",
     "what_is_not_verified": "זהות ההרוגים המדויקת (האם מדען טילים, מומחה תקשורת או מנהל חברה ונהגו), סיבת הפיצוץ והגורם האחראי לו אינם מאומתים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/21/israel-suspected-in-iranian-scientist-assassination?traffic_source=rss",
       "published_at": "2026-12-21T04:47:03+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hjzngshwqx",
       "published_at": "2026-12-20T22:15:41+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hy3tu5b11qx",
       "published_at": "2026-12-20T18:16:25+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22106353",
       "published_at": "2026-12-20T16:26:24+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1400661",
       "published_at": "2026-12-20T15:18:33+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612206529",
       "published_at": "2026-12-20T14:51:26+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135592",
       "published_at": "2026-12-20T14:49:57+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135589",
       "published_at": "2026-12-20T13:32:27+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95421",
       "published_at": "2026-12-20T12:54:32+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50609",
       "published_at": "2026-12-20T12:50:13+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135588",
       "published_at": "2026-12-20T12:48:43+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50606",
       "published_at": "2026-12-20T11:47:05+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135587",
       "published_at": "2026-12-20T11:42:36+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135585",
       "published_at": "2026-12-20T11:27:07+00:00"
      }
     ],
     "places": [
      {
       "name": "ספאדאשת, איראן",
       "lat": 35.6924,
       "lon": 50.8483
      },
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
     "id": "IRAN-12210611-02",
     "title": "פגיעות במכליות ואירועי פיצוץ במצר הורמוז",
     "summary": "ספינות מסחר ומכליות נפגעו ממוקשים ימיים או מקליעים לא מזוהים במצר הורמוז וממזרח לו, ועלו באש תחת מצור ימי אמריקאי מתמשך.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T08:02:39+00:00",
     "last_update_at": "2026-12-21T05:56:29+00:00",
     "what_is_not_verified": "הגורם המדויק לשיגור הקליעים או להנחת המוקשים והמספר הכולל של כלי השיט שנפגעו אינם מאומתים באופן עצמאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "fh_5ee0ec92335f252f",
       "url": "https://www.maariv.co.il/breaking-news/article-1400817",
       "published_at": "2026-12-21T05:56:29+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_5ee0ec92335f252f",
       "url": "https://en.irna.ir/news/86355674/Violating-tanker-catches-fire-east-of-Strait-of-Hormuz-Iranian",
       "published_at": "2026-12-21T05:31:24+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "fh_5ee0ec92335f252f",
       "url": "https://www.iranintl.com/en/202612212278",
       "published_at": "2026-12-21T02:30:02+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_5ee0ec92335f252f",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/21/iran-war-live-araghchi-says-iranians-will-not-kneel-despite-us-sanctions?traffic_source=rss",
       "published_at": "2026-12-21T00:00:00+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_5ee0ec92335f252f",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-182",
       "published_at": "2026-12-20T08:02:39+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12210611-03",
     "title": "הפגנת ענק ועימותים קטלניים בביירות על רקע דרישות לפירוק חזבאללה",
     "summary": "כמאתיים אלף מפגינים תומכי חזבאללה התכנסו במרכז ביירות במחאה נגד הממשלה, אירוע שבו נהרג אדם אחד מירי לאחר אזהרות הנהגת הארגון כי לפעולותיהם אין גבולות.",
     "axis": "לבנון - חזבאללה - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T08:30:52+00:00",
     "last_update_at": "2026-12-21T02:00:16+00:00",
     "what_is_not_verified": "זהות היורים לעבר המפגינים אינה מאומתת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/21/beirut-anti-government-protest-hezbollah-lebanon",
       "published_at": "2026-12-21T02:00:16+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612213671",
       "published_at": "2026-12-21T01:24:21+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/major-beirut-rally-hezbollah-chief-says-protest-movement-has-no-limits",
       "published_at": "2026-12-20T10:30:22+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261220-hezbollah-steps-up-beirut-protests-with-rally-near-lebanese-pm-s-office",
       "published_at": "2026-12-20T08:30:52+00:00"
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
     "id": "IRAN-12210611-04",
     "title": "אזהרת הרמטכ\"ל האיראני מפני עימות צבאי ישיר מול צבא ארה\"ב",
     "summary": "מפקד הצבא האיראני עלי עבדאללהי הזהיר כי חידוש הלחימה יעמיד את כוחות צבא ארה\"ב בסכנה מוגברת, וטען כי המערכה פגעה במאגרי התחמושת ובציוד של האמריקאים.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T05:18:44+00:00",
     "last_update_at": "2026-12-20T08:02:39+00:00",
     "what_is_not_verified": "מידת הנזק בפועל לכוחות, לציוד ולמאגרים של צבא ארה\"ב אינה מאומתת",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-182",
       "published_at": "2026-12-20T08:02:39+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irans-military-chief-warns-greater-risk-us-troops-if-war-resumes",
       "published_at": "2026-12-20T05:18:44+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12210611-05",
     "title": "היערכות לפגישת ראש ממשלת ישראל ונשיא ארה\"ב בנושא איראן",
     "summary": "ראש ממשלת ישראל גדי איזנקוט צפוי להיוועד עם נשיא ארה\"ב דונלד טראמפ לדיונים שיעסקו בהמשך המערכה מול איראן, בסוגיית הגרעין ובהסדרים אזוריים.",
     "axis": "ישראל - ארה\"ב - איראן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T04:38:23+00:00",
     "last_update_at": "2026-12-20T21:22:14+00:00",
     "what_is_not_verified": "חלוקת האחריות המבצעית העתידית בנוגע לפעולה נגד מתקני הגרעין האיראניים",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22107711",
       "published_at": "2026-12-20T21:22:14+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383966765",
       "published_at": "2026-12-20T19:35:11+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22106854",
       "published_at": "2026-12-20T18:13:58+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/rubio-says-trump-and-eisenkot-discuss-regional-issues",
       "published_at": "2026-12-20T04:38:23+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12210611-06",
     "title": "אישור מינוי שר נפט באיראן על רקע משבר אנרגיה ומצור ימי",
     "summary": "הפרלמנט בטהראן אישר את מינויו של חמיד בווארד לשר הנפט בעת שאיראן מתמודדת עם מצור ימי אמריקאי, פגיעות בתשתיות ייצור, שיבושי חשמל והשבתות נרחבות.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T10:08:48+00:00",
     "last_update_at": "2026-12-21T03:39:27+00:00",
     "what_is_not_verified": "היכולת להשיב בפועל שמונים אחוזים מכושר ייצור האנרגיה בתוך 48 שעות אינה מאומתת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612191780",
       "published_at": "2026-12-21T03:39:27+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/20/who-is-irans-new-oil-minister-hamid-bovard?traffic_source=rss",
       "published_at": "2026-12-20T20:19:08+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612206043",
       "published_at": "2026-12-20T18:26:00+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irans-parliament-approves-hamid-bovard-oil-minister",
       "published_at": "2026-12-20T10:08:48+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    }
   ],
   "not_verified": [
    "זהותם המדויקת של שני ההרוגים בפיצוץ הרכב ממערב לטהראן (פרשאד לאהותי, חוסיין שהראבי פראהאני או מנהל חברה ונהגו)",
    "הגורם האחראי לפיצוץ הרכב באיראן, כאשר גורמי ביטחון באיראן חושדים בישראל בעוד צה\"ל הכחיש מעורבות",
    "מספר כלי השיט המדויק שנפגעו במצר הורמוז והגורם שהניח את המוקשים או ירה את הקליעים",
    "הטענה לפיה כלי טיס בלתי מאויש שוגר מאיראן",
    "ההערכה האיראנית לפיה 80% מכושר ייצור הנפט שנפגע ישוקם בתוך 48 שעות"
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
     "value": 3.3173,
     "unit": "ILS",
     "change_pct": -1.39,
     "source_id": "src_ecb",
     "as_of": "2026-12-18T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "המשך פיתוח טכנולוגי ועמידה איתנה מול לחצים וסנקציות אמריקאיות מבלי להיכנע",
      "שיקום תשתיות ייצור הנפט שנפגעו במלחמה מול ארה\"ב בתוך 48 שעות",
      "אזהרת כוחות ארה\"ב מפני חידוש העימות הצבאי שיוביל לפגיעה באנשיהם ובמאגריהם"
     ],
     "inferred": [
      "עקיפת המצור הימי האמריקאי באמצעות חיפוש נתיבי ייצוא חלופיים וזיקוק נפט מקומי",
      "הפעלת לחץ כלכלי וביטחוני במצר הורמוז לשיבוש תנועת המכליות במפרץ"
     ],
     "forecast": [
      "המשך ספיגת מחסור באנרגיה והשבתות משק במידה והמצור הכלכלי והימי לא יוסר",
      "ניסיונות להאצת פרויקטים טכנולוגיים וביטחוניים למרות פגיעות אפשריות בכוח אדם"
     ]
    },
    {
     "actor": "ארה\"ב",
     "declared": [
      "קידום הסדרי שלום וביטחון אזוריים בלבנון, בסוריה וברצועת עזה",
      "הפעלת לחץ לפירוק חזבאללה מנשקו ומפעילותו הצבאית בלבנון"
     ],
     "inferred": [
      "המשך חניקת הכלכלה האיראנית באמצעות אכיפת מצור ימי והגבלת ייצוא הנפט",
      "בחינת היקף המעורבות הצבאית הישירה בעימות מול איראן ומול תוכנית הגרעין שלה"
     ],
     "forecast": [
      "המשך תיאום ביטחוני הדוק עם ישראל תוך ניסיון להגביל הסלמה אזורית כוללת"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "מניעת השגת נשק גרעיני בידי איראן"
     ],
     "inferred": [
      "שאיפה לשמר מחויבות ושותפות מבצעית מלאה של ארה\"ב לתקיפה באיראן ולהגנה",
      "פגיעה ביכולות טכנולוגיות וצבאיות איראניות בתחומי הטילים והלוויינים"
     ],
     "forecast": [
      "היערכות לאפשרות של פעולה צבאית עצמאית אם ארה\"ב לא תשתתף במבצע ישיר"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "ניהול מאבק והפגנות חסרות גבולות נגד החלטות הממשלה הלבנונית לפעול לפירוקו",
      "התנגדות למה שהוגדר כחסות והשפעה אמריקאית על השלטון בלבנון"
     ],
     "inferred": [
      "שימור כוחו הצבאי ומעמדו הפוליטי בלבנון למרות לחצי ארה\"ב והממשל המקומי"
     ],
     "forecast": [
      "החרפת העימותים הפנימיים בלבנון אם יקודמו צעדים ממשלתיים נוספים להגבלת נשקו"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/20/who-is-irans-new-oil-minister-hamid-bovard?traffic_source=rss",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/major-beirut-rally-hezbollah-chief-says-protest-movement-has-no-limits",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261220-hezbollah-steps-up-beirut-protests-with-rally-near-lebanese-pm-s-office",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/21/beirut-anti-government-protest-hezbollah-lebanon",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612206043",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86355674/Violating-tanker-catches-fire-east-of-Strait-of-Hormuz-Iranian",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22106854",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1400817",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irans-parliament-approves-hamid-bovard-oil-minister",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135585",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50606",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95421",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383966765",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hy3tu5b11qx",
     "accessed_at": "2026-12-21T06:11:10+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-20T15:48:17+00:00",
  "changes": {
   "IRAN-12210611-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פיצוץ רכב וחיסול מומחה בכיר מערבית לטהראן",
    "score": 1.0
   },
   "IRAN-12210611-02": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "התלקחות מכליות נפט במצרי הורמוז",
    "score": 1.0
   },
   "IRAN-12210611-03": {
    "kind": "possible",
    "prev": "הצהרת תמיכה של מנהיג חזבאללה באיראן בעקבות סדרי עדיפויות בהסכמים",
    "score": 0.633
   },
   "IRAN-12210611-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "אזהרת הרמטכ\"ל האיראני מפני עימות צבאי מחודש מול ארצות הברית",
    "score": 1.0
   },
   "IRAN-12210611-05": {
    "kind": "new"
   },
   "IRAN-12210611-06": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "אישור שר הנפט האיראני בפרלמנט על רקע מצור ימי אמריקאי ונזקי מלחמה",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-21T0613__ukraine-202612210613.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-21T06:13:20+00:00",
   "window": {
    "from": "2026-12-20T06:13:20+00:00",
    "to": "2026-12-21T06:13:20+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "ukraine-202612210613"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה מתאפיינת בחילופי מהלומות עמוקות, כולל תקיפות אוקראיניות על גשר קרים ועומק רוסיה לצד מתקפות כטב\"מים וטילים רוסיות על ערים ותשתיות באוקראינה. בחזית היבשתית כוחות רוסיה מפעילים לחץ כבד בציר דונצק לעבר סלוביאנסק וקרמטורסק, בזמן שברקע מתנהלים מגעים להפוגות אש קצרות סביב החגים בתיווך אמריקני. במקביל נמשך המאמץ האוקראיני לגיוס סיוע כלכלי וצבאי מערבי והידוק שיתוף הפעולה המבצעי עם מדינות אירופה.",
   "fronts": [
    {
     "name": "חזית דונצק (סלוביאנסק וקרמטורסק)",
     "status": "לחץ רוסי גובר והתקדמות איטית של כוחות רוסיה לעבר הערים, תוך קריאות לפינוי אזרחים"
    },
    {
     "name": "חזית זפוריז'יה",
     "status": "תקיפות אוויריות רוסיות אינטנסיביות על העיר זפוריז'יה ללא עדות לפריצה קרקעית"
    },
    {
     "name": "חצי האי קרים ומצר קרץ'",
     "status": "תקיפות כטב\"מים וטילים אוקראיניות שהביאו להשבתת תנועת הרכבות בגשר קרים"
    },
    {
     "name": "עומק רוסיה ודרום רוסיה",
     "status": "כוננות מתמדת ודיווחים על שיגורי כטב\"מים וטילים לעבר קרסנודאר ומוסקבה"
    },
    {
     "name": "מרחב הים השחור",
     "status": "הסלמה הכוללת טענות לפגיעה בכלי שיט מסחריים בסמוך למים טריטוריאליים של נאט\"ו"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12210613-01",
     "title": "מתקפת כטב\"מים רוסית נרחבת על אוקראינה ויירוט מרביתם",
     "summary": "כוחות רוסיה שיגרו 126 כטב\"מים מדגמי שאהד, גרברה וכלי הטעיה. מערכות ההגנה של אוקראינה יירטו או שיבשו 101 מהם, כאשר נרשמו פגיעות בעשרה מוקדים ונפילות שברי יירוט בחמישה מוקדים.",
     "axis": "חזית האוויר באוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T05:41:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T05:41:00+00:00",
     "last_update_at": "2026-12-21T05:41:00+00:00",
     "what_is_not_verified": "היקף הנזק המדויק בכל המוקדים שנפגעו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/21/8068674/",
       "published_at": "2026-12-21T05:41:00+00:00"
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
       "name": "הוורדייסקה, קרים",
       "lat": 45.1157,
       "lon": 34.0239
      }
     ]
    },
    {
     "id": "UKRAINE-12210613-02",
     "title": "מתקפה אוקראינית משולבת על גשר קרים והשבתת תנועת הרכבות",
     "summary": "תקיפה אוקראינית באמצעות כטב\"מים וטילים פגעה במסילת הרכבת של גשר קרים. הרשויות הרוסיות עצרו את תנועת הרכבות לצורך בדיקת נזקים ועבודות תיקון.",
     "axis": "חצי האי קרים / מצר קרץ'",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T15:28:15+00:00",
     "last_update_at": "2026-12-21T01:15:32+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת למבנה הגשר והאם המסילה נהרסה כליל או ניתנת לשיקום מהיר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2238575",
       "published_at": "2026-12-21T01:15:32+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2238567",
       "published_at": "2026-12-21T00:04:08+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cxnvvyqjeldzo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-20T22:19:15+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-ukraine-claims-destruction-of-crimean-bridge-rail-line-in-overnight-attack-as-blackout-hits-occupied-peninsula/",
       "published_at": "2026-12-20T18:29:13+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50619",
       "published_at": "2026-12-20T18:03:20+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/20/8068635/",
       "published_at": "2026-12-20T17:29:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/20/ukraine-fresh-attack-kerch-bridge-russia-europe-tensions",
       "published_at": "2026-12-20T15:28:15+00:00"
      }
     ],
     "places": [
      {
       "name": "מצר קרץ', קרים",
       "lat": 45.281,
       "lon": 36.5492
      }
     ]
    },
    {
     "id": "UKRAINE-12210613-03",
     "title": "תקיפות רוסיות קטלניות בעיר זפוריז'יה",
     "summary": "חמישה בני אדם נהרגו ולפחות 12 נפצעו בסדרת תקיפות רוסיות על רובעי העיר זפוריז'יה. הממשל המקומי הצהיר כי המתקפות אינן מעידות על התקדמות קרקעית לעבר העיר.",
     "axis": "חזית זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T17:50:00+00:00",
     "last_update_at": "2026-12-20T18:53:00+00:00",
     "what_is_not_verified": "אין אימות עצמאי של גופי חקירה בינלאומיים לנתוני הנפגעים מעבר לדיווחי הרשות המקומית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/20/8068639/",
       "published_at": "2026-12-20T18:53:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/20/8068637/",
       "published_at": "2026-12-20T17:50:00+00:00"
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
     "id": "UKRAINE-12210613-04",
     "title": "הפעלת התרעות ומתקפת כטב\"מים בדרום רוסיה",
     "summary": "התרעות כטב\"מים הופעלו במחוז קרסנודאר שבדרום רוסיה, והרשויות המקומיות המליצו להורים להשאיר את ילדיהם בבתים.",
     "axis": "דרום רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T05:45:28+00:00",
     "last_update_at": "2026-12-21T05:45:28+00:00",
     "what_is_not_verified": "כמות הכטב\"מים ששוגרו לעבר שטח רוסיה והיקף היירוטים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/drone-attacks-reported-across-southern-russia-krasnodar-advises-children-to-stay-home-from-school/",
       "published_at": "2026-12-21T05:45:28+00:00"
      }
     ],
     "places": [
      {
       "name": "קרסנודאר, רוסיה",
       "lat": 45.0352,
       "lon": 38.9772
      }
     ]
    },
    {
     "id": "UKRAINE-12210613-05",
     "title": "קריאה לפינוי תושבים מסלוביאנסק לקראת הפוגת חג מתוכננת",
     "summary": "ראש עיריית סלוביאנסק קרא לאלפי התושבים שנותרו, ובהם מאות ילדים, להתפנות מהעיר בחסות הפוגת אש זמנית בת 48 שעות המתוכננת לחג המולד.",
     "axis": "חזית דונצק",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T00:58:39+00:00",
     "last_update_at": "2026-12-21T02:33:00+00:00",
     "what_is_not_verified": "האם שני הצדדים אכן ינצרו את האש בפועל במהלך המועד שנקבע",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-society/4197280-pope-hopes-truce-between-ukraine-and-russia-will-pave-the-way-for-full-ceasefire.html",
       "published_at": "2026-12-21T02:33:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/pope-leo-xiv-urges-russia-ukraine-to-honor-holiday-ceasefires/",
       "published_at": "2026-12-21T02:25:42+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/21/ukraine-war-briefing-families-evacuate-sloviansk-christmas-truce",
       "published_at": "2026-12-21T00:58:39+00:00"
      }
     ],
     "places": [
      {
       "name": "סלוביאנסק, אוקראינה",
       "lat": 48.8523,
       "lon": 37.6058
      },
      {
       "name": "קרמטורסק, אוקראינה",
       "lat": 48.7389,
       "lon": 37.5844
      }
     ]
    },
    {
     "id": "UKRAINE-12210613-06",
     "title": "טענה רוסית לשיגור טיל אוקראיני לעבר מוסקבה",
     "summary": "דיווח על טענות מצד גורמים רוסיים לפיהן אוקראינה שיגרה טיל נ\"מ מוסב מדגם S-200 לעבר מוסקבה.",
     "axis": "מרכז רוסיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T12:54:29+00:00",
     "last_update_at": "2026-12-20T12:54:29+00:00",
     "what_is_not_verified": "עצם השיגור, סוג הטיל, נקודת הפגיעה או היירוט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50610",
       "published_at": "2026-12-20T12:54:29+00:00"
      }
     ],
     "places": [
      {
       "name": "מוסקבה, רוסיה",
       "lat": 55.7505,
       "lon": 37.6175
      }
     ]
    },
    {
     "id": "UKRAINE-12210613-07",
     "title": "טענה לתקיפת ספינות מסחריות סמוך לחופי רומניה",
     "summary": "נשיא רומניה האשים את רוסיה בפגיעה בשלוש ספינות מסחר סמוך לחופי ארצו, שתיים מהן בתוך המים הטריטוריאליים של המדינה החברה בנאט\"ו.",
     "axis": "הים השחור",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T05:48:06+00:00",
     "last_update_at": "2026-12-20T06:13:20+00:00",
     "what_is_not_verified": "זהות המשגרים והוכחות פורנזיות לפגיעה בספינות בתוך המים הרומניים",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383966768",
       "published_at": "2026-12-20T05:48:06+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12210613-08",
     "title": "התחייבות לחבילות סיוע תקציבי לאוקראינה מקנדה והאיחוד האירופי",
     "summary": "נשיא אוקראינה הודיע על התחייבות קנדית להעברת מענק של 3.15 מיליארד דולר לתמיכה בתקציב המדינה, לצד כספים נוספים שהאיחוד האירופי צפוי להעביר.",
     "axis": "סיוע בינלאומי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T21:47:01+00:00",
     "last_update_at": "2026-12-21T00:58:39+00:00",
     "what_is_not_verified": "לוחות הזמנים המדויקים ותנאי ההעברה של כלל הכספים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/21/ukraine-war-briefing-families-evacuate-sloviansk-christmas-truce",
       "published_at": "2026-12-21T00:58:39+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/canada-to-provide-3-15-billion-to-help-support-ukraines-2027-budget-zelensky-says/",
       "published_at": "2026-12-20T21:47:01+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12210613-09",
     "title": "אישור אמנת ועדת התביעות הבינלאומית בגרמניה",
     "summary": "גרמניה אשררה את האמנה להקמת ועדת תביעות בינלאומית לפיצוי נזקי המלחמה באוקראינה, ובכך הפכה למדינה ה-15 שעושה כן.",
     "axis": "דיפלומטיה ומשפט בינלאומי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T16:33:00+00:00",
     "last_update_at": "2026-12-21T04:25:00+00:00",
     "what_is_not_verified": "המועד שבו יצטרפו עשר המדינות הנוספות הנדרשות להפעלת הוועדה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_32b5db4cd408861e",
       "url": "https://www.ukrinform.net/rubric-polytics/4197333-fm-sybiha-welcomes-germanys-ratification-of-convention-establishing-international-claims-commission-for-ukraine.html",
       "published_at": "2026-12-21T04:25:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_32b5db4cd408861e",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/20/8068633/",
       "published_at": "2026-12-20T16:33:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12210613-10",
     "title": "התרחבות שיתוף הפעולה הצבאי בין צבא גרמניה לאוקראינה",
     "summary": "מפקד צבא היבשה הגרמני חתם על הצהרת כוונות להעמקת שיתוף הפעולה עם צבא אוקראינה במטרה להטמיע לקחים מבצעיים בתחומי הכטב\"מים, הדיגיטציה וניהול שדה הקרב.",
     "axis": "סיוע צבאי ושיתוף פעולה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T18:23:00+00:00",
     "last_update_at": "2026-12-21T04:50:00+00:00",
     "what_is_not_verified": "היקף היישום המעשי של הדוקטרינה החדשה בצבא הגרמני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4197334-russia-is-not-invincible-ukraine-must-be-supported-with-all-available-means-future-bundeswehr-chief.html",
       "published_at": "2026-12-21T04:50:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4197298-bundeswehr-incorporates-ukraines-combat-experience-into-new-army-doctrine.html",
       "published_at": "2026-12-21T03:24:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/20/8068638/",
       "published_at": "2026-12-20T18:23:00+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת רוסיה על יירוט טיל אוקראיני מסוג S-200 מעל מוסקבה",
    "טענת נשיא רומניה בדבר תקיפה רוסית מכוונת של שלוש ספינות מול חופי רומניה",
    "מספר האבדות המדויק של שני הצדדים (טענות אוקראינה ל-1,950 נפגעים רוסים ביממה, וטענות רוסיות ל-7,000 נפגעים אוקראינים בשבוע)",
    "הדיווח על נוכחות כ-7,000 שכירי חרב מקולומביה הפועלים באוקראינה",
    "ההערכות בדבר השמדה מוחלטת או רמת הנזק המבני המדויקת של מסילת גשר קרים",
    "קיום בפועל של הפסקת האש המתוכננת לחג המולד והיקף ההפרות שלה"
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
     "value": 1.0704,
     "unit": "USD",
     "change_pct": -0.07,
     "source_id": "src_ecb",
     "as_of": "2026-12-18T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "הגנה על הריבונות והשלמות הטריטוריאלית של המדינה",
      "הקמת מנגנוני פיצוי בינלאומיים למיצוי הדין עם רוסיה על נזקי המלחמה",
      "הבטחת סיוע תקציבי וביטחוני בינלאומי לשנים 2026 ו-2027"
     ],
     "inferred": [
      "פגיעה בצירי האספקה הלוגיסטיים של רוסיה בקרים באמצעות השבתת גשר קרץ'",
      "העברת עומס המלחמה לעומק השטח הרוסי כדי לשחוק את יכולות האויב"
     ],
     "forecast": [
      "המשך מיקוד התקיפות בתשתיות אסטרטגיות של רוסיה בחצי האי קרים ובדרום המדינה",
      "החרפת הקושי בהגנה על ערי החזית במזרח ללא תוספת מהירה של חימוש ומערכות יירוט"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "כיבוש מלא של כל מחוז דונצק במזרח אוקראינה",
      "הסרת האיום הנשקף מגורמים עוינים והגנה על התשתיות בקרים ובדרום רוסיה"
     ],
     "inferred": [
      "שחיקת מערכות ההגנה האווירית והמורל האזרחי באוקראינה באמצעות מתקפות כטב\"מים המוניות",
      "יצירת מנופי לחץ על מדינות אירופה ונאט\"ו באזור הים השחור כדי להחליש את התמיכה בקייב"
     ],
     "forecast": [
      "המשך הפעלת לחץ כבד על הצירים לסלוביאנסק וקרמטורסק לפני כניסת הפוגות אפשריות",
      "האצת מאמצי השיקום והמיגון של גשר קרים מפני תקיפות נשנות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cxnvvyqjeldzo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-21T06:13:20+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/21/ukraine-war-briefing-families-evacuate-sloviansk-christmas-truce",
     "accessed_at": "2026-12-21T06:13:20+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/canada-to-provide-3-15-billion-to-help-support-ukraines-2027-budget-zelensky-says/",
     "accessed_at": "2026-12-21T06:13:20+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/20/8068638/",
     "accessed_at": "2026-12-21T06:13:20+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2238567",
     "accessed_at": "2026-12-21T06:13:20+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50610",
     "accessed_at": "2026-12-21T06:13:20+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4197298-bundeswehr-incorporates-ukraines-combat-experience-into-new-army-doctrine.html",
     "accessed_at": "2026-12-21T06:13:20+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383966768",
     "accessed_at": "2026-12-21T06:13:20+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-20T15:57:23+00:00",
  "changes": {
   "UKRAINE-12210613-01": {
    "kind": "new"
   },
   "UKRAINE-12210613-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתקפה משולבת של צבא אוקראינה על גשר קרים",
    "score": 1.0
   },
   "UKRAINE-12210613-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות כטב\"מים וטילים רוסיים על זפוריז'יה ופגיעה באזרחים",
    "score": 0.817
   },
   "UKRAINE-12210613-04": {
    "kind": "new"
   },
   "UKRAINE-12210613-05": {
    "kind": "new"
   },
   "UKRAINE-12210613-06": {
    "kind": "new"
   },
   "UKRAINE-12210613-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "תקיפת כלי שיט מסחריים בים השחור סמוך לרומניה",
    "score": 1.0
   },
   "UKRAINE-12210613-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הודעה על חבילת סיוע כספי של האיחוד האירופי לאוקראינה",
    "score": 0.65
   },
   "UKRAINE-12210613-09": {
    "kind": "new"
   },
   "UKRAINE-12210613-10": {
    "kind": "possible",
    "prev": "הגעת מערכת הגנה אווירית נוספת מגרמניה לאוקראינה",
    "score": 0.467
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-21T0625__north-202612210625.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-21T06:25:35+00:00",
   "window": {
    "from": "2026-12-20T06:25:35+00:00",
    "to": "2026-12-21T06:25:35+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "north-202612210625"
   },
   "summary": "הגזרה הצפונית מתאפיינת בחיכוך פנימי עמוק בתוך לבנון לצד מתיחות צבאית מול ישראל. חיזבאללה מפעיל לחץ רחוב נרחב נגד ממשלת לבנון בעקבות החלטותיה להגביל את כוחו הצבאי, בעוד צה\"ל ממשיך להחזיק כוחות בדרום לבנון ולפעול לשחיקת יכולותיו של הארגון. במקביל, בסוריה נמשכים צעדי הארגון מחדש של השלטון לאחר נפילת משטר אסד, בעוד תקריות מול כוחות בין-לאומיים באזור החיץ בגולן מייצרות דרישות לבירור ולחקירה.",
   "fronts": [
    {
     "name": "דרום לבנון וגבול ישראל-לבנון",
     "status": "צה\"ל שוהה ברצועת אבטחה, מבצע פעילות מבצעית ופועל לשחיקת שיקום התשתיות של חיזבאללה"
    },
    {
     "name": "ביירות והזירה הפנים-לבנונית",
     "status": "הפגנות המוניות של חיזבאללה נגד הממשלה, עימותים עם כוחות הביטחון ואירועי ירי קטלניים"
    },
    {
     "name": "דרום סוריה ורמת הגולן",
     "status": "נוכחות ישראלית באזור החיץ, מתיחות עקב פגיעה באנשי או\"ם ומגעים דיפלומטיים לחידוש הסדרי ביטחון"
    },
    {
     "name": "הזירה הפנים-סורית",
     "status": "גיבוש מוסדות הממשל החדש, מינויי תפקידים וביטול חוקים מתקופת המשטר הקודם"
    }
   ],
   "events": [
    {
     "id": "NORTH-12210625-01",
     "title": "הפגנת ענק של תומכי חיזבאללה בביירות ואירוע ירי קטלני",
     "summary": "עשרות עד מאות אלפי תומכי חיזבאללה הפגינו במרכז ביירות נגד ממשלת לבנון והחלטותיה להגביל את פעילות הארגון. במהלך פיזור ההפגנה נפתח ירי באזור צומת קולה שהביא למותו של אדם אחד ולפציעת מספר בני אדם.",
     "axis": "לבנון - פנים ומול חיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T12:46:30+00:00",
     "last_update_at": "2026-12-21T03:20:39+00:00",
     "what_is_not_verified": "מספר המפגינים המדויק נע בין עשרות אלפים למאתיים אלף בדיווחים השונים, וזהות היורה והמניע טרם אומתו באופן חד-משמעי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cq3dd9xlz8x9o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-21T03:20:39+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/21/beirut-anti-government-protest-hezbollah-lebanon",
       "published_at": "2026-12-21T02:00:16+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/hezbollah-mass-rally-beirut-overshadowed-deadly-shooting",
       "published_at": "2026-12-20T17:46:40+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135608",
       "published_at": "2026-12-20T17:13:48+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/videos/cqkgg2n19l4ro?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-20T16:23:27+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135599",
       "published_at": "2026-12-20T15:55:31+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/shots-fired-at-hezbollah-supporters-in-beirut-at-least-1-killed",
       "published_at": "2026-12-20T15:37:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50615",
       "published_at": "2026-12-20T14:49:56+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/165407/",
       "published_at": "2026-12-20T14:08:17+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50611",
       "published_at": "2026-12-20T14:06:08+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/one-killed-after-hezbollah-stages-largest-anti-government-rally-yet-beirut",
       "published_at": "2026-12-20T12:46:30+00:00"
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
     "id": "NORTH-12210625-02",
     "title": "הצהרת מנהיג חיזבאללה על היקף נפגעיו במערכה מול ישראל",
     "summary": "מזכ\"ל חיזבאללה נעים קאסם טען בנאומו כי במהלך תקופה של פחות משנתיים נהרגו עשרת אלפים איש ונפצעו לפחות שלושים אלף בני אדם מאש ישראל.",
     "axis": "לבנון - ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T23:37:50+00:00",
     "last_update_at": "2026-12-21T00:51:23+00:00",
     "what_is_not_verified": "אמיתות הנתונים המספריים על אודות האבדות לא אומתה בידי מקור בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/21/hezbollah-chief-naim-qassem-says-10000-killed-by-israel?traffic_source=rss",
       "published_at": "2026-12-21T00:51:23+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50623",
       "published_at": "2026-12-20T23:37:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12210625-03",
     "title": "ביקור שר החוץ של נפאל בבסיס כוח האו\"ם בסוריה בעקבות תקיפה ישראלית",
     "summary": "שר החוץ הנפאלי ביקר בבסיס האו\"ם בנבע אל-פוואר במחוז קוניטרה בסוריה, שבו מטופלים אנשי כוח השלום שנפצעו מתקיפת צה\"ל שבה נהרגו ארבעה חיילים נפאלים, ודרש חקירה ואחריות בינלאומית.",
     "axis": "סוריה - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T17:02:37+00:00",
     "last_update_at": "2026-12-20T20:53:24+00:00",
     "what_is_not_verified": "נסיבות הירי המדויקות והסיבה לסטיית הפגז נותרו תחת טענת צה\"ל לשגגה ללא חקירה עצמאית שהושלמה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_aa12660e82ffce6c",
       "url": "https://www.middleeasteye.net/news/france-talks-friendship-and-sanctions-relief-israel-continues-killing-palestinians-gaza",
       "published_at": "2026-12-20T20:53:24+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_aa12660e82ffce6c",
       "url": "https://www.newarab.com/news/nepalese-fm-visits-un-base-after-deadly-israeli-strike",
       "published_at": "2026-12-20T17:02:37+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12210625-04",
     "title": "פגישת שרי החוץ של ישראל וצרפת בירושלים על המצב בלבנון",
     "summary": "שר החוץ הצרפתי נפגש עם שר החוץ הישראלי וקרא לנסיגת כוחות צה\"ל מדרום לבנון, לצד קידום הסדר מול לבנון והרחבת הסיוע.",
     "axis": "ישראל - לבנון - מעורבות בינלאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T16:30:22+00:00",
     "last_update_at": "2026-12-21T00:05:58+00:00",
     "what_is_not_verified": "ההסכמות המעשיות וההיתכנות להסדר מדיני מיידי אינן מאומתות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israel-s-foreign-minister-calls-for-stronger-ties-with-france-despite-differences-over-palestinian-statehood/4165462",
       "published_at": "2026-12-21T00:05:58+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/france-talks-friendship-and-sanctions-relief-israel-continues-killing-palestinians-gaza",
       "published_at": "2026-12-20T20:53:24+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135610",
       "published_at": "2026-12-20T18:14:21+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/french-fm-urges-israel-withdraw-troops-lebanon-slams-settlement-expansion",
       "published_at": "2026-12-20T16:30:22+00:00"
      }
     ],
     "places": [
      {
       "name": "ירושלים, ישראל",
       "lat": 31.7788,
       "lon": 35.2258
      }
     ]
    },
    {
     "id": "NORTH-12210625-05",
     "title": "השבתת חוק המאבק בטרור בסוריה על ידי בית המשפט החוקתי",
     "summary": "בית המשפט החוקתי בסוריה החליט להשעות את החוק נגד טרור משנת 2012 ששימש את ממשל אסד לרדיפת מתנגדים והחרמת רכושם.",
     "axis": "סוריה - שינוי שלטוני ופנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T00:28:46+00:00",
     "last_update_at": "2026-12-21T00:28:46+00:00",
     "what_is_not_verified": "האופן המעשי שבו תבוצע ההחלטה וההשפעה על תיקים קיימים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syria-s-constitutional-court-suspends-assad-era-counterterrorism-law/4165463",
       "published_at": "2026-12-21T00:28:46+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12210625-06",
     "title": "מינוי בכירים חדשים בממשל הסורי",
     "summary": "נשיא סוריה אחמד א-שרע פרסם צווים למינוי סגן שר לניהול מצבי חירום וראש רשות התכנון והסטטיסטיקה.",
     "axis": "סוריה - שינוי שלטוני ופנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T20:29:02+00:00",
     "last_update_at": "2026-12-20T20:29:02+00:00",
     "what_is_not_verified": "פרטי המדיניות והיישום הצפויים של הממונים החדשים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/al-sharaa-appoints-planning-chief-deputy-emergency-minister/",
       "published_at": "2026-12-20T20:29:02+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12210625-07",
     "title": "טיסת ניסוי לפתיחה מחדש של נמל התעופה קליעאת בצפון לבנון",
     "summary": "נמל התעופה על שם רנה מעווד ביצע טיסת מבחן לקפריסין כצעד לקראת פתיחתו מחדש לפעילות מסחרית בינלאומית.",
     "axis": "לבנון - פנים ותשתיות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T16:43:20+00:00",
     "last_update_at": "2026-12-20T16:43:20+00:00",
     "what_is_not_verified": "האם לוח הטיסות המתוכנן ייצא לפועל כמתוכנן החל מ-23 בדצמבר ללא שיבושים ביטחוניים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/lebanons-second-airport-conducts-test-flight-ahead-launch",
       "published_at": "2026-12-20T16:43:20+00:00"
      }
     ],
     "places": [
      {
       "name": "קליעאת, לבנון",
       "lat": 34.5906,
       "lon": 36.0099
      }
     ]
    },
    {
     "id": "NORTH-12210625-08",
     "title": "היערכות לפגישת מנהיגי ארה\"ב וישראל בנושאי סוריה ולבנון",
     "summary": "מזכיר המדינה האמריקני הצהיר כי הנשיא טראמפ וראש הממשלה איזנקוט ידונו באפשרות לחידוש המשא ומתן להסדרי ביטחון ושלום עם סוריה ולבנון.",
     "axis": "ישראל - ארה\"ב - סוריה/לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T04:38:23+00:00",
     "last_update_at": "2026-12-20T14:43:26+00:00",
     "what_is_not_verified": "היתכנות ממשית להשגת הסכמי ביטחון או שלום בגבולות הצפוניים.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/us-cautiously-optimistic-about-resuming-syria-israel-talks/",
       "published_at": "2026-12-20T14:43:26+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/rubio-says-trump-and-eisenkot-discuss-regional-issues",
       "published_at": "2026-12-20T04:38:23+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12210625-09",
     "title": "פעילות צבאית והמשך שהיית כוחות צה\"ל בדרום לבנון",
     "summary": "צה\"ל שוהה במרחב אבטחה בדרום לבנון ומבצע פיצוץ מבנים בכפרים סמוכים לעיירה רמיש, במקביל לניתוח ביטחוני המצביע על ניסיונות שיקום יכולות של חיזבאללה.",
     "axis": "לבנון - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-20T09:00:01+00:00",
     "last_update_at": "2026-12-21T04:03:10+00:00",
     "what_is_not_verified": "קצב התקדמות שיקום התשתיות של חיזבאללה ומשך הזמן שבו ימשיך צה\"ל להחזיק ברצועת הביטחון.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383966848",
       "published_at": "2026-12-21T04:03:10+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/20/christmas-israeli-occupied-south-lebanon-rmeish",
       "published_at": "2026-12-20T09:00:01+00:00"
      }
     ],
     "places": [
      {
       "name": "רמיש, לבנון",
       "lat": 33.0778,
       "lon": 35.3678
      }
     ]
    }
   ],
   "not_verified": [
    "מספר המשתתפים בהפגנת חיזבאללה בביירות (בין עשרות אלפים למאתיים אלף)",
    "זהות ומניע הגורמים שירו לעבר תומכי חיזבאללה בצומת קולה בביירות",
    "מספר הנפגעים הכולל של חיזבאללה במערכה כפי שהציג נעים קאסם",
    "מידת ההתקדמות הממשית בשיקום אתרי ייצור הטילים של חיזבאללה בבקעת הלבנון",
    "ההיתכנות המעשית של הסכם שלום או ביטחון בין ישראל לסוריה או לבנון"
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
     "value": 3.3173,
     "unit": "ILS",
     "change_pct": -1.39,
     "source_id": "src_ecb",
     "as_of": "2026-12-18T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חיזבאללה",
     "declared": [
      "להביא לביטול החלטות ממשלת לבנון האוסרות על פעילותו הצבאית והביטחונית",
      "לדרוש את גירוש שגריר ארצות הברית מלבנון",
      "לשמר את מעמד ההתנגדות כגורם מגן הכרחי במדינה"
     ],
     "inferred": [
      "להפעיל כוח פוליטי וציבורי כדי להרתיע את הממשל והצבא מעימות ישיר עמו",
      "לשקם את יכולותיו הצבאיות ומחסני הנשק שנפגעו בעימות עם ישראל"
     ],
     "forecast": [
      "המשך הסלמת המחאות והפגנות הרחוב בביירות ובבקעה במטרה להפעיל לחץ על מקבלי ההחלטות",
      "המשך מאמצים חשאיים לחידוש מלאי אמצעי הלחימה חרף פעילות צה\"ל"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הגעה להסדר עם לבנון המבטיח את הביטחון ושיפור הקשרים הדיפלומטיים עם צרפת",
      "בחינת אפשרויות למשא ומתן להסדרי ביטחון ושלום מול סוריה ולבנון בשיחות מול ארצות הברית"
     ],
     "inferred": [
      "שמירה על חופש פעולה התקפי ונוכחות קרקעית באזורי חיץ בדרום לבנון ובגולן לסיכול איומים",
      "מניעת התעצמות מחדש של חיזבאללה ושיקום מערכי הטילים המדויקים שלו"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות בלבנון למניעת שיקום תשתיות צבאיות",
      "המשך אחיזה מבצעית בשטחי הביטחון עד להשגת ערובות בינלאומיות או הסדר מדיני יציב"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "הטלת ריבונות המדינה והחלת שליטה מלאה על החלטות שלום, מלחמה והחזקת נשק",
      "איסור פעילויות צבאיות וביטחוניות של חיזבאללה וטיפול בפרשות הברחת חומרי נפץ דרך מערכת המשפט",
      "פתיחה מחדש של נמל התעופה קליעאת להרחבת התעופה המסחרית והוזלת עלויות"
     ],
     "inferred": [
      "צמצום השפעתו העצמאית של חיזבאללה ללא גרירת המדינה למלחמת אזרחים כוללת"
     ],
     "forecast": [
      "המשך פריסת כוחות הביטחון והצבא במוקדי חיכוך בבירה להכלת תסיסה אלימה"
     ]
    },
    {
     "actor": "הממשל החדש בסוריה",
     "declared": [
      "השעיית חוקי חירום ומאבק בטרור מתקופת אסד ששימשו לדיכוי האופוזיציה",
      "מינוי מנהלים וגורמי מקצוע לשיקום המנהל הציבורי, ניהול מצבי חירום ותכנון",
      "דרישה לאחריות וחקירה בין-לאומית על פגיעות ישראל בשטח המדינה"
     ],
     "inferred": [
      "ייצוב הלגיטימציה הפנימית והבינלאומית של השלטון החדש והרחקת שרידי המשטר הקודם"
     ],
     "forecast": [
      "המשך צעדים לביסוס מנגנוני המדינה לצד ניסיון להימנע מעימות צבאי רחב מול ישראל"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/21/hezbollah-chief-naim-qassem-says-10000-killed-by-israel?traffic_source=rss",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/165407/",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/french-fm-urges-israel-withdraw-troops-lebanon-slams-settlement-expansion",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/syria-s-constitutional-court-suspends-assad-era-counterterrorism-law/4165463",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/videos/cqkgg2n19l4ro?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/us-cautiously-optimistic-about-resuming-syria-israel-talks/",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/shots-fired-at-hezbollah-supporters-in-beirut-at-least-1-killed",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/20/christmas-israeli-occupied-south-lebanon-rmeish",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/rubio-says-trump-and-eisenkot-discuss-regional-issues",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/lebanons-second-airport-conducts-test-flight-ahead-launch",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135610",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50623",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383966848",
     "accessed_at": "2026-12-21T06:25:35+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-20T16:03:34+00:00",
  "changes": {
   "NORTH-12210625-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "ירי קטלני לעבר תומכי חיזבאללה בתום ההפגנה בביירות",
    "score": 1.0
   },
   "NORTH-12210625-02": {
    "kind": "new"
   },
   "NORTH-12210625-03": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "ביקור שר החוץ של נפאל אצל פקחי או\"ם פצועים בסוריה ומחאה בקוניטרה",
    "score": 0.65
   },
   "NORTH-12210625-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "שיחות שרי החוץ של צרפת וישראל בנושא לבנון וסוריה",
    "score": 1.0
   },
   "NORTH-12210625-05": {
    "kind": "new"
   },
   "NORTH-12210625-06": {
    "kind": "new"
   },
   "NORTH-12210625-07": {
    "kind": "new"
   },
   "NORTH-12210625-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מגעים לחידוש המשא ומתן הביטחוני בין ישראל לסוריה",
    "score": 1.0
   },
   "NORTH-12210625-09": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "פעילות צבאית ישראלית ברצועת הביטחון בדרום לבנון",
    "score": 1.0
   }
  }
 }
};
