/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-02T0048__yemen-202612020048.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-02T00:48:57+00:00",
   "window": {
    "from": "2026-12-01T00:48:57+00:00",
    "to": "2026-12-02T00:48:57+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612020048"
   },
   "summary": "הלחימה בתימן מתחדשת בעוצמה בין הממשלה התימנית הנתמכת בידי סעודיה לבין הכוחות החות'ים, כולל מתקפות קטלניות סמוך לגבול סעודיה. במקביל, סעודיה מהדקת את שיתוף הפעולה הביטחוני שלה באזור באמצעות חתימת הסכמי הגנה חדשים, בין היתר עם קטאר.",
   "fronts": [
    {
     "name": "החזית התימנית-סעודית",
     "status": "פעילה"
    },
    {
     "name": "מחוז תעז",
     "status": "פעילה"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12020048-01",
     "title": "מתקפת טילים של החות'ים בגבול סעודיה",
     "summary": "מתקפת טילים של החות'ים פגעה ביחידה צבאית וגרמה להרוגים ופצועים בקרב כוחות תימניים סמוך לגבול סעודיה",
     "axis": "תימן-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T12:08:16+00:00",
     "last_update_at": "2026-12-01T22:56:26+00:00",
     "what_is_not_verified": "מספר הנפגעים והאישור הרשמי מצד סעודיה או ממשלת תימן אינם מאומתים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21977769",
       "published_at": "2026-12-01T22:56:26+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261201-houthi-rebels-kill-60-yemeni-soldiers-in-missile-attack-near-saudi-border",
       "published_at": "2026-12-01T16:02:10+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthi-strike-kills-60-yemeni-soldiers-across-saudi-border",
       "published_at": "2026-12-01T13:51:01+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/01/houthi-strike-saudi-arabia-reportedly-kills-yemeni-soldiers",
       "published_at": "2026-12-01T12:40:28+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50065",
       "published_at": "2026-12-01T12:08:16+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12020048-02",
     "title": "חתימת הסכם הגנה בין סעודיה וקטאר",
     "summary": "סעודיה וקטאר חתמו על הסכם שיתוף פעולה והגנה במסגרת שיתוף הפעולה האזורי",
     "axis": "תימן-סעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T20:30:56+00:00",
     "last_update_at": "2026-12-01T22:56:26+00:00",
     "what_is_not_verified": "לא מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21977769",
       "published_at": "2026-12-01T22:56:26+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-arabia-and-qatar-sign-defence-pact",
       "published_at": "2026-12-01T20:30:56+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12020048-03",
     "title": "יירוט טילים בגאזאן",
     "summary": "כוחות הקואליציה יירטו והשמידו טילים בליסטיים ששיגרו החות'ים לכגאה גאזאן",
     "axis": "תימן-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T20:12:57+00:00",
     "last_update_at": "2026-12-01T20:12:57+00:00",
     "what_is_not_verified": "לא מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156911",
       "published_at": "2026-12-01T20:12:57+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'אזאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      }
     ]
    }
   ],
   "not_verified": [
    "מספר הנפגעים במתקפת הטילים בגבול סעודיה",
    "אישור רשמי מצד סעודיה או ממשלת תימן על מתקפת החות'ים",
    "אמיתות תיעודי צלפים ופגיעה ברכבים שפרסמו החות'ים"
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
     "value": 3.2435,
     "unit": "ILS",
     "change_pct": -2.04,
     "source_id": "src_ecb",
     "as_of": "2026-12-01T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "פגיעה בכוחות סעודיים ותימניים",
      "התנגדות לקואליציה בהובלת סעודיה"
     ],
     "inferred": [
      "שחיקת כוחות הממשלה התימנית ופטרוניה",
      "הרחבת השליטה בשטח וערעור היציבות בגבול סעודיה"
     ],
     "forecast": [
      "המשך מתקפות טילים וכטב\"מים לעבר יעדים בסעודיה ובתימן"
     ]
    },
    {
     "actor": "סעודיה וממשלת תימן",
     "declared": [
      "תמיכה בביטחון ויציבות האזור",
      "חיזוק עבודה משותפת ובריתות הגנה"
     ],
     "inferred": [
      "בלימת התפשטות החות'ים והגנה על גבולה הדרומי של הממלכה"
     ],
     "forecast": [
      "הדגשת שיתופי פעולה אזוריים והגברת התגובה הצבאית"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261201-houthi-rebels-kill-60-yemeni-soldiers-in-missile-attack-near-saudi-border",
     "accessed_at": "2026-12-02T00:48:57+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/01/houthi-strike-saudi-arabia-reportedly-kills-yemeni-soldiers",
     "accessed_at": "2026-12-02T00:48:57+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21977769",
     "accessed_at": "2026-12-02T00:48:57+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-arabia-and-qatar-sign-defence-pact",
     "accessed_at": "2026-12-02T00:48:57+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/houthi-strike-kills-60-yemeni-soldiers-across-saudi-border",
     "accessed_at": "2026-12-02T00:48:57+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/156911",
     "accessed_at": "2026-12-02T00:48:57+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50065",
     "accessed_at": "2026-12-02T00:48:57+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-01T11:54:19+00:00",
  "changes": {
   "YEMEN-12020048-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתקפת טילים של החות'ים בסעודיה",
    "score": 0.65
   },
   "YEMEN-12020048-02": {
    "kind": "new"
   },
   "YEMEN-12020048-03": {
    "kind": "possible",
    "prev": "יירוט טילים וכטב\"מים על ידי הקואליציה בהובלת סעודיה",
    "score": 0.467
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-02T0040__iran-202612020040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-02T00:40:27+00:00",
   "window": {
    "from": "2026-12-01T00:40:27+00:00",
    "to": "2026-12-02T00:40:27+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "iran-202612020040"
   },
   "summary": "הזירה מאופיינת במתיחות גוברת סביב תוכנית הגרעין האיראנית, מצור ימי אמריקאי ואיומים הדדיים על חופש השיט במפרץ הפרסי. ישראל נערכת לאפשרות של תקיפה עצמאית נגד מתקנים באיראן על רקע הסתייגות אמריקאית זמנית, בזמן שוושינגטון מהדקת סנקציות כלכליות ותעופה. במקביל, שלוחיה של איראן בלבנון ובתימן ממשיכים בפעילות צבאית ובעימותים מקומיים.",
   "fronts": [
    {
     "name": "ישראל וארה\"ב מול איראן",
     "status": "מתיחות גבוהה ואיומים הדדיים לקראת תקיפה אפשרית"
    },
    {
     "name": "חזית המפרץ והורמוז",
     "status": "חיכוך ימי מתמשך ומצור כלכלי"
    },
    {
     "name": "חזית השלוחים (לבנון ותימן)",
     "status": "עימותים פנימיים ופעילות צבאית של המיליציות"
    }
   ],
   "events": [
    {
     "id": "IRAN-12020040-01",
     "title": "חתימת הסכם הגנה בין סעודיה לקטר",
     "summary": "ערב הסעודית וקטר חתמו על הסכם הגנה במטרה לחזק את התיאום המשותף נוכח המתיחות האזורית המוגברת.",
     "axis": "הציר האזורי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T00:00:00+00:00",
     "last_update_at": "2026-12-02T00:00:00+00:00",
     "what_is_not_verified": "פרטים נוספים מעבר לחתימה עצמה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_src_aljazeera",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/2/iran-war-live-saudi-arabia-qatar-sign-defence-pact-for-joint-coordination?traffic_source=rss",
       "published_at": "2026-12-02T00:00:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-02",
     "title": "עימותים והפגנות בביירות בעקבות העברת תיק חומרי נפץ לבית משפט",
     "summary": "תומכי חיזבאללה הפגינו וחסמו צירים בביירות לאחר שממשלת לבנון העבירה תפיסת חומרי נפץ של הארגון לידי גוף משפטי מיוחד, ואירוע דרסות הביא למות חייל צבא לבנון.",
     "axis": "חזית לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T19:46:31+00:00",
     "last_update_at": "2026-12-01T23:42:21+00:00",
     "what_is_not_verified": "היקף הנזק המדויק והשלכות ארוכות הטווח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "fh_81f3c4deeefb1e8e",
       "url": "https://www.france24.com/en/middle-east/20261201-lebanon-hezbollah-explosives-beirut-protests",
       "published_at": "2026-12-01T23:42:21+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_81f3c4deeefb1e8e",
       "url": "https://www.al-monitor.com/originals/2026/12/lebanese-soldier-dies-after-vehicle-runs-him-over-airport-road",
       "published_at": "2026-12-01T19:46:31+00:00"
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
     "id": "IRAN-12020040-03",
     "title": "עצירת מכלית נפט המובילה נפט איראני בים התיכון או הערבי",
     "summary": "האיחוד האירופי ביצע השתלטות על מכלית שהובילה נפט איראני, רוסי וונצואלני.",
     "axis": "המצור והסנקציות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T23:14:53+00:00",
     "last_update_at": "2026-12-01T23:14:53+00:00",
     "what_is_not_verified": "זהות המכלית המלאה והמיקום המדויק בים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_src_iranintl",
       "url": "https://www.iranintl.com/en/202612014990",
       "published_at": "2026-12-01T23:14:53+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-04",
     "title": "הצהרת טראמפ על אישור מכירת מטוסים ווויתור על מערכות S-400 לטורקיה",
     "summary": "נשיא ארצות הברית הודיע כי טורקיה הסכימה להיפטר ממערכות ההגנה הרוסיות S-400 כדי שתוכל לרכוש מטוסי F-35.",
     "axis": "ארה\"ב וטורקיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T22:40:49+00:00",
     "last_update_at": "2026-12-01T23:03:52+00:00",
     "what_is_not_verified": "מועד הביצוע בפועל של העברת המערכות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_fdd",
       "source_root_id": "or_src_fdd",
       "url": "https://www.fdd.org/analysis/dont-let-turkey-shift-its-s-400-problem-to-saudi-arabia/",
       "published_at": "2026-12-01T23:03:52+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_src_fdd",
       "url": "https://www.middleeasteye.net/news/trump-sell-f-35-jets-turkey-after-it-agreed-give-s-400",
       "published_at": "2026-12-01T22:40:49+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-05",
     "title": "פגיעה בעשרות כלי שיט במצר הורמוז",
     "summary": "גורמים איראניים דיווחו כי לפחות שלושים כלי שיט נפגעו ממטענים או תקיפות במצר הורמוז בנובמבר, במסגרת מאבק שליטה במים.",
     "axis": "המפרץ והורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T22:05:21+00:00",
     "last_update_at": "2026-12-01T22:05:21+00:00",
     "what_is_not_verified": "האם הפגיעות נגרמו ממוקשים ימיים או מכטב\"מים וטילים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_src_mee",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/mines-or-missiles-whats-behind-dozens-vessels-being-hit-strait-hormuz",
       "published_at": "2026-12-01T22:05:21+00:00"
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
     "id": "IRAN-12020040-06",
     "title": "חידוש חלקי של פעילות בבית זיקוק באבו דאבי לאחר תקיפה איראנית",
     "summary": "חברת האלומיניום האמירית חידשה כ-75 אחוזים מהפעילות בבית הזיקוק אל טווילה בעקבות פגיעה איראנית קודמת בחודש מרץ.",
     "axis": "המפרץ והורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-03-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T21:00:23+00:00",
     "last_update_at": "2026-12-01T21:00:23+00:00",
     "what_is_not_verified": "מועד החזרה המלאה לפעילות המתוכננת ב-2027",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_src_mee",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/emirates-global-aluminum-says-operations-mostly-restored-after-iranian",
       "published_at": "2026-12-01T21:00:23+00:00"
      }
     ],
     "places": [
      {
       "name": "אל טווילה, איחוד האמירויות",
       "lat": 24.7358,
       "lon": 54.6852
      }
     ]
    },
    {
     "id": "IRAN-12020040-07",
     "title": "שיחה בין דונלד טראמפ לגדי איזנקוט",
     "summary": "נשיא ארצות הברית דונלד טראמפ קיין שיחה בטוחה ובונה עם גדי איזנקוט וציין כי עמדותיהם סביב סוגיית איראן דומות.",
     "axis": "ישראל וארה\"ב מול איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T14:13:40+00:00",
     "last_update_at": "2026-12-01T21:28:47+00:00",
     "what_is_not_verified": "פרטי ההסכמות המדיניות המלאות מאחורי הקלעים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_src_mee",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-says-he-and-eisenkot-have-same-views-iran",
       "published_at": "2026-12-01T21:28:47+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_src_mee",
       "url": "https://www.iranintl.com/en/202612013821",
       "published_at": "2026-12-01T18:07:31+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_src_mee",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/21975772",
       "published_at": "2026-12-01T16:48:58+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_src_mee",
       "url": "https://t.me/abualiexpress/134569",
       "published_at": "2026-12-01T16:45:27+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_src_mee",
       "url": "https://www.ynet.co.il/news/article/s1m5hih17x",
       "published_at": "2026-12-01T14:13:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-08",
     "title": "הפחתת הזרמת החשמל בטהראן בשל משבר אנרגיה",
     "summary": "רשויות איראן הפחיתו את אספקת החשמל בעיר הבירה על רקע העמקת משבר הכלכלה והאנרגיה.",
     "axis": "הפנים באיראן והכלכלה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T20:37:52+00:00",
     "last_update_at": "2026-12-01T20:37:52+00:00",
     "what_is_not_verified": "היקף ההשפעה המדויק על האוכלוסייה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_src_almonitor",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-cuts-power-tehran-energy-crisis-deepens-what-know",
       "published_at": "2026-12-01T20:37:52+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12020040-09",
     "title": "איומי יו\"ר הפרלמנט האיראני קאליבף בנוגע למצור הימי",
     "summary": "יו\"ר הפרלמנט האיראני מחמד קאליבף הצהיר כי אם איראן לא תוכל לייצא נפט מהמפרץ הפרסי, איש לא יוכל לייצא, וכי איראן תגיב למצור.",
     "axis": "המצור והסנקציות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T16:04:50+00:00",
     "last_update_at": "2026-12-01T19:16:43+00:00",
     "what_is_not_verified": "טיב האמצעים שבהם תנקוט איראן לפריצת המצור",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_src_tg_abualiexpress",
       "url": "https://t.me/abualiexpress/134579",
       "published_at": "2026-12-01T19:16:43+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_src_tg_abualiexpress",
       "url": "https://www.iranintl.com/en/202612014215",
       "published_at": "2026-12-01T17:44:39+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_src_tg_abualiexpress",
       "url": "https://en.irna.ir/news/86338047/Enemy-must-pay-higher-costs-for-naval-blockade-Ghalibaf",
       "published_at": "2026-12-01T16:04:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-10",
     "title": "החמרת סנקציות והשבתת חברות תעופה איראניות בטורקיה",
     "summary": "הרשויות בטורקיה ביטלו היתרי טיסה לחלק מחברות התעופה האיראניות ונסגרה חברת קרקע ששימשה אותן בעקבות לחץ אמריקאי.",
     "axis": "המצור והסנקציות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T18:45:09+00:00",
     "last_update_at": "2026-12-01T18:45:09+00:00",
     "what_is_not_verified": "האם יוקמו חברות חלופיות עוקפות סנקציות בהצלחה מלאה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_fdd",
       "source_root_id": "or_src_fdd",
       "url": "https://www.fdd.org/analysis/policy-briefs/u-s-sanctions-disrupt-iranian-flights-into-turkey-but-enforcement-gaps-remain/",
       "published_at": "2026-12-01T18:45:09+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-11",
     "title": "תקיפה טילים של החות'ים על חיילים תימנים סמוך לגבול סעודיה",
     "summary": "מתקפת טילים של המורדים החות'ים הגיעה אל כוחות צבא תימן בקרבת גבול סעודיה וגרמה לנפגעים רבים.",
     "axis": "השלוחים (חות'ים)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T16:02:10+00:00",
     "last_update_at": "2026-12-01T16:02:10+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_src_france24",
       "url": "https://www.france24.com/en/middle-east/20261201-houthi-rebels-kill-60-yemeni-soldiers-in-missile-attack-near-saudi-border",
       "published_at": "2026-12-01T16:02:10+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-12",
     "title": "דיווחים על היערכות ישראלית לתקיפה באיראן ובלימתה על ידי ארה\"ב",
     "summary": "פורסם כי ראש ממשלת ישראל וידא את מוכנות הכוחות לתקיפה אפשרית במתקני גרעין, אנרגיה ונשק כימי באיראן, אך נתקל בהתנגדות מצד ממשל טראמפ שניסה להניאו מכך.",
     "axis": "ישראל וארה\"ב מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T23:07:34+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-30T23:07:34+00:00",
     "last_update_at": "2026-12-01T15:07:31+00:00",
     "what_is_not_verified": "האם התקבלה החלטה סופית על ביצוע התקיפה בפועל",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_src_israelhayom",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/21973478",
       "published_at": "2026-12-01T15:07:31+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_src_israelhayom",
       "url": "https://www.ynet.co.il/news/article/r1rt11ihjxx",
       "published_at": "2026-12-01T14:33:42+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_src_israelhayom",
       "url": "https://www.walla.co.il/news/military/383963987",
       "published_at": "2026-12-01T11:52:09+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_src_israelhayom",
       "url": "https://t.me/lelotsenzura/95182",
       "published_at": "2026-12-01T11:14:03+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_src_israelhayom",
       "url": "https://t.me/alexmehacarmel/50059",
       "published_at": "2026-11-30T23:07:34+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מועדים מדויקים של פעולות צבאיות מתוכננות מצד ישראל באיראן",
    "היקף הנזק המלא ממטענים או טילים במצר הורמוז"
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
     "value": 3.2435,
     "unit": "ILS",
     "change_pct": -2.04,
     "source_id": "src_ecb",
     "as_of": "2026-12-01T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "שבירת המצור הימי האמריקאי והמשך ייצוא נפט",
      "תגובה על פעולות עוינות במפרץ"
     ],
     "inferred": [
      "הפעלת לחץ על השווקים הכלכליים הגלובליים",
      "שימוש בשלוחים כדי להסיט את תשומת הלב מהלחץ הכלכלי הפנימי"
     ],
     "forecast": [
      "הגברת פעילות ימית התקפית במפרץ",
      "המשך ניסיונות לעקוף סנקציות כלכליות ותעופתיות"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "מניעת השגת נשק גרעיני מאיראן"
     ],
     "inferred": [
      "הכנת אופציית תקיפה צבאית עצמאית נגד מתקני אנרגיה וגרעין",
      "בחינת שיתוף פעולה מדיני עם הנהגות עתידיות אפשריות"
     ],
     "forecast": [
      "המשך הכוננות המבצעית לתקיפה",
      "תיאום או לחץ מול הממשל בארה\"ב"
     ]
    },
    {
     "actor": "ארה\"ב",
     "declared": [
      "הטלת מצצור ואכיפת סנקציות כלכליות נרחבות על איראן",
      "מניעת הגעה של נשק וציוד דו-שימושי למדינות המפרץ שיסכן טכנולוגיות מתקדמות"
     ],
     "inferred": [
      "מניעת הידרדרות למלחמה אזורית כוללת בטווח הקצר",
      "אכיפת בידוד מדיני וכלכלי על טהראן"
     ],
     "forecast": [
      "המשך לחץ כלכלי באמצעות מבצעים ימיים וסנקציות",
      "ריסון פעולות צבאיות ישראליות ישירות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/2/iran-war-live-saudi-arabia-qatar-sign-defence-pact-for-joint-coordination?traffic_source=rss",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/iran-cuts-power-tehran-energy-crisis-deepens-what-know",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_fdd",
     "url": "https://www.fdd.org/analysis/policy-briefs/u-s-sanctions-disrupt-iranian-flights-into-turkey-but-enforcement-gaps-remain/",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261201-houthi-rebels-kill-60-yemeni-soldiers-in-missile-attack-near-saudi-border",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612014215",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86338047/Enemy-must-pay-higher-costs-for-naval-blockade-Ghalibaf",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/21973478",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-says-he-and-eisenkot-have-same-views-iran",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134579",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50059",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95182",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383963987",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/r1rt11ihjxx",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-01T11:40:29+00:00",
  "changes": {
   "IRAN-12020040-01": {
    "kind": "new"
   },
   "IRAN-12020040-02": {
    "kind": "new"
   },
   "IRAN-12020040-03": {
    "kind": "new"
   },
   "IRAN-12020040-04": {
    "kind": "new"
   },
   "IRAN-12020040-05": {
    "kind": "new"
   },
   "IRAN-12020040-06": {
    "kind": "new"
   },
   "IRAN-12020040-07": {
    "kind": "new"
   },
   "IRAN-12020040-08": {
    "kind": "new"
   },
   "IRAN-12020040-09": {
    "kind": "new"
   },
   "IRAN-12020040-10": {
    "kind": "new"
   },
   "IRAN-12020040-11": {
    "kind": "new"
   },
   "IRAN-12020040-12": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-02T0048__ukraine-202612020048.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-02T00:48:15+00:00",
   "window": {
    "from": "2026-12-01T00:48:15+00:00",
    "to": "2026-12-02T00:48:15+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "ukraine-202612020048"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה נמשכת ביתר שאת, כאשר רוסיה מנהלת מתקפות אוויריות כבדות ויומיומיות על תשתיות וערים אוקראיניות כמו קייב ואודסה, בעוד אוקראינה ממשיכה לפתח אמצעי לחימה מקומיים ודורשת תגובה אגרסיבית. במקביל, המעצמות וגורמים בינלאומיים ממשיכים במגעים דיפלומטיים סגורים ובהטלת סנקציות, לצד חשש גובר מהתרחבות העימות לאזורים נוספים באירופה.",
   "fronts": [
    {
     "name": "החזית האוקראינית הפנימית (קייב, אודסה, צ'רקסי)",
     "status": "פעילה מאוד תחת מתקפות טילים וכטב\"מים רוסיים"
    },
    {
     "name": "גבולות נאט\"ו ומדינות הבלטיות",
     "status": "דריכות גבוהה ואירועי יירוט אוויריים"
    },
    {
     "name": "זירת עומק רוסיה (תקיפות כטב\"מים אוקראיניות)",
     "status": "פעילות התקפית אוקראינית לעבר מתקנים תעשייתיים וצבאיים בתוך שטחי רוסיה"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12020048-01",
     "title": "מתקפת טילים וכטב\"מים משולבת על קייב",
     "summary": "רוסיה ביצעה מתקפת טילים ורחפנים רחבת היקף במהלך היום על הבירה קייב וערים נוספות, שהביאה להרוגים, פצועים ולנזק במבנים אזרחיים ושגרירויות.",
     "axis": "מתקפות אוויריות ואסטרטגיות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T12:51:01+00:00",
     "last_update_at": "2026-12-01T19:21:40+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_kyiv_independent",
       "url": "https://kyivindependent.com/ukraine-war-latest-kyiv-cherkasy-hit-in-deadly-day-time-russian-barrage-on-ukraine/",
       "published_at": "2026-12-01T19:21:40+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_kyiv_independent",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/01/8065566/",
       "published_at": "2026-12-01T18:56:00+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_kyiv_independent",
       "url": "https://www.bbc.co.uk/news/articles/cxj0514zge6yo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-01T15:58:01+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_kyiv_independent",
       "url": "https://www.theguardian.com/world/video/2026/dec/01/explosion-interrupts-court-hearing-in-kyiv-during-russian-attack-video",
       "published_at": "2026-12-01T14:06:38+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_kyiv_independent",
       "url": "https://www.theguardian.com/world/2026/dec/01/russia-launches-mass-missile-and-drone-strikes-on-ukraine",
       "published_at": "2026-12-01T12:51:01+00:00"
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
     "id": "UKRAINE-12020048-02",
     "title": "פגיעה במגורים ובמעון שגריר בריטניה בקייב",
     "summary": "במהלך מתקפת הטילים בקייב נפגע מעון שגריר בריטניה ממფץ רסיסים ונזק נגרם למבני מגורים.",
     "axis": "מתקפות אוויריות ואסטרטגיות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T12:51:01+00:00",
     "last_update_at": "2026-12-01T12:51:01+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_andy_burnham_uk_officials",
       "url": "https://www.theguardian.com/world/2026/dec/01/russia-launches-mass-missile-and-drone-strikes-on-ukraine",
       "published_at": "2026-12-01T12:51:01+00:00"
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
     "id": "UKRAINE-12020048-03",
     "title": "אישור רשמי של מערכת רובוטית ימית-יבשתית אוקראינית",
     "summary": "משרד ההגנה האוקראיני ומרכז החדשנות Brave1 אישרו לשימוש צבאי את המערכת הרובוטית האמפיבית הראשונה מתוצרת מקומית בשם טריטון.",
     "axis": "סיוע צבאי ופיתוח אמצעי לחימה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T00:31:00+00:00",
     "last_update_at": "2026-12-02T00:31:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_af16e70fc3115773",
       "url": "https://www.ukrinform.net/rubric-ato/4190573-ukraine-approves-triton-its-first-amphibious-ground-robotic-system-for-military-use.html",
       "published_at": "2026-12-02T00:31:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12020048-04",
     "title": "יירוט מטוס ריגול רוסי מעל הים התיכון/הבלטי על ידי פולין",
     "summary": "מטוסי קרב פולניים מבסיס מלבורק יירטו מטוס ריגול רוסי מסוג IL-20 מעל המים הבינלאומיים בים הבלטי.",
     "axis": "הגנה אזורית וחיכוך בגבולות נאט\"ו",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T23:39:24+00:00",
     "last_update_at": "2026-12-01T23:39:24+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_70448075f71b21eb",
       "url": "https://kyivindependent.com/polish-jets-intercept-russian-plane-amid-heightened-tensions-with-moscow/",
       "published_at": "2026-12-01T23:39:24+00:00"
      }
     ],
     "places": [
      {
       "name": "אוסקה, פולין",
       "lat": 54.5811,
       "lon": 16.8613
      },
      {
       "name": "מאלבורק, פולין",
       "lat": 54.0358,
       "lon": 19.0368
      }
     ]
    },
    {
     "id": "UKRAINE-12020048-05",
     "title": "שריפה במתקן אחסון באודסה כתוצאה מתקיפה",
     "summary": "כוחות רוסיים תקפו מבנה משרדים ומחסן של מוצרי צריכה באודסה, מה שהוביל לדליקה ענקית ולפעולות כיבוי נרחבות.",
     "axis": "מתקפות אוויריות ואסטרטגיות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T18:12:00+00:00",
     "last_update_at": "2026-12-01T18:12:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_99405b902156a3a0",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/01/8065560/",
       "published_at": "2026-12-01T18:12:00+00:00"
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
     "id": "UKRAINE-12020048-06",
     "title": "תקיפת גשר באזור צ'רקסי",
     "summary": "דווח על ידי גורמים שונים כי גשר חיוני באזור העיר צ'רקסי באוקראינה הושמד כתוצאה מתקיפה רוסית.",
     "axis": "מתקפות אוויריות ואסטרטגיות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T19:21:40+00:00",
     "last_update_at": "2026-12-01T19:56:43+00:00",
     "what_is_not_verified": "היקף הנזק המלא והאחריות המדויקת לפרטי האירוע מופיעים בדיווחים שאינם ממקור רשמי ישיר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50081",
       "published_at": "2026-12-01T19:56:43+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-kyiv-cherkasy-hit-in-deadly-day-time-russian-barrage-on-ukraine/",
       "published_at": "2026-12-01T19:21:40+00:00"
      }
     ],
     "places": [
      {
       "name": "צ'רקסי, אוקראינה",
       "lat": 49.4447,
       "lon": 32.0588
      }
     ]
    }
   ],
   "not_verified": [
    "טענות אוקראינה על פגיעה במפעל הדלק המוצק במחוז לנינגרד ובמטוס MiG-31 בבסיס חוטילובו",
    "ההערכות המדויקות לגבי היקף האבידות החודשיות של הצבא הרוסי",
    "פרטי מתווה השלום וההתקדמות המדויקת בשיחות הדיפלומטיות שמנהלים שליחי ארצות הברית"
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
     "value": 1.0907,
     "unit": "USD",
     "change_pct": 0.12,
     "source_id": "src_ecb",
     "as_of": "2026-12-01T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "להגיב בעוצמה על מתקפות הטילים הרוסיות",
      "להרחיב את יכולות הפעולה ארוכות הטווח ולפתח ייצור אמצעי לחימה מקומיים"
     ],
     "inferred": [
      "שחיקת היכולות האסטרטגיות של רוסיה באמצעות תקיפות בעומק שטחה",
      "שימור התמיכה הצבאית והכלכלית הבינלאומית"
     ],
     "forecast": [
      "הגברת השימוש ברमזורים ובכטב\"מים פרי פיתוח עצמי נגד יעדים ברוסיה",
      "המשך הדרישה לקבלת מערכות הגנה אווירית נוספות מבני בריתה"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "פגיעה בתשתיות קריטיות וביכולת העמידה של אוקראינה בעונת החורף"
     ],
     "inferred": [
      "ניסיון לשבור את הרוח הציבורית והכלכלית של אוקראינה באמצעות מתקפות כבדות",
      "הרחקת נכסים אסטרטגיים (כמו מפציצים) לעומק המדינה כדי להגן עליהם מפני פגיעות"
     ],
     "forecast": [
      "המשך מטחי טילים וכטב\"מים נגד ערים מרכזיות באוקראינה",
      "ניסיונות עקיפים לפגוע בתשתיות תמיכה לוגיסטיות של אוקראינה באירופה"
     ]
    },
    {
     "actor": "ארצות הברית ונאט\"ו",
     "declared": [
      "מניעת התפשטות המלחמה מעבר לגבולות אוקראינה ורוסיה",
      "המשך מאמצי התיווך והגעת פתרון דיפלומטי לסכסוך"
     ],
     "inferred": [
      "חשש מהסלמה ישירה בין רוסיה לברית נאט\"ו בעקבות זליגת אירועים למדינות שכנות",
      "חיפוש מתווה שיאפשר הפחתת מתחים מבלי לוותר על עקרונות הביטחון האירופי"
     ],
     "forecast": [
      "הגברת הפיקוח והאבטחה סביב גבולות נאט\"ו ומדינות הבלטיות",
      "המשך הלחץ הדיפלומטי והכלכלי לצד ניסיונות גישור משתנים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cxj0514zge6yo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-02T00:48:15+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/01/russia-launches-mass-missile-and-drone-strikes-on-ukraine",
     "accessed_at": "2026-12-02T00:48:15+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/ukraine-war-latest-kyiv-cherkasy-hit-in-deadly-day-time-russian-barrage-on-ukraine/",
     "accessed_at": "2026-12-02T00:48:15+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/01/8065560/",
     "accessed_at": "2026-12-02T00:48:15+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50081",
     "accessed_at": "2026-12-02T00:48:15+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4190573-ukraine-approves-triton-its-first-amphibious-ground-robotic-system-for-military-use.html",
     "accessed_at": "2026-12-02T00:48:15+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-01T11:53:02+00:00",
  "changes": {
   "UKRAINE-12020048-01": {
    "kind": "new"
   },
   "UKRAINE-12020048-02": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "מתקפת טילים ורחפנים רוסית על קייב",
    "score": 1.0
   },
   "UKRAINE-12020048-03": {
    "kind": "new"
   },
   "UKRAINE-12020048-04": {
    "kind": "new"
   },
   "UKRAINE-12020048-05": {
    "kind": "new"
   },
   "UKRAINE-12020048-06": {
    "kind": "possible",
    "prev": "תקיפת כוחות רוסיים בצ'רקאסי",
    "score": 0.633
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-01T1200__north-202612011200.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-01T12:00:46+00:00",
   "window": {
    "from": "2026-11-30T12:00:46+00:00",
    "to": "2026-12-01T12:00:46+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612011200"
   },
   "summary": "הגזרה הצפונית מתאפיינת בלחימה וחיכוך מתמשכים בין ישראל לחיזבאללה בלבנון, לצד לחץ בינלאומי גובר בדמות דוח או\"ם המאשים את ישראל בפשעי מלחמה. בתוך לבנון מעמיקים העימותים הפוליטיים והביטחוניים סביב צעדי הממשלה נגד חיזבאללה, כולל מעצר חשודים בצפון לבנון ובדיקות משפטיות וצבאיות. בסוריה נמשכים תהליכי ייצוב משטריים ומשפטיים לצד מעצרי דמויות מהמשטר הקודם.",
   "fronts": [
    {
     "name": "חזית לבנון-ישראל",
     "status": "פעילה (תקיפות, הרס, עימותים צבאיים ודיפלומטיים)"
    },
    {
     "name": "הזירה הפנים-לבנונית",
     "status": "מתוחה (עימות בין ממשלת לבנון וחיזבאללה סביב ריבונות ואכיפת חוק)"
    },
    {
     "name": "חזית סוריה",
     "status": "התייצבות שלטונית מלווה בצעדי אכיפה פנימיים ומעצרי בכירים לשעבר"
    }
   ],
   "events": [
    {
     "id": "NORTH-12011200-01",
     "title": "דוח האו\"ם המאשים את ישראל בפשעי מלחמה בלבנון",
     "summary": "נציבות זכויות האדם של האו\"ם פרסמה דוח הקובע שיש יש ראיות לכך שביצעה פשעים נגד האנושות ופשעי מלחמה בלבנון, כולל עקירה כפויה והריגת אזרחים ותקיפות כטב\"מים.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T06:24:58+00:00",
     "last_update_at": "2026-12-01T11:33:37+00:00",
     "what_is_not_verified": "טענות האו\"ם בדבר פשעי מלחמה ומדיניות שיטתית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.theguardian.com/world/2026/dec/01/israel-crimes-against-humanity-lebanon-hezbollah-un-report-human-rights",
       "published_at": "2026-12-01T11:33:37+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.al-monitor.com/originals/2026/12/un-slams-likely-israeli-war-crimes-lebanon",
       "published_at": "2026-12-01T11:30:25+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.france24.com/en/middle-east/20261201-un-report-slams-likely-israeli-crimes-against-humanity-lebanon-hezbollah",
       "published_at": "2026-12-01T09:54:48+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.al-monitor.com/originals/2026/12/israel-committed-war-crimes-murder-and-forcible-transfer-lebanon-un-investigation",
       "published_at": "2026-12-01T09:46:39+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.ynet.co.il/news/article/bjfk0whyxg",
       "published_at": "2026-12-01T09:41:03+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.aa.com.tr/en/middle-east/un-report-finds-reasonable-grounds-to-believe-israel-committed-war-crimes-in-lebanon-since-march-2026/4143771",
       "published_at": "2026-12-01T09:39:26+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.maariv.co.il/breaking-news/article-1394143",
       "published_at": "2026-12-01T09:17:31+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.aljazeera.com/news/2026/12/1/un-says-israel-may-have-committed-war-crimes-in-lebanon-since-march-2026?traffic_source=rss",
       "published_at": "2026-12-01T09:17:30+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/21970667",
       "published_at": "2026-12-01T09:09:09+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_un_office_of_the_high_commissioner_for_h",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/970446/un-investigaton-finds-israel-committed-war-crimes-including-killings-a/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970446",
       "published_at": "2026-12-01T06:24:58+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12011200-02",
     "title": "מעצר הגנרל הסורי לשעבר בסוריה ובלבנון",
     "summary": "הבכיר הסורי לשעבר בסוריה ויועץ אסד, באסם אל-חאסן, נעצר בלבנון לבקשת צרפת עקב חשד למעורבות במתקפות נשק כימי.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-30T16:21:51+00:00",
     "last_update_at": "2026-12-01T11:28:32+00:00",
     "what_is_not_verified": "האם יוסגר בפועל לצרפת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/1/who-is-bassam-al-hassan-the-syrian-general-arrested-in-lebanon?traffic_source=rss",
       "published_at": "2026-12-01T11:28:32+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/1/30-11-reported-bassam-al-hassan-arrested-lebanon?traffic_source=rss",
       "published_at": "2026-12-01T04:51:49+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cmly74nvjglzo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-11-30T19:37:09+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/lebanon-arrests-former-assad-aide-over-2013-chemical-attack",
       "published_at": "2026-11-30T16:21:51+00:00"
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
     "id": "NORTH-12011200-03",
     "title": "ישיבת ממשלת לבנון והיערכות צבא לבנון סביב החלטות נגד חיזבאללה",
     "summary": "ממשלת לבנון מתכנסת לדון בהעברת תיק חומרי נפץ למועצת המשפט, וחיזבאללה קורא להפגנות מחאה בעוד צבא לבנון נערך בביירות.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T15:03:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-30T15:03:00+00:00",
     "last_update_at": "2026-12-01T11:17:01+00:00",
     "what_is_not_verified": "טיב ההחלטות הסופיות ותגובת חיזבאללה בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134538",
       "published_at": "2026-12-01T11:17:01+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/157597/",
       "published_at": "2026-12-01T11:08:44+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/970343/lebanons-cabinet-faces-mounting-pressure-to-refer-dahr-al-baydar-explo/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970343",
       "published_at": "2026-11-30T15:03:00+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "בעבּדא, לבנון",
       "lat": 33.8336,
       "lon": 35.5446
      }
     ]
    },
    {
     "id": "NORTH-12011200-04",
     "title": "משפט חיילים סורים על הריגת פרמדיק",
     "summary": "בית משפט צבאי בסוריה גזר שני שנות מאסר על שני חיילים שהורשעו בהריגת איש רפואה מתנדב בבית חולים.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T10:28:44+00:00",
     "last_update_at": "2026-12-01T10:28:44+00:00",
     "what_is_not_verified": "טענות הגנה על מצב של זעם עז",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_sana",
       "url": "https://www.newarab.com/news/syria-jails-soldiers-2-years-over-volunteer-medics-killing",
       "published_at": "2026-12-01T10:28:44+00:00"
      }
     ],
     "places": [
      {
       "name": "סווידא, סוריה",
       "lat": 32.7094,
       "lon": 36.5687
      }
     ]
    },
    {
     "id": "NORTH-12011200-05",
     "title": "תקיפות והרס בדרום לבנון",
     "summary": "כוחות ישראליים מבצעים פעולות הריסה ומדווח על ירי ארטילרי לעבר ואדי זבקין ופאתי אל-קוסייר בדרום לבנון, לצד תקיפת רחפן בכפר עיטה אל-ג'אבל.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T13:22:33+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-30T13:22:33+00:00",
     "last_update_at": "2026-12-01T10:23:52+00:00",
     "what_is_not_verified": "היקף הנזק המלא והנפגעים בכל אירוע תקיפה ספציפי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_al_manar_correspondent",
       "url": "https://english.almanar.com.lb/article/157557/",
       "published_at": "2026-12-01T10:23:52+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_al_manar_correspondent",
       "url": "https://english.almanar.com.lb/article/157527/",
       "published_at": "2026-12-01T09:44:54+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_al_manar_correspondent",
       "url": "https://t.me/alexmehacarmel/50042",
       "published_at": "2026-11-30T13:22:33+00:00"
      }
     ],
     "places": [
      {
       "name": "זבקין, לבנון",
       "lat": 33.1644,
       "lon": 35.2665
      },
      {
       "name": "עיטה אל-שעב, לבנון",
       "lat": 33.0991,
       "lon": 35.3408
      }
     ]
    },
    {
     "id": "NORTH-12011200-06",
     "title": "מעצר חשודים בצפון לבנון בחשד להשתייכות לתא צבאי של חיזבאללה",
     "summary": "כוחות הביטחון הפנים של לבנון עצרו חמישה גברים באזור בין בתרון ובשרי בצפון לבנון, והוציאו צווי מעצר לשלושה פעילי חיזבאללה נוספים.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-10T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T10:23:02+00:00",
     "last_update_at": "2026-12-01T10:23:02+00:00",
     "what_is_not_verified": "הקשר המדויק ומלוא היקף הפעילות של התא החשוד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_alma",
       "source_root_id": "or_internal_security_forces",
       "url": "https://israel-alma.org/the-arrest-of-five-suspects-in-northern-lebanon-a-suspected-hezbollah-military-cell-and-another-test-of-the-lebanese-states-sovereignty/",
       "published_at": "2026-12-01T10:23:02+00:00"
      }
     ],
     "places": [
      {
       "name": "בתרון, לבנון",
       "lat": 34.2549,
       "lon": 35.6589
      },
      {
       "name": "בּשרי, לבנון",
       "lat": 34.2507,
       "lon": 36.01
      }
     ]
    }
   ],
   "not_verified": [
    "טענות האו\"ם המפורטות בדוח בדבר כוונות שיטתיות של ישראל לפשעי מלחמה",
    "היקף התכנון המדויק של התא הצבאי של חיזבאללה בצפון לבנון",
    "פרטי ההחלטות הסודיות של ממשלת לבנון בעניין צעדים נגד חיזבאללה"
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
     "value": 3.3109,
     "unit": "ILS",
     "change_pct": 0.05,
     "source_id": "src_ecb",
     "as_of": "2026-11-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [],
     "inferred": [
      "פגיעה בתשתיות הצבאיות של חיזבאללה",
      "הרחקת כוחות חיזבאללה מהגבול",
      "מניעת התחמשות והתבססות מחדש בדרום לבנון"
     ],
     "forecast": [
      "המשך התקיפות הנקודתיות והנוכחות הצבאית בדרום לבנון",
      "התמודדות עם לחץ דיפלומטי ובינלאומי הולך וגובר מצד גופי האו\"ם"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "המשך 'ההתנגדות' והגנה על לבנון מפני תוקפנות ישראלית",
      "דחיית צעדים משפטיים ומדיניים של רשויות לבנון נגד פעיליה"
     ],
     "inferred": [
      "שימור יכולות לוגיסטיות וצבאיות גם באזורים צפוניים של לבנון",
      "בלימת הניסיונות של ממשלת לבנון להפעיל עליה מרות משפטית"
     ],
     "forecast": [
      "הגברת המחאות הציבוריות ולחץ פוליטי בתוך לבנון נגד החלטות הממשלה",
      "המשך עימות מוגבל מול צה\"ל בגבול הצפון"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "שמירה על החוק והסדר ואכיפת ריבונות המדינה"
     ],
     "inferred": [
      "ניסיון לאזן בין לחץ בינלאומי וגורמים פנימיים לבין החשש מתגובה אלימה של חיזבאללה",
      "הגבלת פעילות חמושה עצמאית מחוץ למסגרת המדינה"
     ],
     "forecast": [
      "התמודדות עם משברים פוליטיים ואיומי מחאה אלימים מצד חיזבאללה ותומכיו"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/1/30-11-reported-bassam-al-hassan-arrested-lebanon?traffic_source=rss",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/the-arrest-of-five-suspects-in-northern-lebanon-a-suspected-hezbollah-military-cell-and-another-test-of-the-lebanese-states-sovereignty/",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/157527/",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/israel-committed-war-crimes-murder-and-forcible-transfer-lebanon-un-investigation",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/un-report-finds-reasonable-grounds-to-believe-israel-committed-war-crimes-in-lebanon-since-march-2026/4143771",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cmly74nvjglzo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261201-un-report-slams-likely-israeli-crimes-against-humanity-lebanon-hezbollah",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/01/israel-crimes-against-humanity-lebanon-hezbollah-un-report-human-rights",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/21970667",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/970343/lebanons-cabinet-faces-mounting-pressure-to-refer-dahr-al-baydar-explo/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970343",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1394143",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syria-jails-soldiers-2-years-over-volunteer-medics-killing",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134538",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50042",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/bjfk0whyxg",
     "accessed_at": "2026-12-01T12:00:46+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-30T23:48:52+00:00",
  "changes": {
   "NORTH-12011200-01": {
    "kind": "new"
   },
   "NORTH-12011200-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מעצר בסאם אל-חסן בביירות",
    "score": 1.0
   },
   "NORTH-12011200-03": {
    "kind": "new"
   },
   "NORTH-12011200-04": {
    "kind": "new"
   },
   "NORTH-12011200-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות צה\"ל בדרום לבנון",
    "score": 1.0
   },
   "NORTH-12011200-06": {
    "kind": "new"
   }
  }
 }
};
