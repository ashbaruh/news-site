/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-04T0125__yemen-202612040125.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-04T01:25:06+00:00",
   "window": {
    "from": "2026-12-03T01:25:06+00:00",
    "to": "2026-12-04T01:25:06+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612040125"
   },
   "summary": "העימות בין תנועת אנצאר אללה לבין הקואליציה בהובלת ערב הסעודית והממשלה התימנית מסלים באופן חד, תוך הרחבת טווח הפגיעה של הארגון למרכז הבירה ריאד ולמחנות צבאיים בדרום סעודיה שבהם נהרגו קצינים זרים. במקביל, הלחימה הקרקעית בתוך תימן מתעצמת סביב מחוז תעיז ומחריפה את גלי העקירה והמשבר ההומניטרי. בתגובה להסלמה, סעודיה מקדמת שיתופי פעולה צבאיים חיצוניים וקולטת תגבורות ממדינות שותפות להגנת גבולותיה.",
   "fronts": [
    {
     "name": "חזית תימן - עומק סעודיה",
     "status": "הסלמה משמעותית עם שיגורי טילים לעבר מרכז ריאד ותקיפת בסיסים ואתרים בדרום הממלכה."
    },
    {
     "name": "חזית פנים תימן (תעיז ולאחג')",
     "status": "קרבות עזים, הידוק המצור על תעיז ועקירה המונית של מאות אלפי אזרחים."
    },
    {
     "name": "הזירה הימית בים האדום",
     "status": "שיבושים מתמשכים בנתיבי השיט הגורמים להסטת מטענים ודיונים בין-לאומיים על הגנת ימאים."
    }
   ],
   "events": [
    {
     "id": "YEMEN-12040125-01",
     "title": "פגיעת שברי טיל במגדל משרדים בריאד",
     "summary": "רסיסים של טיל ששוגר על ידי תנועת אנצאר אללה ויורט גרמו לפגיעה במגדל משרדים בשכונת אל-עולייא במרכז ריאד ולפציעת ארבעה בני אדם.",
     "axis": "תימן - ערב הסעודית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T01:59:00+03:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T01:03:33+00:00",
     "last_update_at": "2026-12-04T01:02:01+00:00",
     "what_is_not_verified": "בדיווח ראשוני נטען כי מגדל הממלכה נפגע, בעוד דיווחים אחרים ציינו את מגדל א-תעאווניה; כמו כן לא אומת סוג הטיל המדויק.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157085",
       "published_at": "2026-12-04T01:02:01+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261203-houthi-rebels-strike-central-riyadh-for-first-time-in-years-long-war",
       "published_at": "2026-12-03T22:39:23+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-they-were-behind-syrian-troop-deaths-saudi-arabia",
       "published_at": "2026-12-03T19:44:32+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthi-attack-hits-downtown-riyadh-first-time-yemen-war",
       "published_at": "2026-12-03T17:36:14+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/attack-hits-centre-saudi-capital-first-time-houthi-war",
       "published_at": "2026-12-03T14:30:46+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/03/four-injured-shrapnel-riyadh-office-tower-saudi-houthi-missile",
       "published_at": "2026-12-03T04:22:31+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50110",
       "published_at": "2026-12-03T01:03:33+00:00"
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
     "id": "YEMEN-12040125-02",
     "title": "מותם של קצינים בכירים מסוריה בבסיס בסעודיה",
     "summary": "מפקד כוחות הצי של סוריה וקצינים נוספים נהרגו בתקרית בבסיס צבאי בסעודיה, על רקע נוכחות משלחת צבאית סורית במדינה.",
     "axis": "תימן - ערב הסעודית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T11:10:47+00:00",
     "last_update_at": "2026-12-03T21:07:23+00:00",
     "what_is_not_verified": "סיבת המוות שנויה במחלוקת: משרדי ההגנה של סוריה וסעודיה טוענים שמדובר בתאונת אימונים, בעוד תנועת אנצאר אללה וגורמי מודיעין מערביים טוענים לפגיעת טיל או תקיפה אווירית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/why-was-syrias-navy-chief-saudi-arabia-and-what-does-death-mean-yemen-war",
       "published_at": "2026-12-03T21:07:23+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-they-were-behind-syrian-troop-deaths-saudi-arabia",
       "published_at": "2026-12-03T19:44:32+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cmwy8161dg59o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-03T19:10:57+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/evening-update-35",
       "published_at": "2026-12-03T17:08:44+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-say-saudi-syrian-officers-killed-new-wave-attacks",
       "published_at": "2026-12-03T16:56:19+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/ryhr7f1lqe",
       "published_at": "2026-12-03T16:36:04+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50123",
       "published_at": "2026-12-03T14:46:01+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/four-syrian-military-personnel-killed-houthi-attack-saudi",
       "published_at": "2026-12-03T11:10:47+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'אזאן, ערב הסעודית",
       "lat": 16.8947,
       "lon": 42.558
      }
     ]
    },
    {
     "id": "YEMEN-12040125-03",
     "title": "יירוט כלי טיס בלתי מאויש בדרום סעודיה",
     "summary": "הקואליציה הפועלת בתימן דיווחה על יירוט והשמדה של כטב\"ם ששוגר על ידי תנועת אנצאר אללה לעבר האזור הדרומי בממלכה.",
     "axis": "תימן - ערב הסעודית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T17:20:00+00:00",
     "last_update_at": "2026-12-03T18:13:50+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-downed-houthi-drone-targeting-saudi-arabia",
       "published_at": "2026-12-03T18:13:50+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157069",
       "published_at": "2026-12-03T17:20:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12040125-04",
     "title": "הסלמת הלחימה והעקירה במחוזות תעיז ולאחג'",
     "summary": "החרפת העימותים והמצור סביב תעיז הובילו לעקירתם של למעלה מ-429 אלף תושבים בארבעה חודשים ולהשבתת עשרות בתי חולים במחוז.",
     "axis": "פנים תימן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T17:08:44+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T17:08:44+00:00",
     "last_update_at": "2026-12-03T18:06:28+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemen-renewed-fighting-displaces-429000-people-four-months",
       "published_at": "2026-12-03T18:06:28+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/evening-update-35",
       "published_at": "2026-12-03T17:08:44+00:00"
      }
     ],
     "places": [
      {
       "name": "תעיז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      },
      {
       "name": "לאחג', תימן",
       "lat": 13.0578,
       "lon": 44.8836
      }
     ]
    },
    {
     "id": "YEMEN-12040125-05",
     "title": "הפגזת שכונת מגורים במערב תעיז",
     "summary": "אישה קשישה נהרגה כתוצאה מהפגזה המיוחסת לאנצאר אללה על אזור מגורים במערב העיר תעיז.",
     "axis": "פנים תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T17:19:45+00:00",
     "last_update_at": "2026-12-03T17:19:45+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157068",
       "published_at": "2026-12-03T17:19:45+00:00"
      }
     ],
     "places": [
      {
       "name": "תעיז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    },
    {
     "id": "YEMEN-12040125-06",
     "title": "הגעת כוחות צבא מפקיסטן לסעודיה והצהרת גיבוי",
     "summary": "שר ההגנה של פקיסטן הצהיר על מחויבות להגנת סעודיה מפני תקיפות אנצאר אללה בעקבות פריסת יחידות צבא פקיסטניות בשטח הממלכה.",
     "axis": "תימן - ערב הסעודית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T11:33:14+00:00",
     "last_update_at": "2026-12-03T11:33:14+00:00",
     "what_is_not_verified": "היקף הכוחות, תפקידם המבצעי המדויק והשאלה האם ישתתפו בפעילות קרבית ישירה נותרו לא מוגדרים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/pakistan-hints-imminent-military-action-against-houthis",
       "published_at": "2026-12-03T11:33:14+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "נסיבות מותם המדויקות של מפקד הצי הסורי וקציניו בסעודיה (תאונת אימונים לפי דמשק וריאד לעומת תקיפת טילים חות'ית לפי צנעא וגורמים מערביים)",
    "מספר הנפגעים וההרוגים הסורים המדויק בתקרית בבסיס הצבאי",
    "זהות המגדל הספציפי שנפגע בריאד (הדיווח הראשוני על מגדל הממלכה לעומת מגדל א-תעאווניה)",
    "מידת המעורבות הקרבית הישירה של יחידות צבא פקיסטן שנפרסו בסעודיה"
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
     "value": 3.2668,
     "unit": "ILS",
     "change_pct": 0.07,
     "source_id": "src_ecb",
     "as_of": "2026-12-03T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אנצאר אללה (החות'ים)",
     "declared": [
      "תקיפה ביד ברזל של כל כוח צבאי זר המשתתף בפעולות לצד סעודיה",
      "המשך פגיעה במטרות צבאיות, שדות תעופה ואתרי אנרגיה בעומק שטח סעודיה"
     ],
     "inferred": [
      "הרתעת מדינות נוספות מהצטרפות לקואליציה הצבאית של ריאד",
      "הפעלת לחץ כלכלי ופסיכולוגי על סעודיה באמצעות פגיעה בעיר הבירה"
     ],
     "forecast": [
      "המשך ניסיונות תקיפה ארוכי טווח באמצעות טילים וכטב\"מים נגד תשתיות ומטרות איכות בסעודיה",
      "החרפת הלחץ הצבאי על מובלעות הממשלה התימנית במחוז תעיז"
     ]
    },
    {
     "actor": "ערב הסעודית והקואליציה",
     "declared": [
      "יירוט וסיכול איומי טילים וכטב\"מים להגנה על ריבונות הממלכה וביטחונה",
      "הקמת ועדת חקירה משותפת עם סוריה לבחינת נסיבות מות הקצינים"
     ],
     "inferred": [
      "בניית קואליציה צבאית רחבה יותר בסיוע בעלות ברית כמו פקיסטן וסוריה לחלוקת נטל ההגנה",
      "מזעור פגיעה תדמיתית במעמדה כמרכז עסקים ותיירות בטוח"
     ],
     "forecast": [
      "הגברת הפעילות של מערכי ההגנה האווירית והרחבת פריסת כוחות זרים בשטח הממלכה",
      "המשך גיחות אוויריות ותקיפות תגמול נגד ריכוזי כוחות חות'יים בתימן"
     ]
    },
    {
     "actor": "ממשלת תימן",
     "declared": [
      "הסרת המצור של אנצאר אללה מעל העיר תעיז ופתיחת מסדרונות הומניטריים",
      "השבת סמכויות המדינה והגברת המודעות הבין-לאומית לסכנת הארגון"
     ],
     "inferred": [
      "השגת סיוע תקציבי וצבאי חיצוני על רקע המשבר ההומניטרי והקריסה הכלכלית"
     ],
     "forecast": [
      "המשך התכתשויות וקרבות מקומיים לבלימת התקדמות החות'ים בחזיתות תעיז ולאחג'"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/attack-hits-centre-saudi-capital-first-time-houthi-war",
     "accessed_at": "2026-12-04T01:25:06+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cmwy8161dg59o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-04T01:25:06+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261203-houthi-rebels-strike-central-riyadh-for-first-time-in-years-long-war",
     "accessed_at": "2026-12-04T01:25:06+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/03/four-injured-shrapnel-riyadh-office-tower-saudi-houthi-missile",
     "accessed_at": "2026-12-04T01:25:06+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/evening-update-35",
     "accessed_at": "2026-12-04T01:25:06+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/pakistan-hints-imminent-military-action-against-houthis",
     "accessed_at": "2026-12-04T01:25:06+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157068",
     "accessed_at": "2026-12-04T01:25:06+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50123",
     "accessed_at": "2026-12-04T01:25:06+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/ryhr7f1lqe",
     "accessed_at": "2026-12-04T01:25:06+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-03T12:08:25+00:00",
  "changes": {
   "YEMEN-12040125-01": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "נפילת שברי טיל שיוט חות'י בריאד",
    "score": 1.0
   },
   "YEMEN-12040125-02": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "תאונת אימונים בבסיס ימי בסעודיה בה נהרגו קצינים סורים",
    "score": 0.65
   },
   "YEMEN-12040125-03": {
    "kind": "new"
   },
   "YEMEN-12040125-04": {
    "kind": "new"
   },
   "YEMEN-12040125-05": {
    "kind": "new"
   },
   "YEMEN-12040125-06": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-04T0040__iran-202612040040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-04T00:40:47+00:00",
   "window": {
    "from": "2026-12-03T00:40:47+00:00",
    "to": "2026-12-04T00:40:47+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "iran-202612040040"
   },
   "summary": "העימות בזירה מתנהל במתכונת של לחץ כלכלי ומצור ימי מצד ארה\"ב וישראל נגד איראן, לצד פעילות צבאית של שלוחיות כמו החות'ים נהדפת לעבר סעודיה ונתיבי השיט. איראן מתמודדת עם קריסה כלכלית, בעוד שותפותיה האזוריות והבינלאומיות מדווחות על פגיעה נרחבת בתעבורה הימית ועל שינויים במערכי הביטחון שלה.",
   "fronts": [
    {
     "name": "המפרץ ומרחב ימי (הורמוז והים האדום)",
     "status": "פעיל ומוסדר תחת מצור ימי ותקיפות מטענים"
    },
    {
     "name": "החזית מול סעודיה והחות'ים",
     "status": "הסלמה בתקיפות טילים וכטב\"מים לעבר שטחי סעודיה"
    },
    {
     "name": "החזית הכלכלית-פנימית באיראן",
     "status": "לחץ כבד, קריסת מטבע ושביתות נהגים"
    }
   ],
   "events": [
    {
     "id": "IRAN-12040040-01",
     "title": "פיצוץ מיכלית נפט במצר הורמוז",
     "summary": "משמרות המהפכה של איראן דיווחו שמיכלית נפט נפגעה ממוש ימי במצר הורמוז ועלתה באש במהלך יציאה חשאיות.",
     "axis": "איראן מול המערב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T10:02:30+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T10:02:30+00:00",
     "last_update_at": "2026-12-04T00:00:00+00:00",
     "what_is_not_verified": "נסיבות פגיעת המיכלית והאחריות המלאה אינן מאומתות מלבד הודעת משמרות המהפכה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_8f706ddbf434891d",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/4/iran-war-live-tehran-claims-more-tankers-hitting-sea-mines-in-hormuz?traffic_source=rss",
       "published_at": "2026-12-04T00:00:00+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_9531b7600a5a0af0",
       "url": "https://en.irna.ir/news/86339537/IRGC-Navy-Tanker-suffers-explosion-after-hitting-sea-mine-in",
       "published_at": "2026-12-03T10:02:30+00:00"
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
     "id": "IRAN-12040040-02",
     "title": "פגיעת טיל וחלקיו בריאד",
     "summary": "טיל ששוגר על ידי החות'ים מתימן יורט ושאריות ממנו פגעו במגדל משרדים במרכז ריאד וגרמו לפצועים.",
     "axis": "תימן-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T04:22:31+00:00",
     "last_update_at": "2026-12-03T22:39:23+00:00",
     "what_is_not_verified": "היקף הנזק המלא והאחריות לכלל התקיפות בסעודיה אינם מאומתים באופן עצמאי לחלוטין.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261203-houthi-rebels-strike-central-riyadh-for-first-time-in-years-long-war",
       "published_at": "2026-12-03T22:39:23+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/why-was-syrias-navy-chief-saudi-arabia-and-what-does-death-mean-yemen-war",
       "published_at": "2026-12-03T21:07:23+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/evening-update-35",
       "published_at": "2026-12-03T17:08:44+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/03/four-injured-shrapnel-riyadh-office-tower-saudi-houthi-missile",
       "published_at": "2026-12-03T04:22:31+00:00"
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
     "id": "IRAN-12040040-03",
     "title": "מפקד חיל הים הסורי נהרג בסעודיה",
     "summary": "מפקד חיל הים של סוריה וקצינים נוספים נהרגו באירוע בסעודיה, כאשר סוריה וסעודיה הגדירו זאת כתאונת אימונים והחות'ים טענו לאחריות לתקיפה.",
     "axis": "תימן-סעודיה-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T21:07:23+00:00",
     "last_update_at": "2026-12-03T21:07:23+00:00",
     "what_is_not_verified": "האם מדובר בתאונת אימונים או בפגיעת טיל חות'ית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/why-was-syrias-navy-chief-saudi-arabia-and-what-does-death-mean-yemen-war",
       "published_at": "2026-12-03T21:07:23+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'זאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      }
     ]
    },
    {
     "id": "IRAN-12040040-04",
     "title": "עצירת והפניית ספינות מסחר על ידי ארה\"ב במסגרת המצור",
     "summary": "פיקוד המרכז של ארה\"ב דיווח כי כוחותיו הסבו והפנייו 163 כלי שיט מסחריים במסגרת אכיפת המצור הימי על איראן.",
     "axis": "איראן מול ארה\"ב",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T19:08:35+00:00",
     "last_update_at": "2026-12-03T19:08:35+00:00",
     "what_is_not_verified": "נתוני ההשפעה המדויקים על הכלכלות האזוריות מעבר לדיווח האמריקאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_dfc949fd3fcc5455",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/centcom-says-163-vessels-redirected-under-iran-blockade",
       "published_at": "2026-12-03T19:08:35+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12040040-05",
     "title": "השבתת נמלים ומצוקה כלכלית באיראן עקב לחץ חיצוני",
     "summary": "נתונים ודיווחים רשמיים מצביעים על צניחה חדה בייצוא הנפט, קריסת המטבע המקומי ושיבושים חמורים בסחר הימי באיראן כתוצאה מפעולות המצור.",
     "axis": "איראן מול ארה\"ב",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T17:13:56+00:00",
     "last_update_at": "2026-12-03T19:18:43+00:00",
     "what_is_not_verified": "הנתונים המדויקים על היקפי הפגיעה בכלל המגזרים אינם ניתנים לאימות עצמאי מלא.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134703",
       "published_at": "2026-12-03T19:18:43+00:00"
      },
      {
       "source_id": "src_fdd",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.fdd.org/analysis/policy-briefs/irans-economic-rot-runs-deeper-than-the-rials-collapse/",
       "published_at": "2026-12-03T17:13:56+00:00"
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
    "{'string': 'טענות עיתון הניו יורק טיימס על השמדת סוללת פטריוט בבחריין ואובדן כטב\"מים אמריקאיים המוכחשים על ידי הפנטגון.'}",
    "{'string': \"האם מותו של מפקד חיל הים הסורי בסעודיה נגרם מתאונת אימונים או מתקיפה חות'ית.\"}"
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
     "value": 3.2668,
     "unit": "ILS",
     "change_pct": 0.07,
     "source_id": "src_ecb",
     "as_of": "2026-12-03T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "שמירה על בטחון מצר הורמוז ושבירת המצור",
      "חיזוק האחדות האסלאמית ושת\"פ אזורי"
     ],
     "inferred": [
      "המשך הפעלת שלוחות אזוריות כדי לאתגר את בנות הברית של ארה\"ב",
      "הסתרת פגיעות פנימיות והתמודדות עם קריסת הכלכלה והמטבע"
     ],
     "forecast": [
      "הגברת פעילות חשאיות ומוקשים ימיים במפרץ",
      "ניסיון לעקוף את הסנקציות באמצעות קשרים עם מדינות נוספות"
     ]
    },
    {
     "actor": "ארה\"ב",
     "declared": [
      "אכיפת מצור ימי הדוק למניעת סחר איראני",
      "בידוד כלכלי של משטר איראן"
     ],
     "inferred": [
      "יצירת לחץ פנימי באיראן שיוביל לקריסת המשטר או לשינוי התנהגותו ללא פתיחה במלחמה כוללת מיידית",
      "הגנה על נתיבי השיט המסחריים במזרח התיכון"
     ],
     "forecast": [
      "המשך מבצעי אכיפה ימית ולחץ פיננסי",
      "התמודדות עם לחצים פוליטיים פנימיים בקונגרס להפסקת חלק מהפעולות ההתקפיות"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "שמירה על מוכנות צבאית בזירות השונות ובניית מסדרונות סחר חלופיים עוקפי הורמוז"
     ],
     "inferred": [
      "היערכות להתרחבות האיומים מצד שלוחיות איראן והחזיתות השונות",
      "מעקב אחר התבססות גורמים בסוריה ובלבנון"
     ],
     "forecast": [
      "המשך תרגילים צבאיים רחבי היקף בשיתוף כוחות בינלאומיים",
      "קידום נתיבי סחר יבשתיים וימיים חלופיים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/4/iran-war-live-tehran-claims-more-tankers-hitting-sea-mines-in-hormuz?traffic_source=rss",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    },
    {
     "source_id": "src_fdd",
     "url": "https://www.fdd.org/analysis/policy-briefs/irans-economic-rot-runs-deeper-than-the-rials-collapse/",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261203-houthi-rebels-strike-central-riyadh-for-first-time-in-years-long-war",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/03/four-injured-shrapnel-riyadh-office-tower-saudi-houthi-missile",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86339537/IRGC-Navy-Tanker-suffers-explosion-after-hitting-sea-mine-in",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/centcom-says-163-vessels-redirected-under-iran-blockade",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134703",
     "accessed_at": "2026-12-04T00:40:47+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-02T21:58:28+00:00",
  "changes": {
   "IRAN-12040040-01": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "פגיעה במכליות נפט ממוקשים ימיים במצר הורמוז",
    "score": 1.0
   },
   "IRAN-12040040-02": {
    "kind": "new"
   },
   "IRAN-12040040-03": {
    "kind": "new"
   },
   "IRAN-12040040-04": {
    "kind": "new"
   },
   "IRAN-12040040-05": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-04T0043__ukraine-202612040043.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-04T00:43:14+00:00",
   "window": {
    "from": "2026-12-03T00:43:14+00:00",
    "to": "2026-12-04T00:43:14+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "ukraine-202612040043"
   },
   "summary": "הלחימה באוקראינה מתאפיינת בגל מתמשך של תקיפות אוויריות נרחבות וקטלניות מצד רוסיה על תשתיות ומטרות בקייב ובמחוזות נוספים, לצד חילופי האשמה ודיונים דיפלומטיים אינטנסיביים בין המעצמות בנוגע לסיכויי השלום ואספקת אמצעי לחימה. במקביל, נמשכים המאמצים לאספקת ציוד צבאי מתקדם לאוקראינה ולחיזוק שיתופי הפעולה הביטחוניים מול בעלות בריתה המערביות.",
   "fronts": [
    {
     "name": "חזית המרכז והצפון",
     "status": "פעילה מאוד, כולל תקיפות אוויריות רציפות על קייב והסביבה"
    },
    {
     "name": "חזית המזרח",
     "status": "פעילה, כולל הפגזות באזור דונצק"
    },
    {
     "name": "חזית הדרום",
     "status": "פעילה, כולל עימותים במחוזות חרסון וזפוריז'יה"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12040043-01",
     "title": "השבת ילדים ומתבגרים לשטח השליטה האוקראיני",
     "summary": "הובאו שנים עשר ילדים ומתבגרים מהשטחים שנמצאים תחת כיסוי זמני דרך מעבר גבול.",
     "axis": "הומניטרי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T23:40:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T23:40:00+00:00",
     "last_update_at": "2026-12-03T23:40:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_b1d7939f96cf7cb2",
       "url": "https://www.ukrinform.net/rubric-society/4191263-another-12-children-returned-from-temporarily-occupied-territories.html",
       "published_at": "2026-12-03T23:40:00+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז וולין, אוקראינה",
       "lat": 50.3553,
       "lon": 30.5187
      }
     ]
    },
    {
     "id": "UKRAINE-12040043-02",
     "title": "איומי הקרמלין בנוגע לפעולות סימטריות נגד פולין",
     "summary": "דובר הקרמלין הגיב על הצעות מצד פולין ליירט טילים רוסיים.",
     "axis": "דיפלומטי-אסטרטגי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T23:39:09+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T23:39:09+00:00",
     "last_update_at": "2026-12-03T23:39:09+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_1a3c736d54b796ba",
       "url": "https://kyivindependent.com/kremlin-threatens-symmetrical-actions-if-poland-shoots-down-russian-missiles-over-ukraine/",
       "published_at": "2026-12-03T23:39:09+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-03",
     "title": "הפגזות בדונצק",
     "summary": "כוחות קייב הפגיזו את דונצק עשרות פעמים בימים האחרונים וגרמו לנזק.",
     "axis": "חזית המזרח",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T22:40:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T22:40:00+00:00",
     "last_update_at": "2026-12-03T22:40:00+00:00",
     "what_is_not_verified": "הטענות על היקף הנזק והפגיעות אינן מאומתות ממקור בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_7c20c89750a849c6",
       "url": "https://tass.com/politics/2229325",
       "published_at": "2026-12-03T22:40:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-04",
     "title": "מתקפות אוויריות נרחבות על קייב",
     "summary": "כוחות רוסיים תקפו את קייב במשך ימים רצופים, וגרמו לנפגעים ולנזק למרכז קניות, מבנים ומוסדות תרבות ודיפלומטיה.",
     "axis": "חזית הצפון-מרכז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T15:55:37+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T15:55:37+00:00",
     "last_update_at": "2026-12-03T22:21:29+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק והיקף הנזק המלא אינם מאומתים באופן עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_2b8567460544a613",
       "url": "https://www.bbc.co.uk/news/articles/ck879rx3ywxxo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-03T22:21:29+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_3119474dc948056b",
       "url": "https://meduza.io/en/feature/2026/12/04/russia-strikes-kyiv-in-daylight-for-a-third-straight-day-hitting-a-mall-the-national-opera-a-library-and-the-german-embassy",
       "published_at": "2026-12-03T22:07:59+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_33e7d5837dd30483",
       "url": "https://www.theguardian.com/world/2026/dec/03/russia-strikes-shopping-centre-attacks-kyiv-ukraine",
       "published_at": "2026-12-03T19:15:52+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_321a41bdaff5f5cc",
       "url": "https://www.theguardian.com/world/video/2026/dec/03/cctv-shows-the-moment-russia-strikes-shopping-centre-in-ukraine-video",
       "published_at": "2026-12-03T15:55:37+00:00"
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
     "id": "UKRAINE-12040043-05",
     "title": "גרמניה מתחייבת להאיץ אספקת טילי הגנה",
     "summary": "שר ההגנה הגרמני הודיע על הגברת תמיכה ואספקה מהירה של טילי הגנה אווירית.",
     "axis": "סיוע צבאי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T21:43:13+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T21:43:13+00:00",
     "last_update_at": "2026-12-03T22:19:18+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_8d54c9f0ff5d85bf",
       "url": "https://kyivindependent.com/germany-to-expedite-missile-deliveries-to-ukraine-after-russian-drones-damage-embassy/",
       "published_at": "2026-12-03T22:19:18+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "fh_2b33a3f411db8491",
       "url": "https://tass.com/world/2229317",
       "published_at": "2026-12-03T21:43:13+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-06",
     "title": "הדיפת מתקפת כטב\"מים בחרסון",
     "summary": "כוחות רוסיים הדפו מתקפת כטב\"מים גדולה במחוז חרסון, שהובילה לשיבושים באספקת החשמל.",
     "axis": "חזית הדרום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T22:08:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T22:08:00+00:00",
     "last_update_at": "2026-12-03T22:08:00+00:00",
     "what_is_not_verified": "היקף המתקפה המדויק מדווח על ידי הרשויות הרוסיות ואינו מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_4f5efa6955a793b2",
       "url": "https://tass.com/politics/2229321",
       "published_at": "2026-12-03T22:08:00+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז חרסון, אוקראינה",
       "lat": 46.6375,
       "lon": 32.6144
      }
     ]
    },
    {
     "id": "UKRAINE-12040043-07",
     "title": "דיונים בדרג גבוה על עמדת רוסיה במשא ומתן",
     "summary": "מזכיר המדינה האמריקני הביע ספקות בפני בכירי נאט\"ו לגבי רצינותו של פוטין לסיים את המלחמה.",
     "axis": "דיפלומטי-אסטרטגי",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T23:41:16+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T23:41:16+00:00",
     "last_update_at": "2026-12-03T21:47:10+00:00",
     "what_is_not_verified": "תוכנם המלא של הדיונים הסגורים מבוסס על דיווחים עיתונאיים.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_6fa7cc08b2753f61",
       "url": "https://meduza.io/en/news/2026/12/04/u-s-secretary-of-state-rubio-privately-told-nato-allies-he-doubts-putin-wants-to-end-the-war-wsj-reports",
       "published_at": "2026-12-03T21:47:10+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_6fa7cc08b2753f61",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065914/",
       "published_at": "2026-12-03T19:02:00+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_6fa7cc08b2753f61",
       "url": "https://www.bbc.co.uk/news/articles/cqe85n2mmkg3o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-02T23:41:16+00:00"
      }
     ],
     "places": [
      {
       "name": "בריסל, בלגיה",
       "lat": 50.8467,
       "lon": 4.3525
      }
     ]
    },
    {
     "id": "UKRAINE-12040043-08",
     "title": "פגיעה במרכז רפואי מדעי לאומי בקייב",
     "summary": "הספרייה הרפואית הלאומית המדעית של אוקראינה נפגעה כתוצאה מתקיפה רוסית.",
     "axis": "חזית הצפון-מרכז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T21:28:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T21:28:00+00:00",
     "last_update_at": "2026-12-03T21:28:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_f4aa1f7ad051056c",
       "url": "https://www.ukrinform.net/rubric-ato/4191242-national-medical-library-in-kyiv-damaged-in-russian-attack.html",
       "published_at": "2026-12-03T21:28:00+00:00"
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
     "id": "UKRAINE-12040043-09",
     "title": "פסילת מגעים דיפלומטיים מצד רוסיה עקב תמליל מזויף",
     "summary": "שר החוץ הרוסי דחה אפשרות למשא ומתן עם מנהיגים מסוימים עקב פרסום מסמך מזויף.",
     "axis": "דיפלומטי-אסטרטגי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T20:00:46+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T20:00:46+00:00",
     "last_update_at": "2026-12-03T21:23:46+00:00",
     "what_is_not_verified": "אותנטיות המסמך שהופץ נדחתה על ידי בריטניה וצרפת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_5b9481f2b257d9e7",
       "url": "https://meduza.io/en/news/2026/12/04/russian-foreign-minister-ruled-out-talks-with-macron-and-burnham-citing-a-fake-transcript-of-the-two-plotting-to-blockade-kaliningrad-and-crimea",
       "published_at": "2026-12-03T21:23:46+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_ba989a4127844f18",
       "url": "https://www.theguardian.com/world/2026/dec/03/russia-transcript-uk-france-ukraine",
       "published_at": "2026-12-03T20:00:46+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-10",
     "title": "הרוגים בתקיפות זפוריז'יה",
     "summary": "אדם נהרג כתוצאה מתקיפה רוסית בכפר בילנקֶה במחוז זפוריז'יה.",
     "axis": "חזית הדרום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T19:24:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T19:24:00+00:00",
     "last_update_at": "2026-12-03T21:01:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_edacd7b8086944da",
       "url": "https://www.ukrinform.net/rubric-ato/4191512-russian-strike-kills-man-in-zaporizhzhia-regions-bilenke.html",
       "published_at": "2026-12-03T21:01:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_f6867f00893b8c0e",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065916/",
       "published_at": "2026-12-03T19:24:00+00:00"
      }
     ],
     "places": [
      {
       "name": "בילנקֶה, אוקראינה",
       "lat": 48.7592,
       "lon": 37.6178
      }
     ]
    },
    {
     "id": "UKRAINE-12040043-11",
     "title": "איום רוסי על ספינות מסחר המובילות נשק",
     "summary": "נציג רוסיה באו\"ם הצהיר כי אוניות מסחר המובילות נשק לקייב עלולות להוות מטרות צבאיות.",
     "axis": "זירת הים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T20:24:20+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T20:24:20+00:00",
     "last_update_at": "2026-12-03T20:24:20+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_0239b697bc02414f",
       "url": "https://tass.com/politics/2229295",
       "published_at": "2026-12-03T20:24:20+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-12",
     "title": "אישור לשימוש צבאי ברובוט קרקעי אוקראיני",
     "summary": "הרובוט הקרקעי הכבד LOKO אושר רשמית לשימוש ואספקה לכוחות הביטחון של אוקראינה.",
     "axis": "טכנולוגיה צבאית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T18:44:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T18:44:00+00:00",
     "last_update_at": "2026-12-03T18:44:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_4c892d91529f137e",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065911/",
       "published_at": "2026-12-03T18:44:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-13",
     "title": "המתנה לאישור פנטגון להעברת טילי יירוט",
     "summary": "נשיא אוקראינה הצהיר כי ארצו ממתינה לחתימת הפנטגון על העברת טילי יירוט נגד טילים בחימוש.",
     "axis": "סיוע צבאי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T17:53:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T17:53:00+00:00",
     "last_update_at": "2026-12-03T17:53:00+00:00",
     "what_is_not_verified": "סיבת העיכוב בפועל אינה מאומתת ממקור אמריקני רשמי בטקסט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_2d6b3dd711091660",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065903/",
       "published_at": "2026-12-03T17:53:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12040043-14",
     "title": "זימון שגריר רוסיה בגרמניה בעקבות פגיעה סמוך לשגרירות",
     "summary": "גרמניה זימנה את שגריר רוסיה ומחתה על פגיעת טיל בקרבת הנציגות הדיפלומטית בקייב.",
     "axis": "דיפלומטי-אסטרטגי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T13:36:19+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T13:36:19+00:00",
     "last_update_at": "2026-12-03T13:36:19+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_german_ministry_of_foreign_affairs",
       "url": "https://t.me/alexmehacarmel/50120",
       "published_at": "2026-12-03T13:36:19+00:00"
      }
     ],
     "places": [
      {
       "name": "ברלין, גרמניה",
       "lat": 52.5174,
       "lon": 13.3951
      }
     ]
    }
   ],
   "not_verified": [
    "{'detail': 'טענות רוסיות על היקף הנזק והפגיעות בדונצק ובחרסון'}",
    "{'detail': 'אותנטיות התמליל המדיני המזויף בין צרפת לבריטניה'}"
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
     "value": 1.0827,
     "unit": "USD",
     "change_pct": -0.27,
     "source_id": "src_ecb",
     "as_of": "2026-12-03T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "הגנה על האינטרסים הלאומיים ומניעת פעולות עוינות מצד נאט\"ו"
     ],
     "inferred": [
      "שחיקת התשתיות האזרחיות והצבאיות של אוקראינה באמצעות מתקפות אוויריות מסיביות",
      "המשך לחץ צבאי למרות דיווחים על מגעים דיפלומטיים"
     ],
     "forecast": [
      "המשך תקיפות אוויריות נרחבות על ערים מרכזיות באוקראינה",
      "החרפת האיומים הדיפלומטיים נגד מדינות מערביות המסייעות לאוקראינה"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "השגת אספקת נשק מהירה וטילי הגנה אווירית מבעלות בריתה",
      "הגנה על האוכלוסייה והחזרת ילדים שפונו או הועברו בכוח"
     ],
     "inferred": [
      "חיזוק יכולות הייצור והשימוש בטכנולוגיות בלתי מאוישות בשדה הקרב",
      "הגברת הלחץ הבינלאומי להעברת סיוע צבאי דחוף"
     ],
     "forecast": [
      "המשך מאמצי יירוט התקיפות והתאמת קווי ההגנה האווירית",
      "הידוק שיתוף הפעולה הצבאי והטכנולוגי עם גורמים במערב"
     ]
    },
    {
     "actor": "ארצות הברית ובנות בריתה במערב",
     "declared": [
      "בחינת אפיקים דיפלומטיים להשגת הסדר עתידי"
     ],
     "inferred": [
      "קיימת מחלוקת פנימית או ספקות עמוקים לגבי רצינות כוונותיו של פוטין לשלום",
      "המשך אספקת חומרי לחימה והיערכות לתיאום עמדות מדיניות"
     ],
     "forecast": [
      "קיום פגישות רמי דרג נוספות לתיאום האסטרטגיה מול רוסיה ואוקראינה",
      "לחץ מתמשך סביב אישורי משלוחי הגנה אווירית"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cqe85n2mmkg3o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/03/russia-transcript-uk-france-ukraine",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/germany-to-expedite-missile-deliveries-to-ukraine-after-russian-drones-damage-embassy/",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/04/russian-foreign-minister-ruled-out-talks-with-macron-and-burnham-citing-a-fake-transcript-of-the-two-plotting-to-blockade-kaliningrad-and-crimea",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065903/",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2229295",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50120",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4191512-russian-strike-kills-man-in-zaporizhzhia-regions-bilenke.html",
     "accessed_at": "2026-12-04T00:43:14+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-03T11:55:33+00:00",
  "changes": {
   "UKRAINE-12040043-01": {
    "kind": "new"
   },
   "UKRAINE-12040043-02": {
    "kind": "new"
   },
   "UKRAINE-12040043-03": {
    "kind": "new"
   },
   "UKRAINE-12040043-04": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "מתקפות כטב\"מים וטילים רוסיות בקייב",
    "score": 0.817
   },
   "UKRAINE-12040043-05": {
    "kind": "new"
   },
   "UKRAINE-12040043-06": {
    "kind": "new"
   },
   "UKRAINE-12040043-07": {
    "kind": "new"
   },
   "UKRAINE-12040043-08": {
    "kind": "new"
   },
   "UKRAINE-12040043-09": {
    "kind": "new"
   },
   "UKRAINE-12040043-10": {
    "kind": "new"
   },
   "UKRAINE-12040043-11": {
    "kind": "new"
   },
   "UKRAINE-12040043-12": {
    "kind": "new"
   },
   "UKRAINE-12040043-13": {
    "kind": "new"
   },
   "UKRAINE-12040043-14": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-04T0127__north-202612040127.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-04T01:27:36+00:00",
   "window": {
    "from": "2026-12-03T01:27:36+00:00",
    "to": "2026-12-04T01:27:36+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612040127"
   },
   "summary": "בזירה הצפונית, מתח פנימי עמוק מטלטל את לבנון על רקע עימותים והפגנות של תומכי חיזבאללה נגד צעדי הממשלה בנוגע לסוגיית הנשק וחקירת חומרי הנפץ. במקביל, סוריה וטורקיה ממשיכות לשקם את יחסיהן הדיפלומטיים עם פתיחת השגרירות הסורית באנקרה, בעוד ישראל עוקבת בדאגה אחר ההתפתחויות האזוריות והשפעתן על מאזן הכוחות.",
   "fronts": [
    {
     "name": "החזית הלבנונית",
     "status": "פעילה ומתוחה עקב עימותים פנימיים בין המדינה לחיזבאללה"
    },
    {
     "name": "החזית הסורית-טורקית",
     "status": "נורמליזציה דיפלומטית ושיתופי פעולה ביטחוניים"
    }
   ],
   "events": [
    {
     "id": "NORTH-12040127-01",
     "title": "הפגנות ועימותים סביב נמל התעופה בביירות",
     "summary": "תומכי חיזבאללה חוסמים כבישים, מתעמתים עם כוחות הצטח ומקיימים מצעדים חמושים ומחאות במשך מספר ימים סביב נמל התעופה בביירות בעקבות חקירת משאית חומרי נפץ והחלטת הממשלה.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T18:55:30+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T18:55:30+00:00",
     "last_update_at": "2026-12-04T00:51:48+00:00",
     "what_is_not_verified": "הטענות על קיומן של הוראות משגרירות זרות שמכוונות את הרשויות אינן מאומתות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "fh_f259ccccda306695",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21995390",
       "published_at": "2026-12-04T00:51:48+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_f259ccccda306695",
       "url": "https://t.me/alexmehacarmel/50147",
       "published_at": "2026-12-04T00:42:51+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_f259ccccda306695",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/4/clashes-in-beirut-as-hezbollah-protests-enter-third-day?traffic_source=rss",
       "published_at": "2026-12-04T00:35:06+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_f259ccccda306695",
       "url": "https://t.me/alexmehacarmel/50146",
       "published_at": "2026-12-03T23:44:09+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_f259ccccda306695",
       "url": "https://t.me/abualiexpress/134709",
       "published_at": "2026-12-03T20:30:47+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_f259ccccda306695",
       "url": "https://t.me/abualiexpress/134704",
       "published_at": "2026-12-03T19:52:07+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_f259ccccda306695",
       "url": "https://english.almanar.com.lb/article/158597/",
       "published_at": "2026-12-03T18:55:30+00:00"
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
     "id": "NORTH-12040127-02",
     "title": "פתיחת שגרירות סוריה באנקרה",
     "summary": "סוריה פתחה מחדש את שגרירותה בבירת טורקיה לאחר הפסקה של כמעט 15 שנים.",
     "axis": "סוריה וטורקיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T06:00:36+00:00",
     "last_update_at": "2026-12-03T06:00:36+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "fh_6305d47f3d1f0869",
       "url": "https://english.enabbaladi.net/archives/2026/12/syria-reopens-embassy-in-ankara-after-15-years/",
       "published_at": "2026-12-03T06:00:36+00:00"
      }
     ],
     "places": [
      {
       "name": "אנקרה, טורקיה",
       "lat": 39.9208,
       "lon": 32.854
      }
     ]
    },
    {
     "id": "NORTH-12040127-03",
     "title": "מעצר ראש ארגון פשע בסוריה על ידי המודיעין הטורקי",
     "summary": "המוודיעין הטורקי לכד בסוריה את ראש ארגון הפשע המבוקש מהמט עלי בהצ'ג'י בפעילות משותפת עם המודיעין הסורי.",
     "axis": "סוריה וטורקיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T19:16:00+00:00",
     "last_update_at": "2026-12-03T19:16:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_dailysabah",
       "source_root_id": "fh_39bbadfc96f6af36",
       "url": "https://www.dailysabah.com/politics/turkish-intelligence-nabs-wanted-crime-boss-in-syria/news",
       "published_at": "2026-12-03T19:16:00+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "הטענות על מעורבות שגרירות זרות בהנחיית החלטות הרשויות בלבנון אינן מאומתות.",
    "החששות בישראל מפני מהלכים אמריקאיים חד-צדדיים ללא תיאום מלא אינם מאומתים באופן רשמי."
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
     "value": 3.2668,
     "unit": "ILS",
     "change_pct": 0.07,
     "source_id": "src_ecb",
     "as_of": "2026-12-03T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חיזבאללה",
     "declared": [
      "התנגדות למהלכי הממשלה הפוגעים בנשק ההתנגדות ובבסיס התמיכה שלהם"
     ],
     "inferred": [
      "שימור יכולותיהם הצבאיות העצמאיות בתוך לבנון",
      "הפעלת לחץ רחוב על הרשויות כדי למנוע צעדים משפטיים נגדם"
     ],
     "forecast": [
      "החרפת העימותים הפנימיים בלבנון אם הממשלה תעמוד על דעתה",
      "המשך מחאות והפגנות ברחבי המדינה"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "ביסוס סמכות המדינה הבלעדית על החזקת נשק והחלטות יציאה למלחמה"
     ],
     "inferred": [
      "ניסיון לבלום את ההשפעה הצבאית העצמאית של חיזבאללה",
      "גיוס תמיכה ערבית ובינלאומית לחיזוק מוסדות השלטון"
     ],
     "forecast": [
      "התמודדות עם לחצים פנימיים כבדים מצד חיזבאללה ותומכיו"
     ]
    },
    {
     "actor": "סוריה",
     "declared": [
      "שיקום מוסדות המדינה והרחבת הקשרים הדיפלומטיים הבינלאומיים"
     ],
     "inferred": [
      "חיזוק הלגיטימציה של המשטר החדש והסרת סנקציות",
      "בנייה מחודשת של הצבא והכלכלה"
     ],
     "forecast": [
      "העמקת הקשרים הדיפלומטיים והכלכליים עם מדינות האזור ובהן טורקיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/4/clashes-in-beirut-as-hezbollah-protests-enter-third-day?traffic_source=rss",
     "accessed_at": "2026-12-04T01:27:36+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/158597/",
     "accessed_at": "2026-12-04T01:27:36+00:00"
    },
    {
     "source_id": "src_dailysabah",
     "url": "https://www.dailysabah.com/politics/turkish-intelligence-nabs-wanted-crime-boss-in-syria/news",
     "accessed_at": "2026-12-04T01:27:36+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/syria-reopens-embassy-in-ankara-after-15-years/",
     "accessed_at": "2026-12-04T01:27:36+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21995390",
     "accessed_at": "2026-12-04T01:27:36+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134704",
     "accessed_at": "2026-12-04T01:27:36+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50146",
     "accessed_at": "2026-12-04T01:27:36+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-03T12:50:41+00:00",
  "changes": {
   "NORTH-12040127-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "עימותים והפגנות בביירות סביב תיק חומרי הנפץ של חיזבאללה",
    "score": 1.0
   },
   "NORTH-12040127-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "פתיחת שגרירות סוריה באנקרה",
    "score": 1.0
   },
   "NORTH-12040127-03": {
    "kind": "new"
   }
  }
 }
};
