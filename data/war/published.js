/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-09T0342__yemen-202612090342.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-09T03:42:17+00:00",
   "window": {
    "from": "2026-12-08T03:42:17+00:00",
    "to": "2026-12-09T03:42:17+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612090342"
   },
   "summary": "הלחימה בזירת תימן והחות'ים כוללת הסלמה משמעותית של תקיפות אוויריות ובליסטיות שמבצעים החות'ים מתימן לעבר מטרות אזרחיות וסמליליות בעומק סעודיה, ובכלל זה פגיעה במגדל קינגדום בריאד ושיגור כטב\"מים וטילי שיוט. מנגד, סעודיה והקואליציה בהובלתה מגיבות באמצעות יירוטים של האמצעים באוויר ותקיפות אוויריות נגד תשתיות ומשגרים בשטח תימן.",
   "fronts": [
    {
     "name": "ציר תימן-סעודיה",
     "status": "פעיל והסלמה בתקיפות טילים וכטב\"מים לעבר סעודיה מול תגובה אווירית של הקואליציה בתימן"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12090342-01",
     "title": "פגיעת טיל בליסטי במגדל קינגדום בריאד",
     "summary": "טיל בליסטי פגע בכניסה למגדל קינגדום בריאד בירת סעודיה, וכתוצאה מכך נפגעו 13 בני אדם.",
     "axis": "ציר תימן-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:46:27+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T00:46:27+00:00",
     "last_update_at": "2026-12-09T03:31:28+00:00",
     "what_is_not_verified": "היקף הנזק המדויק למבנה מעבר לדיווחים על הפגיעה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "fh_6461e1dd79672351",
       "url": "https://t.me/lelotsenzura/95284",
       "published_at": "2026-12-09T03:31:28+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_6461e1dd79672351",
       "url": "https://www.theguardian.com/world/2026/dec/09/houthi-strike-kingdom-tower-latest-attack-riyadh-saudi-arabia",
       "published_at": "2026-12-09T03:08:29+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_e40f39d081ce365b",
       "url": "https://www.al-monitor.com/originals/2026/12/houthis-hit-saudi-landmark-after-warning",
       "published_at": "2026-12-09T02:30:25+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_c13ca821ddacf307",
       "url": "https://www.sabanew.net/viewstory/157384",
       "published_at": "2026-12-09T02:00:28+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_4680732cf1c8a1bb",
       "url": "https://www.al-monitor.com/originals/2026/12/saudi-kingdom-tower-damaged-13-injured-latest-houthi-attack-riyadh-landmark",
       "published_at": "2026-12-09T00:46:27+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12090342-02",
     "title": "יירוט טילים בליסטיים וכטב\"מים לעבר סעודיה",
     "summary": "הקואליציה בהובלת סעודיה יירטה והשמידה טילים בליסטיים, טילי שיוט וכטב\"מים ששוגרו על ידי החות'ים לעבר ריאד ואזורים בדרום סעודיה.",
     "axis": "ציר תימן-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T21:17:16+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-08T21:17:16+00:00",
     "last_update_at": "2026-12-09T01:16:30+00:00",
     "what_is_not_verified": "המיקומים המדויקים של כל היירוטים בדרום המדינה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_b8294a97e228f8f4",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/9/blast-rocks-riyadh-as-saudi-arabia-intercepts-houthi-missiles?traffic_source=rss",
       "published_at": "2026-12-09T01:16:30+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_b8294a97e228f8f4",
       "url": "https://www.sabanew.net/viewstory/157383",
       "published_at": "2026-12-08T23:37:13+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_ee68e9a8a6ecb08e",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-say-another-two-houthi-drones-intercepted-and",
       "published_at": "2026-12-08T22:33:30+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_2986a1dd09fe5da6",
       "url": "https://www.sabanew.net/viewstory/157382",
       "published_at": "2026-12-08T21:44:23+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_050fda974423b6c5",
       "url": "https://www.sabanew.net/viewstory/157381",
       "published_at": "2026-12-08T21:38:30+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_27b663b5a3ea23a6",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-arabia-intercepts-and-destroys-two-houthi-drones-two-cruise",
       "published_at": "2026-12-08T21:17:16+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12090342-03",
     "title": "אזהרת פינוי שפרסמו החות'ים למגדל קינגדום בריאד",
     "summary": "החות'ים בתימן קראו לתושבים ולשוהים להתפנות ממגדל קינגדום בריאד והגדירו אותו כמטרה לגיטימית לפני ביצוע התקיפה.",
     "axis": "ציר תימן-סעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T18:05:29+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-08T18:05:29+00:00",
     "last_update_at": "2026-12-09T02:02:32+00:00",
     "what_is_not_verified": "האם כל השוהים הספיקו להתפנות בפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/9/houthi-strike-on-riyadhs-kingdom-tower-injures-13-damages-site?traffic_source=rss",
       "published_at": "2026-12-09T02:02:32+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50291",
       "published_at": "2026-12-08T22:59:49+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-issue-evacuation-warning-saudi-arabias-kingdom-tower",
       "published_at": "2026-12-08T19:17:43+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134992",
       "published_at": "2026-12-08T18:05:29+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12090342-04",
     "title": "תקיפות אוויריות של סעודיה בתימן",
     "summary": "מטוסי ערב הסעודית והקואליציה תקפו יעדים בתימן, לרבות השמדת פלטפורמת שיגור טילים בליסטיים בצנעא ובמחוזות נוספים.",
     "axis": "ציר תימן-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T02:59:17+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-08T02:59:17+00:00",
     "last_update_at": "2026-12-09T01:14:40+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק בכלל האזורים שהותקפו.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_1b515e09e483d1ec",
       "url": "https://t.me/alexmehacarmel/50292",
       "published_at": "2026-12-09T01:14:40+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_1b515e09e483d1ec",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-issue-evacuation-warning-saudi-arabias-kingdom-tower",
       "published_at": "2026-12-08T19:17:43+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_1b515e09e483d1ec",
       "url": "https://www.newarab.com/news/iran-calls-diplomacy-trump-says-no-deal-needed",
       "published_at": "2026-12-08T07:32:10+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_1b515e09e483d1ec",
       "url": "https://www.theguardian.com/world/2026/dec/07/houthis-drone-strike-al-faisaliah-tower-riyadh-farasan-island-power-plant-saudi-arabia",
       "published_at": "2026-12-08T02:59:17+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      },
      {
       "name": "סעדה, תימן",
       "lat": 16.9409,
       "lon": 43.763
      }
     ]
    }
   ],
   "not_verified": [
    "מספר הנפגעים והנזק המדויק בכל אתרי התשתית שהותקפו בדרום סעודיה.",
    "ההשפעה המלאה של התקיפות על שגרת החיים בריאד מעבר לדיווחים הראשוניים."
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
     "value": 3.2691,
     "unit": "ILS",
     "change_pct": -0.84,
     "source_id": "src_ecb",
     "as_of": "2026-12-08T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "פגיעה במטרות לגיטימיות ובסמלים בסעודיה"
     ],
     "inferred": [
      "יצירת אפקט תודעתי והרתעה באמצעות פגיעה במגדלים בבירת סעודיה עם עלות ביצוע נמוכה"
     ],
     "forecast": [
      "המשך שיגור טילים וכטב\"מים לעבר יעדים אסטרטגיים בסעודיה כל עוד נמשכת הלחימה"
     ]
    },
    {
     "actor": "סעודיה והקואליציה",
     "declared": [
      "הגנה על ריבונות המדינה וביטחון האזרחים והמתקנים הכלכליים"
     ],
     "inferred": [
      "ניסיון לבלום את האיומים האוויריים באמצעות יירוט והשמדת משגרים ותשתיות של החות'ים בתימן"
     ],
     "forecast": [
      "הגברת התקיפות האוויריות בתימן לסיכול יכולות השיגור של החות'ים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/9/houthi-strike-on-riyadhs-kingdom-tower-injures-13-damages-site?traffic_source=rss",
     "accessed_at": "2026-12-09T03:42:17+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/saudi-kingdom-tower-damaged-13-injured-latest-houthi-attack-riyadh-landmark",
     "accessed_at": "2026-12-09T03:42:17+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/07/houthis-drone-strike-al-faisaliah-tower-riyadh-farasan-island-power-plant-saudi-arabia",
     "accessed_at": "2026-12-09T03:42:17+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-issue-evacuation-warning-saudi-arabias-kingdom-tower",
     "accessed_at": "2026-12-09T03:42:17+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/iran-calls-diplomacy-trump-says-no-deal-needed",
     "accessed_at": "2026-12-09T03:42:17+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157381",
     "accessed_at": "2026-12-09T03:42:17+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134992",
     "accessed_at": "2026-12-09T03:42:17+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50292",
     "accessed_at": "2026-12-09T03:42:17+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95284",
     "accessed_at": "2026-12-09T03:42:17+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-08T13:54:48+00:00",
  "changes": {
   "YEMEN-12090342-01": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "ירוט טיל בליסטי לעבר ריאד",
    "score": 1.0
   },
   "YEMEN-12090342-02": {
    "kind": "new"
   },
   "YEMEN-12090342-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפת מגדל אל-פיציליה בריאד ותחנת כוח באי פראסאן",
    "score": 0.817
   },
   "YEMEN-12090342-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות אוויריות סעודיות בתימן והרוגים",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-09T0340__iran-202612090340.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-09T03:40:32+00:00",
   "window": {
    "from": "2026-12-08T03:40:32+00:00",
    "to": "2026-12-09T03:40:32+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "iran-202612090340"
   },
   "summary": "הזירה מתאפיינת בהמשך הלחץ הכלכלי והסנקציות שמפעילה ארצות הברית נגד איראן לצד עימותים אזוריים מתמשכים, הכוללים שיגורי טילים וכטב\"מים של החות'ים לעבר מתקנים בסעודיה. במקביל, ישראל שוקלת את צעדיה האסטרטגיים ומתמודדת עם דילמות פוליטיות ומודיעיניות בנוגע לאפשרות של תקיפה רחבה מול איראן.",
   "fronts": [
    {
     "name": "ארה\"ב ואיראן",
     "status": "עימות כלכלי, סנקציות מוגברות ופעילות צבאית עקיפה"
    },
    {
     "name": "ישראל ואיראן",
     "status": "דריכות מודיעינית, ויכוחים פוליטיים על תקיפה אפשרית ושמירה על כוננות"
    },
    {
     "name": "השלוחים (החות'ים) מול סעודיה",
     "status": "מתקפות טילים וכטב\"מים נגד תשתיות ומגדלים בריאד ובסעודיה"
    }
   ],
   "events": [
    {
     "id": "IRAN-12090340-01",
     "title": "פגיעת קליע במגדל ממלכתי בערים סעודיות",
     "summary": "החות'ים שיגרו קליע שפגע במגדל הממלכה בריאד וגרם לפציעת שלושה עשר בני אדם, לפי רשות ההגנה האזרחית של סעודיה.",
     "axis": "ציר איראן-שלוחים מול המפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T00:00:00+00:00",
     "last_update_at": "2026-12-09T03:08:29+00:00",
     "what_is_not_verified": "זהות המקור המדויקת של קהל היעד בתוך ריאד מלבד הודעת רשות ההגנה האזרחית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_6461e1dd79672351",
       "url": "https://www.theguardian.com/world/2026/dec/09/houthi-strike-kingdom-tower-latest-attack-riyadh-saudi-arabia",
       "published_at": "2026-12-09T03:08:29+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_4680732cf1c8a1bb",
       "url": "https://www.al-monitor.com/originals/2026/12/saudi-kingdom-tower-damaged-13-injured-latest-houthi-attack-riyadh-landmark",
       "published_at": "2026-12-09T00:46:27+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_6461e1dd79672351",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/9/iran-war-live-us-tightens-sanctions-houthi-missile-hits-tower-in-riyadh?traffic_source=rss",
       "published_at": "2026-12-09T00:00:00+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, ערב הסעודית",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "IRAN-12090340-02",
     "title": "הטלת סנקציות אמריקאיות על רשת הספנות של איראן",
     "summary": "משרד האוצר האמריקאי הטיל סנקציות במסגרת מבצע 'הקצאה כלכלית' על אנשי קשר וגופים הקשורים לרשת הובלת הנפט של משמרות המהפכה וכוח קודס.",
     "axis": "ציר ארה\"ב מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T01:54:20+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T01:54:20+00:00",
     "last_update_at": "2026-12-09T02:10:38+00:00",
     "what_is_not_verified": "היקף ההשפעה המדויק על כלל צינורות האספקה העולמיים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "fh_7c3342e6d8011fde",
       "url": "https://www.iranintl.com/en/202612091119",
       "published_at": "2026-12-09T02:10:38+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_12760725404e2abc",
       "url": "https://www.aljazeera.com/news/2026/12/9/an-economic-reckoning-us-treasurys-bessent-announces-new-iran-sanctions?traffic_source=rss",
       "published_at": "2026-12-09T02:02:52+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_935661b9e6e1214e",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/9/us-says-irans-economic-collapse-in-acceleration?traffic_source=rss",
       "published_at": "2026-12-09T01:54:20+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12090340-03",
     "title": "השבתת מערכות באיראן עקב מצוקת דלק",
     "summary": "איראן הכריזה על יום שבתון כלל-ארצי בנימוק של התפשטות שפעת וצורך בחיסכון בדלק על רקע לחץ ומצור אמריקאי.",
     "axis": "ציר ארה\"ב מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T15:14:29+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-08T15:14:29+00:00",
     "last_update_at": "2026-12-08T21:28:00+00:00",
     "what_is_not_verified": "המשקל המדויק של מחלת השפעת לעומת משבר הדלק בפועל בהחלטת הממשלה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_trump_administration_iran_declaration",
       "url": "https://www.iranintl.com/en/202612084679",
       "published_at": "2026-12-08T21:28:00+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_trump_administration_iran_declaration",
       "url": "https://t.me/abualiexpress/134991",
       "published_at": "2026-12-08T17:43:01+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_trump_administration_iran_declaration",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-orders-nationwide-closures-over-flu-spread-gas-shortage-what-know",
       "published_at": "2026-12-08T15:14:29+00:00"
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
    "טענת דובר משמרות המהפכה לפיה איראן הביסה את צבא ארה\"ב באופן מלא",
    "ההערכות בצה\"ל לגבי זהות מדויקת ושיוך ארגוני של החוליה בגבול סוריה",
    "היקף הנפגעים המלא בקרב כוחות הצי האמריקאי מעבר לנתונים שהועברו לגורמי הקונגרס"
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
     "value": 3.2691,
     "unit": "ILS",
     "change_pct": -0.84,
     "source_id": "src_ecb",
     "as_of": "2026-12-08T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "אי-כפיפות תוכנית הגרעין לשום משא ומתן",
      "תגובה אסימטרית ומחצת לכל מתקפה עתידית"
     ],
     "inferred": [
      "שמירת יכולות ההשפעה האזוריות באמצעות שלוחים",
      "התמודדות עם קריסה כלכלית פנימית בעקבות המצור"
     ],
     "forecast": [
      "המשך פעילות מצד שלוחים נגד מטרות במפרץ",
      "ניסיון לעקוף את הסנקציות הכלכליות והגבלת הייצוא"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "המשך קמפיין הלחץ הכלכלי ובידוד מוחלט של המשטר בטהרן",
      "תגובה קשה לכל פגיעה בכוחותיה או בבעלות בריתה באזור"
     ],
     "inferred": [
      "העדפת הפעלת לחץ כלכלי חסר פשרות על פני פתיחה במלחמה כוללת חדשה",
      "צמצום יכולת ייצוא הנפט האיראני לגjמרי"
     ],
     "forecast": [
      "הדוק נוסף של חגורת הסנקציות והגבלות הספנות",
      "שמירה על כוננות גבוהה בקרב הכוחות במפרץ"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "שמירת דריכות מודיעינית גבוהה לנוכח האיומים האיראניים",
      "בחינת אפשרויות תקיפה בשיתוף פעולה עם ארצות הברית"
     ],
     "inferred": [
      "חשש מהידרדרות אזורית פתאומית וממחסי מלאי מיירטים",
      "מחחלוקות פנימיות סביב עיתוי ותוקף פעולה צבאית נגד איראן"
     ],
     "forecast": [
      "המשך המעקב אחר ההתפתחויות במצרי הורמוז ובטהרן",
      "התאמת היערכות ביטחונית על רקע חילופי שלטון אפשריים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/9/us-says-irans-economic-collapse-in-acceleration?traffic_source=rss",
     "accessed_at": "2026-12-09T03:40:32+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/iran-orders-nationwide-closures-over-flu-spread-gas-shortage-what-know",
     "accessed_at": "2026-12-09T03:40:32+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/09/houthi-strike-kingdom-tower-latest-attack-riyadh-saudi-arabia",
     "accessed_at": "2026-12-09T03:40:32+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612084679",
     "accessed_at": "2026-12-09T03:40:32+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134991",
     "accessed_at": "2026-12-09T03:40:32+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-07T23:59:46+00:00",
  "changes": {
   "IRAN-12090340-01": {
    "kind": "possible",
    "prev": "פגיעת קליע בלתי מזוהה במכלית גז טבעי נוזלי ליד עומאן",
    "score": 0.467
   },
   "IRAN-12090340-02": {
    "kind": "possible",
    "prev": "הסרת שמונה מכליות נפט הקשורות לאיראן מרשימת הסנקציות האמריקאית",
    "score": 0.467
   },
   "IRAN-12090340-03": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-09T0341__ukraine-202612090341.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-09T03:41:40+00:00",
   "window": {
    "from": "2026-12-08T03:41:40+00:00",
    "to": "2026-12-09T03:41:40+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "ukraine-202612090341"
   },
   "summary": "הלחימה באוקראינה מתאפיינת בהסלמה של תקיפות אוויריות רוסיות המכוונות נגד תשתיות האנרגיה האזרחיות בחודשי החורף, לצד תגובות אוקראיניות הכוללות תקיפות נגד מתקני נפט בשטח רוסיה. במקביל, ארצות הברית ובנות בריתה באירופה דנות בסידורי ביטחון עתידיים, בעוד שקיים איום מצד ממשל ארה\"ב להפסקת הסיוע במקרה של השבתת ממשל פנימית.",
   "fronts": [
    {
     "name": "חזית המזרח",
     "status": "פעיל עם חילופי תקיפות"
    },
    {
     "name": "חזית האנרגיה והעורף",
     "status": "תקיפות מסיביות של רוסיה על תשתיות חשמל ותקיפות אוקראיניות על מתקני נפט ברוסיה"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12090341-01",
     "title": "איחוד האירופי מקצה תקציבים נוספים לאוקראינה",
     "summary": "האיחוד האירופי הקצה סכום נוסף של מיליוני אירו לתמיכה באוקראינה ובניית מחסות לחורף.",
     "axis": "סיוע",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T02:34:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T02:34:00+00:00",
     "last_update_at": "2026-12-09T02:34:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_6e2ab7f663003ff8",
       "url": "https://www.ukrinform.net/rubric-society/4193105-eu-to-allocate-additional-eur-37m-to-support-ukrainians-and-build-shelters.html",
       "published_at": "2026-12-09T02:34:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12090341-02",
     "title": "הרחבת גיוס צבאי זר על ידי רוסיה",
     "summary": "מוסקבה מרחיבה את גיוסם של אזרחים זרים כדי להימנע מגיוס חובה המוני.",
     "axis": "גיוס וכוח אדם",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T02:00:39+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T02:00:39+00:00",
     "last_update_at": "2026-12-09T02:00:39+00:00",
     "what_is_not_verified": "הטענות על היקף הניצול ושיטות הגיוס מבוססות על מודיעין אוקראיני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russia-expanding-foreign-military-recruitment-to-avoid-mass-mobilization-ukrainian-intelligence-says/",
       "published_at": "2026-12-09T02:00:39+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12090341-03",
     "title": "מתקפות אוויריות רוסיות על תשתיות אנרגיה באוקראינה",
     "summary": "מתקפות בלתי פוסקות של רוסיה על תשתיות אנרגיה גרמו להפסקות חשמל והותירו מאות אלפי אזרחים ללא חשמל וחימום.",
     "axis": "תקיפות אוויריות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T01:19:07+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T01:19:07+00:00",
     "last_update_at": "2026-12-09T01:19:07+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/09/ukraine-war-briefing-public-morale-russia-winter-strikes",
       "published_at": "2026-12-09T01:19:07+00:00"
      }
     ],
     "places": [
      {
       "name": "דניפרו, אוקראינה",
       "lat": 51.5567,
       "lon": 30.6122
      },
      {
       "name": "צ'רניהיב, אוקראינה",
       "lat": 51.4941,
       "lon": 31.2943
      }
     ]
    },
    {
     "id": "UKRAINE-12090341-04",
     "title": "יירוט ראשון של כטב\"ם רוסי באמצעות רחפן יירוט מבוסס בינה מלאכותית",
     "summary": "אוקראינה תיעדה לראשונה יירוט חזיתי מוצלח של כטב\"ם תקיפה רוסי מסוג גראן-5 באמצעות רחפן יירוט אוטונומי.",
     "axis": "טכנולוגיה צבאית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:40:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T00:40:00+00:00",
     "last_update_at": "2026-12-09T00:40:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_b5ffb950d2c67e79",
       "url": "https://www.ukrinform.net/rubric-ato/4192989-aipowered-interceptor-drone-downs-russian-geran5-for-first-time-in-headon-interception-in-ukraine.html",
       "published_at": "2026-12-09T00:40:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12090341-05",
     "title": "פגיעה במאגר נפט במחוז קרסנודאר ברוסיה",
     "summary": "כטב\"מים אוקראינים תקפו מתקן לאחסון נפט במחוז קרסנודאר, וגרמו לשריפה ולמספר פצועים.",
     "axis": "תקיפות באדמת רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T19:19:49+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-08T19:19:49+00:00",
     "last_update_at": "2026-12-08T20:44:52+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135003",
       "published_at": "2026-12-08T20:44:52+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/08/ukrainian-drones-hit-a-depot-belonging-to-state-oil-giant-rosneft-in-southern-russia-officials-reported-five-people-injured",
       "published_at": "2026-12-08T20:28:37+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50285",
       "published_at": "2026-12-08T19:19:49+00:00"
      }
     ],
     "places": [
      {
       "name": "דינסקאיה, רוסיה",
       "lat": 45.2217,
       "lon": 39.2277
      }
     ]
    },
    {
     "id": "UKRAINE-12090341-06",
     "title": "תקיפה אוקראינית בדונצק",
     "summary": "כוחות אוקראיניים ביצעו 11 תקיפות ברפובליקה העממית של דונצק, מה שהוביל לפציעת אזרחים.",
     "axis": "חזית המזרח",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T22:09:37+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-08T22:09:37+00:00",
     "last_update_at": "2026-12-08T22:09:37+00:00",
     "what_is_not_verified": "נתוני התקיפות והנפגעים דווחו על ידי צד רוסי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_tass",
       "url": "https://tass.com/defense/2231561",
       "published_at": "2026-12-08T22:09:37+00:00"
      }
     ],
     "places": [
      {
       "name": "דונצק, אוקראינה",
       "lat": 48.0159,
       "lon": 37.8013
      }
     ]
    },
    {
     "id": "UKRAINE-12090341-07",
     "title": "פריסת מערכת פטריוט שוודית בפולין",
     "summary": "שוודיה פריסה מערכת הגנה אווירית מסוג פטריוט בפולין להגנה על הלוגיסטיקה האוקראינית ומרחב נאט\"ו.",
     "axis": "הגנה אווירית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T22:16:40+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-08T22:16:40+00:00",
     "last_update_at": "2026-12-08T22:16:40+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_2b8e7c604f30dce4",
       "url": "https://kyivindependent.com/sweden-deploys-patriot-system-to-poland-to-protect-ukrainian-logistics-hub/",
       "published_at": "2026-12-08T22:16:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12090341-08",
     "title": "הכנות להחלפת שבויים גדולה",
     "summary": "שליחי ארצות הברית ניהלו מגעים עם רוסיה לתיאום עסקת חילופי שבויים נרחבת לפני חג המולד.",
     "axis": "משא ומתן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T17:48:31+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-08T17:48:31+00:00",
     "last_update_at": "2026-12-08T19:57:26+00:00",
     "what_is_not_verified": "מימוש העסקה בפועל טרם הושלם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/08/trump-envoy-jared-kushner-says-big-russia-ukraine-prisoner-swap-is-planned-before-christmas",
       "published_at": "2026-12-08T19:57:26+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/08/8066769/",
       "published_at": "2026-12-08T18:29:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50282",
       "published_at": "2026-12-08T17:48:31+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "זהות מדויקת של המתקן שעלה באש בדינסקאיה (לפי רשויות רוסיות מול ערוצי טלגרם)",
    "מועד מדויק לביצוע עסקת חילופי השבויים"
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
     "value": 1.0846,
     "unit": "USD",
     "change_pct": -0.17,
     "source_id": "src_ecb",
     "as_of": "2026-12-08T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "פגיעה בתשתיות קריטיות באוקראינה"
     ],
     "inferred": [
      "שחיקת המורעה הציבורית באוקראינה באמצעות מתקפות חורף",
      "הימנעות מגיוס חובה פנימי רחב באמצעות גיוס זרים"
     ],
     "forecast": [
      "המשך לחץ על מערכות החשמל והחימום באוקראינה"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "שמירה על אחדות לאומית והמשך קבלת סיוע מערבי"
     ],
     "inferred": [
      "פגיעה בכלכלת האנרגיה של רוסיה באמצעות תקיפות כטב\"מים ארוכי טווח",
      "פיתוח יכולות טכנולוגיות עצמאיות כמו יירוט מבוסס בינה מלאכותית"
     ],
     "forecast": [
      "המשך מאמצים לייצוב רשת החשמל והשגת ערבויות ביטחוניות לעתיד"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "התניית תקציבים ממשלתיים במדיניות פנים"
     ],
     "inferred": [
      "שימוש בסיוע לאוקראינה כמנוף לחץ פוליטי פנימי"
     ],
     "forecast": [
      "אפשרות לשינוי בהיקף המעורבות הצבאית בהתאם למשבר התקציבי"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/09/ukraine-war-briefing-public-morale-russia-winter-strikes",
     "accessed_at": "2026-12-09T03:41:40+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/sweden-deploys-patriot-system-to-poland-to-protect-ukrainian-logistics-hub/",
     "accessed_at": "2026-12-09T03:41:40+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/08/trump-envoy-jared-kushner-says-big-russia-ukraine-prisoner-swap-is-planned-before-christmas",
     "accessed_at": "2026-12-09T03:41:40+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/08/8066769/",
     "accessed_at": "2026-12-09T03:41:40+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/defense/2231561",
     "accessed_at": "2026-12-09T03:41:40+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135003",
     "accessed_at": "2026-12-09T03:41:40+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50282",
     "accessed_at": "2026-12-09T03:41:40+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4192989-aipowered-interceptor-drone-downs-russian-geran5-for-first-time-in-headon-interception-in-ukraine.html",
     "accessed_at": "2026-12-09T03:41:40+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-08T13:50:40+00:00",
  "changes": {
   "UKRAINE-12090341-01": {
    "kind": "new"
   },
   "UKRAINE-12090341-02": {
    "kind": "new"
   },
   "UKRAINE-12090341-03": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "התקפות אוויריות רוסיות על מחוז פולטבה וערים נוספות",
    "score": 0.65
   },
   "UKRAINE-12090341-04": {
    "kind": "new"
   },
   "UKRAINE-12090341-05": {
    "kind": "new"
   },
   "UKRAINE-12090341-06": {
    "kind": "new"
   },
   "UKRAINE-12090341-07": {
    "kind": "new"
   },
   "UKRAINE-12090341-08": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-09T0343__north-202612090343.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-09T03:43:40+00:00",
   "window": {
    "from": "2026-12-08T03:43:40+00:00",
    "to": "2026-12-09T03:43:40+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612090343"
   },
   "summary": "הזירה הצפונית מתאפיינת במתיחות פנימית עמוקה בלבנון סביב החלטות ממשלתיות נגד נשק חיזבאללה וחקירת חומרי נפץ, המובילות להפגנות, עימותים אלימים עם צבא לבנון, לצד עימותים צבאיים שוטפים בגבול ישראל-לבנון ובגבול סוריה.",
   "fronts": [
    {
     "name": "חזית לבנון פנים",
     "status": "סוחרת ואלימה, עימותים בין תומכי חיזבאללה לצבא ולשלטון"
    },
    {
     "name": "חזית ישראל-לבנון",
     "status": "פעילה, תקיפות ארטילריות וחילופי אש"
    },
    {
     "name": "חזית ישראל-סוריה",
     "status": "נפיצה, כוללת סיכולים וחציות גבול"
    }
   ],
   "events": [
    {
     "id": "NORTH-12090343-01",
     "title": "עימותים והפגנות בביירות סביב פרשת חומרי הנפץ",
     "summary": "תומכי חיזבאללה הפגינו, חסמו דרכים, השליכו חומרי בעירה ולייזרים, והתעמתו עם כוחות צבא ומשטרה בביירות על רקע חקירת משפטים בפרשת חומרי נפץ.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-08T15:30:00+00:00",
     "last_update_at": "2026-12-09T02:57:22+00:00",
     "what_is_not_verified": "הזהות המדויקת של כלל המתפרעים והאם חלקם זרים מעבר למה שדווח באופן חלקי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_anadolu_agency",
       "url": "https://www.aa.com.tr/en/middle-east/lebanese-parliament-speaker-warns-hezbollah-explosives-truck-case-could-threaten-civil-peace/4152570",
       "published_at": "2026-12-09T02:57:22+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_anadolu_agency",
       "url": "https://www.france24.com/en/middle-east/20261208-live-hezbollah-supporters-clash-with-police-in-beirut-over-explosives-case",
       "published_at": "2026-12-08T23:41:50+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_anadolu_agency",
       "url": "https://t.me/alexmehacarmel/50289",
       "published_at": "2026-12-08T21:55:05+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_anadolu_agency",
       "url": "https://www.newarab.com/news/no-going-back-hezbollah-weapons-case-lebanons-aoun-says",
       "published_at": "2026-12-08T20:58:27+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_anadolu_agency",
       "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-supporters-protest-after-lebanon-president-vows-press-explosives-case",
       "published_at": "2026-12-08T20:30:27+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_anadolu_agency",
       "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/971613/from-blocked-roads-to-gunfire-inside-the-armys-three-level-plan-to-con/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971613",
       "published_at": "2026-12-08T15:30:00+00:00"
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
     "id": "NORTH-12090343-02",
     "title": "תקיפות והפגזות ישראליות בדרום לבנון",
     "summary": "כוחות צבא ישראל ביצעו הפגזות ארטילריה, פיצוצים וירי מקלעים במספר מוקדים בדרום לבנון.",
     "axis": "הגזרה הצפונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-08T18:24:25+00:00",
     "last_update_at": "2026-12-08T18:24:25+00:00",
     "what_is_not_verified": "היקף הנזק המלא והנפגעים בצד הלבנוני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/160627/",
       "published_at": "2026-12-08T18:24:25+00:00"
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
     "id": "NORTH-12090343-03",
     "title": "אזרחים ישראלים חצו את הגבול לסוריה והוחזרו",
     "summary": "מספר אזרחים ישראלים הגיעו למזרח רמת הגולן וחצו את הגבול לשטח סוריה, עד שכוח צה״ל איתר והחזיר אותם לישראל.",
     "axis": "סוריה-ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-08T15:11:38+00:00",
     "last_update_at": "2026-12-08T15:11:38+00:00",
     "what_is_not_verified": "פרטים מלאים על ההליך הפלילי שיינקט נגדם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25795",
       "published_at": "2026-12-08T15:11:38+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "זהותם המדויקת ושיוכם הארגוני של החוליות שחוסלו בגבול סוריה",
    "ההערכות המודיעיניות על מימון איראני או זיקה לדאעש בתקריות בגבול סוריה"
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
     "value": 3.2691,
     "unit": "ILS",
     "change_pct": -0.84,
     "source_id": "src_ecb",
     "as_of": "2026-12-08T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ממשלת לבנון ונשיא לבנון ג'וזף עאון",
     "declared": [
      "הכפפת כלל הנשק לשליטת המדינה",
      "אי-סובלנות כלפי הברחות חומרי נפץ והבאתם למערכת המשפט"
     ],
     "inferred": [
      "שאיפה לפרק או לצמצם את עצמאותו הצבאית של חיזבאללה",
      "שמירה על סמכות המדינה הריבונית"
     ],
     "forecast": [
      "המשך עימות מול לחצי חיזבאללה ברחוב",
      "הידוק שיתופי פעולה הביטחוניים והבינלאומיים"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "הגנה על הקיום של הארגון ועל נשקו",
      "דחיית ההחלטות הממשלתיות נגדו"
     ],
     "inferred": [
      "הפעלת לחץ ציבורי ואלים כדי לבלום את צעדי השלטון המרכזי"
     ],
     "forecast": [
      "החרפת המחאות והעימותים הפנימיים בלבנון"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "מניעת פעילות טרור וסיכול חוליות בגבול סוריה ובגבול לבנון"
     ],
     "inferred": [
      "שמירה על מרחבי אבטחה קפדניים בגבולות הצפון"
     ],
     "forecast": [
      "המשך פעילות מבצעית התקפית והגנתית בגבולות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/160627/",
     "accessed_at": "2026-12-09T03:43:40+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-supporters-protest-after-lebanon-president-vows-press-explosives-case",
     "accessed_at": "2026-12-09T03:43:40+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/lebanese-parliament-speaker-warns-hezbollah-explosives-truck-case-could-threaten-civil-peace/4152570",
     "accessed_at": "2026-12-09T03:43:40+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261208-live-hezbollah-supporters-clash-with-police-in-beirut-over-explosives-case",
     "accessed_at": "2026-12-09T03:43:40+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/971613/from-blocked-roads-to-gunfire-inside-the-armys-three-level-plan-to-con/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971613",
     "accessed_at": "2026-12-09T03:43:40+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/no-going-back-hezbollah-weapons-case-lebanons-aoun-says",
     "accessed_at": "2026-12-09T03:43:40+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50289",
     "accessed_at": "2026-12-09T03:43:40+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25795",
     "accessed_at": "2026-12-09T03:43:40+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-08T14:00:42+00:00",
  "changes": {
   "NORTH-12090343-01": {
    "kind": "possible",
    "prev": "חתימה על צו והעברת תיק חומרי הנפץ למועצת השיפוט בלבנון",
    "score": 0.467
   },
   "NORTH-12090343-02": {
    "kind": "new"
   },
   "NORTH-12090343-03": {
    "kind": "possible",
    "prev": "סיכול חוליית מחבלים בדרום רמת הגולן בגבול סוריה",
    "score": 0.467
   }
  }
 }
};
