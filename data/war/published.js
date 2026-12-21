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
  "draft": "drafts/iran/2026-12-21T1956__iran-202612211956.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-21T19:56:05+00:00",
   "window": {
    "from": "2026-12-20T19:56:05+00:00",
    "to": "2026-12-21T19:56:05+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612211956"
   },
   "summary": "העימות הצבאי והכלכלי בין ארצות הברית וישראל לבין איראן ושלוחותיה ממשיך להסלים במספר מוקדים במקביל. כוחות אמריקניים פועלים באופן ישיר נגד מטרות איראניות בעיראק ומקיימים מצור ימי לצד תקיפות, בעוד נתיבי השיט במצרי הורמוז סופגים פגיעות נרחבות במכליות נפט. במקביל מתנהלים מגעים ותיאומים צבאיים הדוקים בין ירושלים לוושינגטון על רקע מחלוקות פוליטיות פנימיות בישראל ובארצות הברית על היקף הפעולה העתידית נגד איראן.",
   "fronts": [
    {
     "name": "חזית עיראק והמיליציות",
     "status": "פעילות סיכול ממוקדת באמצעות תקיפות אוויריות נגד אנשי משמרות המהפכה ומפקדי מיליציות, לצד ניסיונות של השלטון בבגדאד לפרק את גדודי חיזבאללה מנשקם."
    },
    {
     "name": "חזית המפרץ ומצרי הורמוז",
     "status": "הסלמה ימית חמורה עם שיא שבועי של תקיפות מכליות נפט, ומתיחות דיפלומטית וצבאית גוברת בין איראן לאיחוד האמירויות."
    },
    {
     "name": "חזית איראן הישירה (עורף ואנרגיה)",
     "status": "משבר כלכלי ואנרגטי חריף באיראן עקב מצור ימי ותקיפות עבר, לצד דיווחים על פיצוצים וסיכולים מסתוריים של גורמי מקצוע בתחום הביטחוני."
    },
    {
     "name": "ציר ישראל - ארה\"ב",
     "status": "הידוק שיתוף הפעולה הצבאי באמצעות תרגילים משותפים ואספקת חימוש נרחבת, לקראת פגישת מנהיגים לתיאום המשך המערכה וסוגיית הגרעין האיראני."
    }
   ],
   "events": [
    {
     "id": "IRAN-12211956-01",
     "title": "תקיפת כלי רכב בדרום עיראק והריגת אזרחים איראנים ובכירי מיליציות",
     "summary": "כלי רכב הותקף ופוצץ בכביש המהיר שבין בצרה לבגדאד בדרום עיראק. לפי הדיווחים נהרגו באירוע ארבעה בני אדם, בהם אזרחים ויועצים איראנים ובכירים במיליציות עיראקיות, ונטען כי התקיפה בוצעה על ידי כלי טיס של ארצות הברית.",
     "axis": "עיראק - ארה\"ב - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T15:53:08+00:00",
     "last_update_at": "2026-12-21T19:32:03+00:00",
     "what_is_not_verified": "זהות ההרוגים המדויקת, מספר האיראנים לעומת העיראקים, והאם התקיפה בוצעה בפועל על ידי צבא ארה\"ב (פיקוד המרכז סירב להגיב).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612211687",
       "published_at": "2026-12-21T19:32:03+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iranian-consul-three-iranians-dead-car-explosion-iraq",
       "published_at": "2026-12-21T19:30:51+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/ry0urjdbxg",
       "published_at": "2026-12-21T19:23:57+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50635",
       "published_at": "2026-12-21T18:49:26+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-kills-iranian-officials-iraq-axios-reports",
       "published_at": "2026-12-21T17:54:47+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/us-strike-southern-iraq-reportedly-kills-iran-backed-militia-figures",
       "published_at": "2026-12-21T17:40:42+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135673",
       "published_at": "2026-12-21T16:45:40+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95431",
       "published_at": "2026-12-21T16:12:36+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50632",
       "published_at": "2026-12-21T15:54:16+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50631",
       "published_at": "2026-12-21T15:53:08+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-בת'אא, עיראק",
       "lat": 31.1194,
       "lon": 45.8757
      }
     ]
    },
    {
     "id": "IRAN-12211956-02",
     "title": "מחלוקת וחילופי האשמות בישראל סביב מתן פקודה לתקיפה באיראן",
     "summary": "ראש האופוזיציה בנימין נתניהו טען כי הוציא בעבר פקודה כתובה לתקיפה באיראן שבוטלה בכתב על ידי שר הביטחון אביגדור ליברמן לאחר עדכון מהרמטכ\"ל. מנגד, שר הביטחון טען כי נתניהו נתן פקודה בלתי חוקית בעליל בניסיון לסכל הקמת ממשלה.",
     "axis": "ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T13:29:17+00:00",
     "last_update_at": "2026-12-21T19:10:07+00:00",
     "what_is_not_verified": "אמיתות הטענות על תוכן הפקודה, נסיבות הוצאתה וביטולה הרשמי בכתב.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383967113",
       "published_at": "2026-12-21T19:10:07+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/bkir8xvbqx",
       "published_at": "2026-12-21T18:59:47+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95433",
       "published_at": "2026-12-21T18:14:02+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/21/netanyahu-says-israel-must-strike-iran-with-or-without-the?traffic_source=rss",
       "published_at": "2026-12-21T16:08:03+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135657",
       "published_at": "2026-12-21T13:29:17+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12211956-03",
     "title": "הבהרות בנוגע לזהות הרוג בפיצוץ רכב באיראן",
     "summary": "בעקבות פיצוץ רכב סמוך לטהרן עלו דיווחים סותרים לגבי זהות הנפגעים. מומחה תקשורת ששמו הופץ הבהיר כי הוא חי ואינו קשור לתעשיות הביטחון, ודיווחים אחרים מסרו כי מנכ\"ל חברת תעשיות כימיות נהרג באירוע בספאדשת ולא מהנדס בכיר במיזמי הלוויינים כפי שנטען תחילה.",
     "axis": "ישראל - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T15:49:28+00:00",
     "last_update_at": "2026-12-21T19:09:55+00:00",
     "what_is_not_verified": "הגורם האחראי לפיצוץ כלי הרכב והזהות המאומתת הסופית של כלל הנפגעים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_bd5658c661bd6549",
       "url": "https://www.ynet.co.il/news/article/s1wa61pbxx",
       "published_at": "2026-12-21T19:09:55+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "fh_bd5658c661bd6549",
       "url": "https://t.me/lelotsenzura/95432",
       "published_at": "2026-12-21T18:09:29+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_bd5658c661bd6549",
       "url": "https://t.me/abualiexpress/135667",
       "published_at": "2026-12-21T15:49:28+00:00"
      }
     ],
     "places": [
      {
       "name": "ספאדשת, איראן",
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
     "id": "IRAN-12211956-04",
     "title": "תרגיל צבאי משותף של כוחות צה\"ל ומארינס מארה\"ב",
     "summary": "משלחת של כוחות הנחתים האמריקניים הגיעה לישראל ותרגלה לצד יחידת הניוד של זרוע היבשה בצה\"ל, במסגרת הידוק התיאום ושיתוף הפעולה הצבאי בין הצדדים.",
     "axis": "ישראל - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T18:29:34+00:00",
     "last_update_at": "2026-12-21T18:29:34+00:00",
     "what_is_not_verified": "מיקום התרגיל המדויק בארץ ומטרותיו המבצעיות המיידיות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383967029",
       "published_at": "2026-12-21T18:29:34+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12211956-05",
     "title": "פניית איראן למועצת הביטחון בעקבות סיוע איחוד האמירויות לתקיפות",
     "summary": "סגן שר החוץ האיראני הודיע על פנייה רשמית למועצת הביטחון של האו\"ם נגד איחוד האמירויות בגין הצהרה של בכיר אמירתי לשעבר שלפיה מטוסי קרב אמירתיים השתתפו בתקיפות אמריקניות באיראן. דובר משמרות המהפכה איים בתגובה רחבה יותר על פעולות עוינות.",
     "axis": "המפרץ - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T14:32:00+00:00",
     "last_update_at": "2026-12-21T18:25:47+00:00",
     "what_is_not_verified": "היקף ההשתתפות המבצעית של מטוסי איחוד האמירויות בתקיפות ומהימנות התיעוד על הפלת מטוס מיראז'.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-purse-uae-un-security-council-over-role-us-war",
       "published_at": "2026-12-21T18:25:47+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86356348/Iran-to-refer-UAE-to-UN-Security-Council-over-role-in-US-Israeli",
       "published_at": "2026-12-21T16:30:02+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86356229/IRGC-spokesperson-warns-of-broader-response-to-further-hostile",
       "published_at": "2026-12-21T14:32:00+00:00"
      }
     ],
     "places": [
      {
       "name": "טהרן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12211956-06",
     "title": "מחלוקת פוליטית בארה\"ב על תקציב ההגנה והמלחמה מול איראן",
     "summary": "נשיא ארצות הברית דונלד טראמפ תקף את חברי המפלגה הדמוקרטית בעקבות בלימת חוק תקציב ההגנה השנתי וטען כי המהלך מעניק תקוות שווא למשטר האיראני המצוי על סף תבוסה, תוך הדגשה כי לא יאפשר לאיראן להשיג נשק גרעיני.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T15:20:25+00:00",
     "last_update_at": "2026-12-21T18:26:21+00:00",
     "what_is_not_verified": "מידת ההשפעה של בלימת התקציב על מהלכי המלחמה בפועל בשטח.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_ba7f7b98729487ce",
       "url": "https://www.aljazeera.com/news/2026/12/21/trump-says-iran-given-hope-certificate-after-pentagon-funding-bill-fails?traffic_source=rss",
       "published_at": "2026-12-21T18:26:21+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_ba7f7b98729487ce",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-says-democrats-gave-iran-hope-certificate",
       "published_at": "2026-12-21T16:53:48+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_ba7f7b98729487ce",
       "url": "https://t.me/abualiexpress/135663",
       "published_at": "2026-12-21T15:20:25+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12211956-07",
     "title": "הכנות לפגישת ראש ממשלת ישראל ונשיא ארצות הברית",
     "summary": "ראש הממשלה גדי איזנקוט צפוי להיוועד עם נשיא ארצות הברית דונלד טראמפ באחוזתו בפלורידה, כאשר הסוגיה האיראנית ומניעת נשק גרעיני מאיראן ניצבות בראש סדר היום של השיחות.",
     "axis": "ישראל - ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T19:35:11+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T19:35:11+00:00",
     "last_update_at": "2026-12-21T17:30:23+00:00",
     "what_is_not_verified": "האם ארצות הברית תטיל את האחריות הצבאית הבלעדית לטיפול בגרעין על ישראל.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/new-israeli-pm-seeks-show-trump-hes-right-kind-ally",
       "published_at": "2026-12-21T17:30:23+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383966765",
       "published_at": "2026-12-20T19:35:11+00:00"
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
     "id": "IRAN-12211956-08",
     "title": "שיא בתקיפות כלי שיט במצרי הורמוז ובצפון המפרץ",
     "summary": "במהלך שבוע אחד הותקפו שלושה עשר כלי שיט, רובם מכליות נפט, באזור מצרי הורמוז וצפון המפרץ.",
     "axis": "מצרי הורמוז והמפרץ",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T14:02:10+00:00",
     "last_update_at": "2026-12-21T14:02:10+00:00",
     "what_is_not_verified": "זהות הגורמים התוקפים את כלי השיט בכל אחת מהתקריות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cmn002vzxyg9o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-21T14:02:10+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12211956-09",
     "title": "הנחיית ראש ממשלת עיראק לפירוק חטיבות של גדודי חיזבאללה",
     "summary": "ראש ממשלת עיראק עלי א-זיידי הורה על פירוק שלוש חטיבות המזוהות עם גדודי חיזבאללה והעברת לוחמיהן למחנות אחרים, בעקבות סירוב המיליציה לפנות שטחים שבשליטתה.",
     "axis": "עיראק - שלוחות איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-15T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T13:52:32+00:00",
     "last_update_at": "2026-12-21T13:52:32+00:00",
     "what_is_not_verified": "היקף ההיענות המלא של הלוחמים להנחיה והיתכנות האכיפה בפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_fdd",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.fdd.org/analysis/zaidis-order-for-iran-backed-militia-brigades-to-disband-will-only-be-as-strong-as-its-enforcement/",
       "published_at": "2026-12-21T13:52:32+00:00"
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
     "id": "IRAN-12211956-10",
     "title": "הגעת משלוחי ענק של חימוש מארצות הברית לנמלי ישראל",
     "summary": "משרד הביטחון הודיע על פריקת שתי אוניות מטען בנמלי אשדוד וחיפה שהכילו למעלה מ-3,700 טונות של חימושים, ציוד לחימה, רכבים ומסוק צבאי עבור כוחות צה\"ל.",
     "axis": "ישראל - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T13:02:59+00:00",
     "last_update_at": "2026-12-21T13:02:59+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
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
       "name": "אשדוד, ישראל",
       "lat": 31.7977,
       "lon": 34.653
      },
      {
       "name": "חיפה, ישראל",
       "lat": 32.8191,
       "lon": 34.9984
      }
     ]
    },
    {
     "id": "IRAN-12211956-11",
     "title": "השלכות המצור הימי האמריקני על משק האנרגיה באיראן",
     "summary": "איראן מתמודדת עם מצור ימי אמריקני הפוגע בייצוא הנפט שלה, בעוד הצעות לזיקוק מקומי של נפט נתקלות בקשיים כלכליים לצד משבר אנרגיה חריף, עליות מחירים והפסקות חשמל יומיות במדינה.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T03:39:27+00:00",
     "last_update_at": "2026-12-21T10:32:31+00:00",
     "what_is_not_verified": "רמת הנזק המדויקת למתקני התשתית באיראן והיכולת הכלכלית להחזיק מעמד במצור.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/21/power-cuts-and-skyrocketing-prices-iranians-reel-from-energy-and-inflation-crises",
       "published_at": "2026-12-21T10:32:31+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612191780",
       "published_at": "2026-12-21T03:39:27+00:00"
      }
     ],
     "places": [
      {
       "name": "טהרן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    }
   ],
   "not_verified": [
    "מעורבותה הישירה והרשמית של ארצות הברית בתקיפת הרכב בדרום עיראק.",
    "זהותם המדויקת ושיוכם המקצועי של כלל ההרוגים בפיצוצי כלי הרכב בעיראק ובאיראן.",
    "מידת המעורבות בפועל של מטוסי קרב מאיחוד האמירויות בתקיפות הצבאיות נגד איראן.",
    "הדיווחים הפוליטיים הפנימיים בישראל על מתן פקודה מבצעית חתומה לתקיפה מיידית באיראן."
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
     "actor": "איראן",
     "declared": [
      "מיצוי הדין הבינלאומי נגד איחוד האמירויות ודרישת פיצויים על תוקפנות צבאית.",
      "תגובה רחבה כנגד כל פעולה עוינת נוספת."
     ],
     "inferred": [
      "הפעלת לחץ כלכלי עולמי באמצעות פגיעה בנתיבי הנפט במצרי הורמוז כדי להביא להסרת המצור.",
      "שימור רשת השלוחות השיעיות בעיראק חרף הלחצים הממשלתיים והסיכולים הממוקדים."
     ],
     "forecast": [
      "המשך הגשת תלונות רשמיות במישור המדיני לצד הגברת הפעילות החשאית והטרדת כלי שיט במפרץ."
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "מניעה מוחלטת מאיראן להשיג נשק גרעיני.",
      "הכרעת המערכה מול איראן והבאתה לכניעה או להסכם חדש."
     ],
     "inferred": [
      "פגיעה ממוקדת בציר הפיקוד והתיאום בין משמרות המהפכה למיליציות בעיראק.",
      "הגברת הלחץ הכלכלי באמצעות חסימת ייצוא הנפט האיראני."
     ],
     "forecast": [
      "המשך אכיפת המצור הימי ותקיפות ממוקדות בעיראק, לצד חיכוך גובר בין הממשל לקונגרס על תקציבי המלחמה."
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הצבת סוגיית הגרעין האיראני בראש סדר העדיפויות המדיני והביטחוני.",
      "מניעת הגעה של איראן ליכולת גרעינית."
     ],
     "inferred": [
      "הבטחת גיבוי, תיאום ואספקת חימוש רציפה מצד ארצות הברית לכל תרחיש תקיפה עתידי באיראן.",
      "היערכות לפעולה צבאית עצמאית באיראן במקרה של נסיגה אמריקנית מהתחייבויותיה."
     ],
     "forecast": [
      "הגברת האימונים המשולבים והתיאום המבצעי מול צבא ארה\"ב במקביל לגיבוש עמדות משותפות במפגשי ההנהגה."
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/21/trump-says-iran-given-hope-certificate-after-pentagon-funding-bill-fails?traffic_source=rss",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/new-israeli-pm-seeks-show-trump-hes-right-kind-ally",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cmn002vzxyg9o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    },
    {
     "source_id": "src_fdd",
     "url": "https://www.fdd.org/analysis/zaidis-order-for-iran-backed-militia-brigades-to-disband-will-only-be-as-strong-as-its-enforcement/",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/21/power-cuts-and-skyrocketing-prices-iranians-reel-from-energy-and-inflation-crises",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612191780",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86356229/IRGC-spokesperson-warns-of-broader-response-to-further-hostile",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-says-democrats-gave-iran-hope-certificate",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135663",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50631",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95432",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383967046",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/s1wa61pbxx",
     "accessed_at": "2026-12-21T19:56:05+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-21T06:11:10+00:00",
  "changes": {
   "IRAN-12211956-01": {
    "kind": "new"
   },
   "IRAN-12211956-02": {
    "kind": "new"
   },
   "IRAN-12211956-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פיצוץ כלי רכב ומותם של שני בני אדם באזור טהראן",
    "score": 0.817
   },
   "IRAN-12211956-04": {
    "kind": "possible",
    "prev": "אזהרת הרמטכ\"ל האיראני מפני עימות צבאי ישיר מול צבא ארה\"ב",
    "score": 0.467
   },
   "IRAN-12211956-05": {
    "kind": "new"
   },
   "IRAN-12211956-06": {
    "kind": "new"
   },
   "IRAN-12211956-07": {
    "kind": "same",
    "from": "assessment",
    "to": "shared_root",
    "prev": "היערכות לפגישת ראש ממשלת ישראל ונשיא ארה\"ב בנושא איראן",
    "score": 1.0
   },
   "IRAN-12211956-08": {
    "kind": "new"
   },
   "IRAN-12211956-09": {
    "kind": "new"
   },
   "IRAN-12211956-10": {
    "kind": "new"
   },
   "IRAN-12211956-11": {
    "kind": "same",
    "from": "verified",
    "to": "assessment",
    "prev": "אישור מינוי שר נפט באיראן על רקע משבר אנרגיה ומצור ימי",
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
  "draft": "drafts/north/2026-12-21T2016__north-202612212016.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-21T20:16:41+00:00",
   "window": {
    "from": "2026-12-20T20:16:41+00:00",
    "to": "2026-12-21T20:16:41+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612212016"
   },
   "summary": "הגזרה הצפונית מתאפיינת במתיחות פוליטית וביטחונית גוברת סביב הניסיונות לפרק את חזבאללה מנשקו בלבנון וסיום מנדט יוניפיל, לצד התעצמות מחודשת של פעילי הארגון בשטח. במקביל, ישראל מתמודדת עם תקרית ירי קטלנית לעבר כוחות אונדוף בסוריה ודורשת להעתיק את הפיקוח הבינלאומי לגבול סוריה-לבנון כדי למנוע הברחות נשק. בסוריה נמשכים מאמצי השיקום האזרחיים והסדרת המעברים מול לבנון, לצד חיכוכי כוח מקומיים בדרום המדינה.",
   "fronts": [
    {
     "name": "דרום לבנון וגבול ישראל-לבנון",
     "status": "מתיחות צבאית, היערכות לנסיגת כוחות יוניפיל וקריאות להצבת כוח רב-לאומי חלופי מול נוכחות צהל וניסיונות שיקום של חזבאללה"
    },
    {
     "name": "הזירה הפנים-לבנונית (ביירות)",
     "status": "הסלמה פוליטית חריפה ומחאות המונים של חזבאללה נגד ניסיונות הממשלה להביא לפירוקו מנשקו"
    },
    {
     "name": "גבול לבנון-סוריה",
     "status": "פתיחה מחודשת של מעברי גבול לתנועה אזרחית ומסחרית מול חשש ודרישות ישראליות לפיקוח בינלאומי נגד הברחות נשק"
    },
    {
     "name": "דרום סוריה ורמת הגולן",
     "status": "אי-שקט ביטחוני בעקבות פגיעת צהל באנשי אונדוף וחיכוכים חמושים פנימיים בין פלגים מקומיים בא-סווידא"
    }
   ],
   "events": [
    {
     "id": "NORTH-12212016-01",
     "title": "הפגנת ענק של חזבאללה בביירות ועימותים עם כוחות הביטחון",
     "summary": "מאות אלפי תומכי חזבאללה הפגינו במרכז ביירות נגד דרישת הממשלה לפירוק הארגון מנשקו, בהובלת נאום של נעים קאסם שהצהיר כי למחאה אין גבולות. במהלך האירועים נורה למוות מפגין אחד בעימותים עם כוחות הביטחון.",
     "axis": "הזירה הפנים-לבנונית (ביירות)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T02:00:16+00:00",
     "last_update_at": "2026-12-21T15:40:56+00:00",
     "what_is_not_verified": "מספר המשתתפים המדויק בהפגנה וזהות הגורם שירה למוות במפגין אינם מאומתים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_971c3daa65d24375",
       "url": "https://english.almanar.com.lb/article/165862/",
       "published_at": "2026-12-21T15:40:56+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "fh_971c3daa65d24375",
       "url": "https://israel-alma.org/hezbollah-demonstration-in-riad-al-solh-square/",
       "published_at": "2026-12-21T12:02:30+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_971c3daa65d24375",
       "url": "https://www.aljazeera.com/features/2026/12/21/thousands-rally-one-killed-hezbollah-protests-in-lebanon-raise-alarm?traffic_source=rss",
       "published_at": "2026-12-21T11:59:08+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_971c3daa65d24375",
       "url": "https://www.theguardian.com/world/2026/dec/21/beirut-anti-government-protest-hezbollah-lebanon",
       "published_at": "2026-12-21T02:00:16+00:00"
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
     "id": "NORTH-12212016-02",
     "title": "ביקור נשיא צרפת מקרון בדרום לבנון וקריאה לכוח רב-לאומי",
     "summary": "נשיא צרפת עמנואל מקרון הגיע לביקור בבסיס יוניפיל בדרום לבנון, הודיע על תחילת נסיגתו ההדרגתית של הכוח בסוף החודש וקרא להצבת כוח רב-לאומי חדש במקביל לנסיגת כוחות צהל מהאזור.",
     "axis": "דרום לבנון וגבול ישראל-לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T13:03:41+00:00",
     "last_update_at": "2026-12-21T19:17:36+00:00",
     "what_is_not_verified": "מבנה הכוח הרב-לאומי המוצע ומסגרת הזמנים המלאה לנסיגה אינם מאומתים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135685",
       "published_at": "2026-12-21T19:17:36+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/macron-lebanon-celebrate-christmas-french-peacekeepers",
       "published_at": "2026-12-21T17:30:15+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/macron-lebanon-calls-new-international-force-southern-lebanon",
       "published_at": "2026-12-21T16:30:22+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135654",
       "published_at": "2026-12-21T13:03:41+00:00"
      }
     ],
     "places": [
      {
       "name": "דיר כיפא, לבנון",
       "lat": 33.2533,
       "lon": 35.4007
      },
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-12212016-03",
     "title": "דרישת שר הביטחון הישראלי לפריסת כוח בינלאומי בגבול סוריה-לבנון",
     "summary": "שר הביטחון אביגדור ליברמן הצהיר כי ישראל מתנגדת להצבת כוח בינלאומי חדש בדרום לבנון ומגדירה את יוניפיל כמשתף פעולה עם חזבאללה, ודרש כי כוח כזה יתפרס לאורך גבול סוריה-לבנון כדי לסכל הברחות נשק.",
     "axis": "גבול לבנון-סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T12:47:52+00:00",
     "last_update_at": "2026-12-21T12:47:52+00:00",
     "what_is_not_verified": "קיומה של תוכנית רשמית מוסכמת להצבת כוח בינלאומי לאורך גבול סוריה-לבנון אינו מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135653",
       "published_at": "2026-12-21T12:47:52+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12212016-04",
     "title": "פתיחה מחדש של מעבר הגבול אל-ערידה בין סוריה ללבנון",
     "summary": "מעבר הגבול אל-ערידה חזר לפעילות מלאה לאחר שיקום גשר הגבול והמתקנים שניזוקו משיטפונות, ובכך הושלמה הפעלתם מחדש של כל חמשת מעברי הגבול בין המדינות לטובת תנועת אזרחים ומסחר.",
     "axis": "גבול לבנון-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T19:46:34+00:00",
     "last_update_at": "2026-12-21T19:46:34+00:00",
     "what_is_not_verified": "היקף תנועת הסחורות המעשית והשפעתה על הברחות לא אומתו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "fh_ee014a7b30faade9",
       "url": "https://english.enabbaladi.net/archives/2026/12/what-the-reopening-of-the-al-arida-border-crossing-means-for-syria-lebanon-travel-and-trade/",
       "published_at": "2026-12-21T19:46:34+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-ערידה, סוריה",
       "lat": 34.9626,
       "lon": 37.3551
      }
     ]
    },
    {
     "id": "NORTH-12212016-05",
     "title": "הכרה ישראלית בירי שוגג שהרג ארבעה חיילי אונדוף בסוריה",
     "summary": "האו\"ם פרסם את שמותיהם של ארבעה חיילים נפאלים מכוח אונדוף שנהרגו מפגז ארטילרי שירה צהל בשוגג לעבר מוצב בסוריה. הנהגת ישראל נפגשה עם שר החוץ של נפאל וקיבלה אחריות רשמית על המקרה.",
     "axis": "דרום סוריה ורמת הגולן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T17:48:47+00:00",
     "last_update_at": "2026-12-21T17:48:47+00:00",
     "what_is_not_verified": "ממצאי תחקיר צהל המלא לגבי נסיבות הירי אינם מפורטים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/rjiha0ubme",
       "published_at": "2026-12-21T17:48:47+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12212016-06",
     "title": "עימותים חמושים בין פלגים מקומיים בעיר א-סווידא",
     "summary": "קרבות ירי פרצו במרכז העיר א-סווידא בין גורמים חמושים המשתייכים למשמר הלאומי לבין מנגנון הביטחון המקומי, שניהם מזוהים עם ההנהגה הדרוזית של השייח חיכמת אל-הגרי, על רקע סכסוך מקומי.",
     "axis": "דרום סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T15:20:23+00:00",
     "last_update_at": "2026-12-21T15:20:23+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת והטענות בדבר סחר בשבויים והברחות אינן מאומתות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/suwayda-armed-clashes-between-local-groups-tied-to-al-hijri/",
       "published_at": "2026-12-21T15:20:23+00:00"
      }
     ],
     "places": [
      {
       "name": "א-סווידא, סוריה",
       "lat": 32.7094,
       "lon": 36.5687
      }
     ]
    },
    {
     "id": "NORTH-12212016-07",
     "title": "הצהרת מזכל חזבאללה על היקף נפגעי הארגון בשנתיים האחרונות",
     "summary": "מזכל חזבאללה נעים קאסם מסר כי אבדות הארגון בשנתיים האחרונות עומדות על כעשרת אלפים הרוגים ושלושים אלף פצועים, ללא חישוב שבויים.",
     "axis": "דרום לבנון וגבול ישראל-לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T23:37:50+00:00",
     "last_update_at": "2026-12-20T23:37:50+00:00",
     "what_is_not_verified": "אימות עצמאי של מניין הנפגעים וההרוגים שציין קאסם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50623",
       "published_at": "2026-12-20T23:37:50+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספר המשתתפים המדויק בהפגנת חזבאללה בביירות",
    "זהות היורים שגרמו למותו של המפגין בביירות",
    "נתוני הנפגעים של חזבאללה שנמסרו על ידי נעים קאסם",
    "ההיתכנות המדינית להצבת כוח רב-לאומי בגבול סוריה-לבנון במקום בדרום המדינה"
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
     "actor": "ישראל",
     "declared": [
      "הכרעה וסגירת חזיתות הלחימה",
      "דרישה לפריסת כל כוח בינלאומי חדש לאורך גבול סוריה-לבנון למניעת הברחות ולא בדרום לבנון",
      "נטילת אחריות ותחקור פגיעת השוגג בכוח אונדוף בסוריה"
     ],
     "inferred": [
      "שאיפה לשמר חופש פעולה מבצעי בדרום לבנון ללא מגבלות כוח בינלאומי",
      "חסימת צירי האספקה של חזבאללה מסוריה"
     ],
     "forecast": [
      "המשך פעולות ממוקדות לסיכול התבססות חזבאללה והתנגדות להסדרי ביטחון בינלאומיים המגבילים את צהל בדרום לבנון"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "שמירה על מאגר הנשק והתנגדות מוחלטת לכל מהלך לפירוק מנשק",
      "הפלת תוכניות הממשלה הלבנונית הפועלת בחסות אמריקאית",
      "המשך המחאות ללא גבולות עד שינוי המשוואה הפוליטית"
     ],
     "inferred": [
      "הפגנת עוצמה ברחוב כדי להרתיע את צבא לבנון והממשלה מעימות צבאי ישיר",
      "שיקום יכולות צבאיות ותשתיות שנפגעו במלחמה"
     ],
     "forecast": [
      "החרפת העימות הפוליטי וההפגנות בביירות למניעת יישום הסכמי פירוק הנשק"
     ]
    },
    {
     "actor": "צרפת",
     "declared": [
      "הצבת כוח רב-לאומי חדש בלבנון לאחר סיום משימת יוניפיל",
      "דרישה לנסיגת ישראל מדרום לבנון כדי להבטיח ביטחון בר-קיימא",
      "תמיכה בריבונות לבנון ובעם הלבנוני"
     ],
     "inferred": [
      "שימור מעמדה והשפעתה הדיפלומטית והצבאית בלבנון",
      "מניעת ואקום ביטחוני עם יציאת כוחות יוניפיל"
     ],
     "forecast": [
      "קידום יוזמה דיפלומטית במועצת הביטחון או במתכונת בינלאומית להקמת כוח משימה מחליף"
     ]
    },
    {
     "actor": "סוריה",
     "declared": [
      "דרישה מישראל לחזור להסכם הפרדת הכוחות מ-1974 ולסגת משטחים שנתפסו",
      "הסרת שארית הסנקציות של האיחוד האירופי וחידוש יחסים דיפלומטיים",
      "פתיחת מעברי הגבול עם לבנון להקלת תנועה ומסחר ושיקום תשתיות המדינה"
     ],
     "inferred": [
      "השבת הריבונות והלגיטימציה הבינלאומית באמצעות הידוק קשרים עם אירופה",
      "ייצוב הכלכלה והשליטה במעברים האסטרטגיים"
     ],
     "forecast": [
      "המשך צעדים הדרגתיים לפתיחת ערוצים דיפלומטיים מול אירופה תוך הימנעות מחיכוך ישיר עם ישראל"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/features/2026/12/21/thousands-rally-one-killed-hezbollah-protests-in-lebanon-raise-alarm?traffic_source=rss",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/hezbollah-demonstration-in-riad-al-solh-square/",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/165862/",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/macron-lebanon-calls-new-international-force-southern-lebanon",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/suwayda-armed-clashes-between-local-groups-tied-to-al-hijri/",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/21/beirut-anti-government-protest-hezbollah-lebanon",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/macron-lebanon-celebrate-christmas-french-peacekeepers",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135653",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50623",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/rjiha0ubme",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-21T06:25:35+00:00",
  "changes": {
   "NORTH-12212016-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנת ענק של תומכי חיזבאללה בביירות ואירוע ירי קטלני",
    "score": 1.0
   },
   "NORTH-12212016-02": {
    "kind": "possible",
    "prev": "פעילות צבאית והמשך שהיית כוחות צה\"ל בדרום לבנון",
    "score": 0.467
   },
   "NORTH-12212016-03": {
    "kind": "new"
   },
   "NORTH-12212016-04": {
    "kind": "possible",
    "prev": "היערכות לפגישת מנהיגי ארה\"ב וישראל בנושאי סוריה ולבנון",
    "score": 0.467
   },
   "NORTH-12212016-05": {
    "kind": "possible",
    "prev": "ביקור שר החוץ של נפאל בבסיס כוח האו\"ם בסוריה בעקבות תקיפה ישראלית",
    "score": 0.467
   },
   "NORTH-12212016-06": {
    "kind": "new"
   },
   "NORTH-12212016-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "הצהרת מנהיג חיזבאללה על היקף נפגעיו במערכה מול ישראל",
    "score": 1.0
   }
  }
 }
};
