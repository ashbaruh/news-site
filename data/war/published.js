/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-19T1538__yemen-202612191538.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-19T15:38:54+00:00",
   "window": {
    "from": "2026-12-18T15:38:54+00:00",
    "to": "2026-12-19T15:38:54+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612191538"
   },
   "summary": "הלחימה בין החות'ים לבין הקואליציה הסעודית וממשלת תימן מחריפה בעקבות קריסת הפסקת האש שנמשכה ארבע שנים. החות'ים מבצעים מתקפות משולבות של כטב\"מים וטילים לעבר תשתיות אנרגיה וחשמל בסעודיה, במקביל להתקדמות קרקעית ניכרת במחוז תעז לעבר מצר באב אל-מנדב. מנגד, חיל האוויר הסעודי מגיב בתקיפות מטרות בצנעא.",
   "fronts": [
    {
     "name": "חזית תימן - ערב הסעודית",
     "status": "הסלמה בתקיפות הדדיות בין שיגורי החות'ים לתשתיות בסעודיה לבין תקיפות אוויריות בצנעא"
    },
    {
     "name": "חזית מחוז תעז",
     "status": "התקדמות קרקעית נרחבת של החות'ים ולחימה פעילה מול כוחות ממשלת תימן"
    },
    {
     "name": "חזית חוף ים סוף ומצר באב אל-מנדב",
     "status": "התקדמות חות'ית לעבר נתיבי השיט לצד פעילות פיקוח ימי בין-לאומית במפרץ עדן"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12191538-01",
     "title": "תקיפות אוויריות בצנעא המיוחסות לקואליציה בהובלת סעודיה",
     "summary": "הותקפו כביש ראשי ותחנת דלק או גז בצפון צנעא, בשכונת ג'דאר. מקורות חות'יים דיווחו על שבעה הרוגים ועשרים פצועים, בעוד דיווחים קודמים ציינו פציעת ילד ושתי נשים.",
     "axis": "תימן - סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T07:33:38+00:00",
     "last_update_at": "2026-12-19T15:21:26+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק אינו מאומת בשל סתירה בין הדיווחים הראשוניים למאוחרים, וכן אין אישור רשמי של הקואליציה על פרטי הפגיעה המדויקים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_afp",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-saudi-strikes-kill-seven-sanaa",
       "published_at": "2026-12-19T15:21:26+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_afp",
       "url": "https://t.me/alexmehacarmel/50575",
       "published_at": "2026-12-19T12:20:57+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_afp",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-181",
       "published_at": "2026-12-19T07:53:41+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_afp",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/child-two-women-injured-saudi-led-coalitions-attack-sanaa",
       "published_at": "2026-12-19T07:33:38+00:00"
      }
     ],
     "places": [
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    },
    {
     "id": "YEMEN-12191538-02",
     "title": "מתקפות טילים וכטב\"מים חות'יים לעבר מתקני אנרגיה בסעודיה",
     "summary": "החות'ים שיגרו חימושים לעבר מתקני נפט, תחנות כוח ותשתיות גז בריאד, ג'זאן והמחוז המזרחי. בסעודיה אישרו פגיעה בתחנת חלוקת חשמל באל-מדאיא שבמחוז ג'זאן, אשר גרמה לשרפה שנשלטה ולהפסקת חשמל קצרה.",
     "axis": "תימן - סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T18:54:23+00:00",
     "last_update_at": "2026-12-19T14:04:52+00:00",
     "what_is_not_verified": "היקף הפגיעות המלא בריאד ובמחוז המזרחי הנטען על ידי החות'ים לא אושר במלואו על ידי גורמים סעודיים רשמיים, שאישרו רק פגיעה בתחנת חשמל בג'זאן.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50577",
       "published_at": "2026-12-19T14:04:52+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-they-hit-power-station-saudi-arabia-second-time",
       "published_at": "2026-12-19T14:03:07+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-gaza-strikes-kill-4-houthis-target-saudi-power-stations",
       "published_at": "2026-12-19T09:06:18+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/child-two-women-injured-saudi-led-coalitions-attack-sanaa",
       "published_at": "2026-12-19T07:33:38+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-say-they-targeted-energy-facilities-across-saudi",
       "published_at": "2026-12-19T00:04:19+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157978",
       "published_at": "2026-12-18T18:54:23+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'זאן, ערב הסעודית",
       "lat": 16.8947,
       "lon": 42.558
      },
      {
       "name": "ריאד, ערב הסעודית",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12191538-03",
     "title": "התקדמות כוחות החות'ים במחוז תעז ולחימה מול כוחות הממשלה",
     "summary": "כוחות החות'ים הרחיבו את אחיזתם במחוז תעז והשתלטו על מרבית שטחו, בעוד כוחות ממשלת תימן הנתמכת בידי סעודיה נדחקו לעיר תעז ולרכסי הרים סמוכים. עימותים עזים נמשכים מדרום-מזרח לעיר.",
     "axis": "פנים-תימן: מחוז תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T17:45:41+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T17:45:41+00:00",
     "last_update_at": "2026-12-19T13:48:15+00:00",
     "what_is_not_verified": "אחוזי השליטה המדויקים ונתוני השטח בקילומטרים רבועים מבוססים על הערכות בערוצי טלגרם וטרם אומתו ברישום עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135520",
       "published_at": "2026-12-19T13:48:15+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-gaza-strikes-kill-4-houthis-target-saudi-power-stations",
       "published_at": "2026-12-19T09:06:18+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/un-backs-unifil-lebanon-withdrawal-iran-steps-tanker-attacks",
       "published_at": "2026-12-18T17:45:41+00:00"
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
     "id": "YEMEN-12191538-04",
     "title": "פעילות ביקורת ימית של כוח האיחוד האירופי במפרץ עדן",
     "summary": "כוחות חיל הים של האיחוד האירופי במסגרת מבצע אטאלנטה עלו על המכלית אם-די מירנדה במפרץ עדן כדי לבדוק את דגלה ואימתו כי היא משייטת ללא שיוך לאומי מוכר.",
     "axis": "מפרץ עדן והים האדום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-16T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T17:00:56+00:00",
     "last_update_at": "2026-12-18T17:00:56+00:00",
     "what_is_not_verified": "לא צוין הקשר ישיר בין פעולת המכלית לבין פעילות צבאית של החות'ים או גורם אחר מעבר להיעדר דגל רשמי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_gcaptain",
       "url": "https://gcaptain.com/eu-naval-forces-board-second-sanctioned-tanker-in-gulf-of-aden/",
       "published_at": "2026-12-18T17:00:56+00:00"
      }
     ],
     "places": [
      {
       "name": "מפרץ עדן",
       "lat": 12.6147,
       "lon": 47.5063
      }
     ]
    }
   ],
   "not_verified": [
    "נתוני שטח מדויקים לגבי אחוזי השליטה של החות'ים במחוז תעז",
    "מספר הנפגעים הסופי בתקיפות האוויריות של הקואליציה בצנעא",
    "הפגיעות הנוספות שנטענו על ידי החות'ים בריאד ובמחוז המזרחי בסעודיה שאינן מתקן החשמל בג'זאן"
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
     "actor": "החות'ים (אנצאר אללה)",
     "declared": [
      "פגיעה במתקני אנרגיה, בתי זיקוק ותחנות חשמל בעומק סעודיה",
      "הרחבת השליטה באזורים אסטרטגיים בתימן"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי וצבאי על סעודיה כדי לבלום את תמיכתה בממשלת תימן",
      "השלמת ההשתלטות על מחוז תעז כדי לאיים על נתיב השיט בבאב אל-מנדב ולהתקרב לעדן"
     ],
     "forecast": [
      "המשך ניסיונות שיגור לעבר מתקנים אסטרטגיים בסעודיה וחיכוך מוגבר מול כוחות הממשלה בדרום תעז"
     ]
    },
    {
     "actor": "ערב הסעודית והקואליציה",
     "declared": [
      "הגנה על שטח הממלכה ויירוט איומים אוויריים",
      "תמיכה בממשלת תימן הלגיטימית"
     ],
     "inferred": [
      "הרתעת החות'ים מהמשך ירי מדויק לתשתיות נפט וחשמל באמצעות תקיפת נכסים בצנעא",
      "מניעת נפילת מצר באב אל-מנדב ומבואות עדן לידי כוחות החות'ים"
     ],
     "forecast": [
      "הגברת התקיפות האוויריות על מוקדי שיגור ומפקדות בתימן אם יימשך הירי לעבר שטח הממלכה"
     ]
    },
    {
     "actor": "ממשלת תימן",
     "declared": [
      "הסרת המצור של החות'ים מעל העיר תעז",
      "קריאה להגדרת החות'ים כארגון טרור בזירה הבין-לאומית"
     ],
     "inferred": [
      "בלימת קריסת קווי ההגנה בתעז ומניעת התקדמות החות'ים לעבר מושב הממשלה בעדן"
     ],
     "forecast": [
      "המשך התבצרות במעוזים הנותרים בתעז תוך הישענות על סיוע אווירי של הקואליציה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/eu-naval-forces-board-second-sanctioned-tanker-in-gulf-of-aden/",
     "accessed_at": "2026-12-19T15:38:54+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/child-two-women-injured-saudi-led-coalitions-attack-sanaa",
     "accessed_at": "2026-12-19T15:38:54+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/un-backs-unifil-lebanon-withdrawal-iran-steps-tanker-attacks",
     "accessed_at": "2026-12-19T15:38:54+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157978",
     "accessed_at": "2026-12-19T15:38:54+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135520",
     "accessed_at": "2026-12-19T15:38:54+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50577",
     "accessed_at": "2026-12-19T15:38:54+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-19T00:43:38+00:00",
  "changes": {
   "YEMEN-12191538-01": {
    "kind": "new"
   },
   "YEMEN-12191538-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפת החות'ים נגד מתקני חשמל ואנרגיה בסעודיה",
    "score": 1.0
   },
   "YEMEN-12191538-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הסלמת הקרבות והפגזות במחוז תעז",
    "score": 1.0
   },
   "YEMEN-12191538-04": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "עליית כוחות צי אירופיים על מכלית במפרץ עדן",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-19T1535__iran-202612191535.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-19T15:35:07+00:00",
   "window": {
    "from": "2026-12-18T15:35:07+00:00",
    "to": "2026-12-19T15:35:07+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612191535"
   },
   "summary": "העימות הצבאי והכלכלי בין איראן לבין ארצות הברית וישראל מתמקד בשיבוש נתיבי השיט במצר הורמוז ובלחץ אמריקני ישיר על הכלכלה האיראנית באמצעות מצור ימי ותקיפות. בעיראק פועלת הממשלה המקומית בגיבוי אמריקני לפירוק המיליציות הפרו-איראניות מנשקן, בעוד בטהראן מאיימים בתגובה צבאית ומציגים שדרוגי כטב\"מים. בתוך ארצות הברית גובר העימות הפוליטי סביב ניהול המלחמה והמשך אספקת החימוש ההתקפי לישראל לקראת פגישת הנהגת המדינות.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ",
     "status": "הסלמה ימית, תקיפות מכליות נפט, סגירת נתיבים ומצור ימי אמריקני"
    },
    {
     "name": "הזירה העיראקית",
     "status": "מאמץ ממשלתי לפירוק מיליציות פרו-איראניות מנשקן תחת התנגדות איראנית"
    },
    {
     "name": "החזית המדינית והצבאית הישראלית-אמריקנית מול איראן",
     "status": "תיאום יעדי לחימה ואספקת חימוש מול מחלוקת פנימית בוושינגטון"
    },
    {
     "name": "העורף הכלכלי באיראן",
     "status": "משבר אנרגיה חמור ופגיעה באספקת גז בעקבות המצור והעימות הצבאי"
    }
   ],
   "events": [
    {
     "id": "IRAN-12191535-01",
     "title": "פגיעה במכליות נפט ושיבוש תנועת השיט במצר הורמוז",
     "summary": "מכליות נפט נפגעו מפיצוצים ועלו באש במצר הורמוז, כאשר משמרות המהפכה טוענים לפגיעה ממוקשים ימיים בעוד מומחים ומקורות אחרים מייחסים את הפגיעות לתקיפות טילים וכטב\"מים. במקביל הודיעה איראן על סגירת המצר בשל תנאי מזג אוויר ועל הגברת הפיקוח על העברות נפט בלב ים.",
     "axis": "מפרץ הורמוז והזירה הימית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T05:00:56+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T05:00:56+00:00",
     "last_update_at": "2026-12-19T14:54:29+00:00",
     "what_is_not_verified": "האם כלי השיט נפגעו ממוקשים ימיים כפי שטוענת איראן או מטילים וכטב\"מים כפי שטוענים גורמי תעשייה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1400262",
       "published_at": "2026-12-19T14:54:29+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/19/iran-targets-ship-to-ship-transfers-can-it-drive-down-hormuz-shipping?traffic_source=rss",
       "published_at": "2026-12-19T13:29:43+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/sjgpk3mwqx",
       "published_at": "2026-12-19T13:18:40+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135510",
       "published_at": "2026-12-19T11:05:26+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/ships-hormuz-hit-strikes-not-mines-sources-afp-analysis",
       "published_at": "2026-12-19T09:30:23+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irgc-says-two-oil-tankers-violating-navigation-restrictions-fire-after",
       "published_at": "2026-12-19T07:44:56+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/number-mines-equals-number-fish-iran-releases-video-hormuz-mines",
       "published_at": "2026-12-19T05:00:56+00:00"
      }
     ],
     "places": [
      {
       "name": "האי אום אל-ע'נם, עומאן",
       "lat": 26.3537,
       "lon": 56.3513
      }
     ]
    },
    {
     "id": "IRAN-12191535-02",
     "title": "בדיקת הסנאט האמריקני לגבי המלחמה באיראן ואישור עסקת נשק לישראל",
     "summary": "יו\"ר ועדת החוץ של הסנאט מקדם חקירה לבדיקת הליך הכניסה של ארצות הברית למלחמה באיראן והשפעתה על יוקר המחיה. במקביל, ממשל טראמפ מקדם עסקת נשק גדולה לישראל בשווי שבעה מיליארד דולר חרף התנגדות בסנאט.",
     "axis": "ארצות הברית - ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T04:04:13+00:00",
     "last_update_at": "2026-12-19T14:55:02+00:00",
     "what_is_not_verified": "מועד פתיחת החקירה הרשמית והיקף האישור הסופי של משלוחי הנשק בקונגרס",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22096902",
       "published_at": "2026-12-19T14:55:02+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/trump-pushes-through-7bn-israel-arms-package-despite-democratic-opposition",
       "published_at": "2026-12-19T12:24:17+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/exclusive-us-senate-will-probe-how-trump-took-us-war-iran-senior-lawmaker-says",
       "published_at": "2026-12-19T11:46:27+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-senator-condemns-state-departments-disregard-israel-arms-sale",
       "published_at": "2026-12-19T04:04:13+00:00"
      }
     ],
     "places": [
      {
       "name": "וושינגטון, ארצות הברית",
       "lat": 38.8951,
       "lon": -77.0364
      }
     ]
    },
    {
     "id": "IRAN-12191535-03",
     "title": "מבצע ממשלת עיראק לפירוק מיליציות פרו-איראניות מנשקן",
     "summary": "ראש ממשלת עיראק עלי א-זידי ביקר במעוז גדודי חזבאללה בג'ורף א-סח'ר והורה על פירוק שלוש חטיבות של הארגון והחרמת אמצעי לחימה. הנהגת המיליציה מנגד התחייבה להמשיך להגן על טהראן, ואישי דת באיראן תקפו את הלגיטימיות של ראש הממשלה העיראקי בטענה שהוא פועל בלחץ אמריקני.",
     "axis": "הזירה העיראקית - שלוחות איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T16:43:10+00:00",
     "last_update_at": "2026-12-19T12:35:33+00:00",
     "what_is_not_verified": "היקף הנשק שהוחרם בפועל ומידת השליטה הממשלתית המלאה באזור",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/19/senior-iranian-scholar-says-iraqs-pm-has-no-legitimacy-is-obeying-us?traffic_source=rss",
       "published_at": "2026-12-19T12:35:33+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/19/displaced-iraqis-return-home-as-kataib-hezbollah-withdraws?traffic_source=rss",
       "published_at": "2026-12-19T12:10:09+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news-analysis/2026/12/19/iraq-seizes-kataib-hezbollah-weapons-inside-the-push-to-disarm-groups?traffic_source=rss",
       "published_at": "2026-12-19T11:17:13+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612188187",
       "published_at": "2026-12-18T23:43:29+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135479",
       "published_at": "2026-12-18T16:43:10+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'ורף א-סח'ר, עיראק",
       "lat": 32.8682,
       "lon": 44.2159
      }
     ]
    },
    {
     "id": "IRAN-12191535-04",
     "title": "החרפת המצוקה האנרגטית באיראן בעקבות המצור הימי האמריקני",
     "summary": "הממשל באיראן הודיע על צמצום שעות העבודה במשרדים ממשלתיים וצפי לסגירת מוסדות חינוך עקב מחסור חמור בגז ודלק. המשבר מוחרף בשל נזקי המלחמה והמצור הימי שמטילה ארצות הברית על המדינה.",
     "axis": "העימות הכלכלי - איראן וארצות הברית",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T04:33:17+00:00",
     "last_update_at": "2026-12-19T11:33:47+00:00",
     "what_is_not_verified": "נתוני הפגיעה המדויקים באספקת הגז והיקף ההשבתה של מוסדות החינוך",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612198441",
       "published_at": "2026-12-19T11:33:47+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612188561",
       "published_at": "2026-12-19T04:33:17+00:00"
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
     "id": "IRAN-12191535-05",
     "title": "היערכות לפסגת טראמפ ואיזנקוט לתיאום מטרות הלחימה מול איראן",
     "summary": "ראש ממשלת ישראל גדי איזנקוט צפוי להיוועד עם נשיא ארצות הברית דונלד טראמפ באחוזת מאר-א-לאגו. הפגישה נועדה לבחון תיאום עמדות בנוגע ליעדי המערכה הצבאית נגד איראן לצד קידום נורמליזציה עם סעודיה והסדרה אזורית.",
     "axis": "הברית הישראלית-אמריקנית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T12:24:17+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T12:24:17+00:00",
     "last_update_at": "2026-12-19T14:33:15+00:00",
     "what_is_not_verified": "ההסכמות המעשיות שיושגו בין המנהיגים ומידת נכונות ישראל לצמצם פעולות בזירות מקבילות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22096809",
       "published_at": "2026-12-19T14:33:15+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/trump-pushes-through-7bn-israel-arms-package-despite-democratic-opposition",
       "published_at": "2026-12-19T12:24:17+00:00"
      }
     ],
     "places": [
      {
       "name": "מאר-א-לאגו, ארצות הברית",
       "lat": 26.677,
       "lon": -80.0379
      }
     ]
    }
   ],
   "not_verified": [
    "טענת איראן כי מכליות הנפט במצר הורמוז נפגעו ממוקשים ולא מירי כטב\"מים וטילים",
    "טענות רשות השידור האיראנית כי ארצות הברית מחמשת מורדים בתוך שטח איראן",
    "מספר המוקשים המדויק שהוטמן במצר הורמוז",
    "נסיבות הפגיעה במטוס הקרב האיראני שהובל באספהאן"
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
      "הגבלת תנועת השיט במצר הורמוז ומניעת מעקפים ימיים",
      "הרתעת ארצות הברית מפני פעולות תוקפניות חדשות והגנה על שלוחותיה בעיראק",
      "שדרוג מערכות ההגנה והכטב\"מים ללקחי המלחמה"
     ],
     "inferred": [
      "הפעלת מנוף לחץ אנרגטי על המערב באמצעות שיבוש מכליות כדי להביא להסרת המצור הכלכלי",
      "שימור מעמדם של הארגונים הנאמנים לה בעיראק כחלק מטבעת ההשפעה האזורית"
     ],
     "forecast": [
      "המשך פגיעה ממוקדת במכליות נפט לצד ניסיונות להציג את התקריות כמפגעי טבע או מוקשים בלתי מזוהים",
      "החרפת העימות המילולי והמדיני מול ממשלת עיראק אם תימשך החרמת נשק המיליציות"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "השלמת המערכה הצבאית נגד איראן באמצעות אישור תקציבי ביטחון בקונגרס",
      "שמירה על חופש השיט ואבטחת מעבר מכליות הנפט במפרץ"
     ],
     "inferred": [
      "הידוק המצור הימי והלחץ הכלכלי על טהראן במטרה לערער את היציבות הפנימית",
      "דחיקת ההשפעה הצבאית האיראנית מעיראק באמצעות תמיכה בצבא ובממשל המקומי"
     ],
     "forecast": [
      "החרפת החקירות בקונגרס בנוגע לחוקיות היציאה למלחמה והשפעותיה הכלכליות",
      "המשך ליווי וחימוש של כוחות הביטחון הישראליים למרות התנגדות חלק מהמחוקקים"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "המשך פירוק יכולות היריב ותיאום המטרות הצבאיות מול הממשל בוושינגטון"
     ],
     "inferred": [
      "הבטחת אספקת חימוש אמריקני מתקדם לצורך שמירה על עליונות צבאית מול איראן",
      "חתירה להרחבת הסכמי הנורמליזציה במפרץ בד בבד עם פגיעה במערכי איראן"
     ],
     "forecast": [
      "הידוק שיתוף הפעולה המודיעיני והמבצעי מול צבא ארצות הברית במפרץ ובזירות הסמוכות",
      "מיקוד התקיפות בתשתיות איראניות אם יחודשו האיומים על נתיבי השיט והעורף"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news-analysis/2026/12/19/iraq-seizes-kataib-hezbollah-weapons-inside-the-push-to-disarm-groups?traffic_source=rss",
     "accessed_at": "2026-12-19T15:35:07+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/exclusive-us-senate-will-probe-how-trump-took-us-war-iran-senior-lawmaker-says",
     "accessed_at": "2026-12-19T15:35:07+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612188561",
     "accessed_at": "2026-12-19T15:35:07+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22096809",
     "accessed_at": "2026-12-19T15:35:07+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1400262",
     "accessed_at": "2026-12-19T15:35:07+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/news/trump-pushes-through-7bn-israel-arms-package-despite-democratic-opposition",
     "accessed_at": "2026-12-19T15:35:07+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135479",
     "accessed_at": "2026-12-19T15:35:07+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/sjgpk3mwqx",
     "accessed_at": "2026-12-19T15:35:07+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-19T00:40:44+00:00",
  "changes": {
   "IRAN-12191535-01": {
    "kind": "new"
   },
   "IRAN-12191535-02": {
    "kind": "possible",
    "prev": "איראן מאשימה את ארה\"ב בחימוש מתנגדי משטר ותפיסת כלי נשק",
    "score": 0.467
   },
   "IRAN-12191535-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתיחות סביב פירוק מוקדי מיליציית גדודי חזבאללה בעיראק",
    "score": 1.0
   },
   "IRAN-12191535-04": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "הארכת הצבת נושאת המטוסים האמריקנית לאכיפת המצור הימי על איראן",
    "score": 0.65
   },
   "IRAN-12191535-05": {
    "kind": "possible",
    "prev": "דונלד טראמפ קורא לקונגרס לאשר את תקציב ההגנה לסיום המערכה מול איראן",
    "score": 0.467
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-19T1537__ukraine-202612191537.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-19T15:37:38+00:00",
   "window": {
    "from": "2026-12-18T15:37:38+00:00",
    "to": "2026-12-19T15:37:38+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612191537"
   },
   "summary": "הלחימה בין אוקראינה לרוסיה נמשכת בחילופי מהלומות בעומק השטח, הכוללים תקיפות אוקראיניות על בסיסי כטב\"מים, בתי זיקוק בקרסנודאר וגשר קרים, לצד פגיעות רוסיות בערי אוקראינה ובהן זפוריז'יה, חרקוב וחרסון. במקביל נרשמת הסלמה בזירה הימית בים השחור בעקבות פגיעה בספינות סוחר ליד רומניה, בזמן שברקע מתנהלים מגעים להפסקת אש זמנית לתקופת החגים בתיווך ארצות הברית.",
   "fronts": [
    {
     "name": "חזית הים השחור וחצי האי קרים",
     "status": "מתיחות גוברת עקב פגיעות בספינות סוחר ליד חופי נאט\"ו ותקיפות אוקראיניות נגד נתיבי תעבורה וגשר קרים"
    },
    {
     "name": "חזית הדרום (זפוריז'יה וחרסון)",
     "status": "הפגזות והתקפות אוויריות מוגברות של רוסיה על מרכזים עירוניים מול מאמצי בלימה וחיזוק הגנה של אוקראינה"
    },
    {
     "name": "עומק השטח הרוסי (מחוז קרסנודאר)",
     "status": "פגיעות של אוקראינה במתקני זיקוק נפט ובסיסי שיגור כטב\"מים צבאיים"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12191537-01",
     "title": "תקיפת כטב\"מים על שלוש ספינות סוחר בים השחור סמוך לרומניה",
     "summary": "שלוש ספינות משא הותקפו בים השחור סמוך לסולינה ולמימי רומניה, כאשר נשיא רומניה האשים כטב\"מים רוסיים ששוגרו מחצי האי קרים. באחת המכליות פרצה שריפה ורב החובל הוכרז כנעדר.",
     "axis": "חזית הים השחור",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T20:03:12+00:00",
     "last_update_at": "2026-12-19T15:05:05+00:00",
     "what_is_not_verified": "רוסיה לא אישרה רשמית את ביצוע התקיפה על כלי השיט בים השחור",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/ck1wrwzzd1vxo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-19T15:05:05+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4197069-romanian-president-says-russian-drones-launched-from-crimea-attacked-ships-in-black-sea.html",
       "published_at": "2026-12-19T14:58:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068519/",
       "published_at": "2026-12-19T14:31:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50562",
       "published_at": "2026-12-18T20:03:12+00:00"
      }
     ],
     "places": [
      {
       "name": "סולינה, רומניה",
       "lat": 45.1558,
       "lon": 29.655
      },
      {
       "name": "הים השחור",
       "lat": 43.8728,
       "lon": 33.9938
      }
     ]
    },
    {
     "id": "UKRAINE-12191537-02",
     "title": "פגיעת כוחות אוקראינה בבית הזיקוק לנפט אילסקי ברוסיה",
     "summary": "המטה הכללי של צבא אוקראינה אישר כי כוחותיו תקפו את בית הזיקוק אילסקי במחוז קרסנודאר ברוסיה, המספק דלק לצבא הרוסי, וגרמו לפיצוצים ולשריפות.",
     "axis": "עומק רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T13:53:00+00:00",
     "last_update_at": "2026-12-19T14:29:00+00:00",
     "what_is_not_verified": "היקף הנזק המדויק למתקני הזיקוק ברוסיה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4197067-general-staff-confirms-strike-on-ilsk-oil-refinery-in-krasnodar-region.html",
       "published_at": "2026-12-19T14:29:00+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1400245",
       "published_at": "2026-12-19T14:21:59+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068516/",
       "published_at": "2026-12-19T13:53:00+00:00"
      }
     ],
     "places": [
      {
       "name": "אילסקי, מחוז קרסנודאר, רוסיה",
       "lat": 44.8459,
       "lon": 38.5608
      }
     ]
    },
    {
     "id": "UKRAINE-12191537-03",
     "title": "תקיפה אוקראינית על בסיס ומחסן כטב\"מים בפרימורסקו-אחטרסק",
     "summary": "צבא אוקראינה הודיע על פגיעה בבסיס אחסון ושיגור של כטב\"מים מסוג שאהד בפרימורסקו-אחטרסק שבמחוז קרסנודאר, המשמשים לתקיפת ערים ותשתיות באוקראינה.",
     "axis": "עומק רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T14:21:00+00:00",
     "last_update_at": "2026-12-19T14:21:00+00:00",
     "what_is_not_verified": "היקף הפגיעה במאגרי הכטב\"מים בבסיס",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068518/",
       "published_at": "2026-12-19T14:21:00+00:00"
      }
     ],
     "places": [
      {
       "name": "פרימורסקו-אחטרסק, מחוז קרסנודאר, רוסיה",
       "lat": 46.0491,
       "lon": 38.1712
      }
     ]
    },
    {
     "id": "UKRAINE-12191537-04",
     "title": "פגיעות רוסיות חוזרות ונשנות בעיר זפוריז'יה וחיזוק מערך ההגנה האווירית",
     "summary": "תקיפות רוסיות במחוז זפוריז'יה גרמו להרוגים ולפצועים, וכן לפגיעה במבנה כנסייה מעץ באי חורטיצה. במקביל נמסר על תגבור מערך ההגנה האווירית בעיר נוכח ריבוי התקיפות.",
     "axis": "חזית הדרום (זפוריז'יה)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T12:26:01+00:00",
     "last_update_at": "2026-12-19T13:25:00+00:00",
     "what_is_not_verified": "טענות רוסיות על התקדמות כוחות לעבר העיר זפוריז'יה, שהוכחשו על ידי צבא אוקראינה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068513/",
       "published_at": "2026-12-19T13:25:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4197050-russian-attack-on-zaporizhzhia-kills-one-injures-another.html",
       "published_at": "2026-12-19T12:59:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068508/",
       "published_at": "2026-12-19T12:28:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/video/2026/dec/19/fire-engulfs-historic-ukraine-church-after-reported-russian-strike-video",
       "published_at": "2026-12-19T12:26:01+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      },
      {
       "name": "חורטיצה, זפוריז'יה, אוקראינה",
       "lat": 47.8194,
       "lon": 35.102
      }
     ]
    },
    {
     "id": "UKRAINE-12191537-05",
     "title": "הפגזה רוסית על חרסון ופגיעת כטב\"ם בחרקוב",
     "summary": "אישה נהרגה בהפגזה ארטילרית רוסית ברובע דניפרובסקי בחרסון, וילדה נפצעה מפגיעת כטב\"ם ברובע קייבסקי בעיר חרקוב.",
     "axis": "חזית המזרח והדרום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T12:15:00+00:00",
     "last_update_at": "2026-12-19T12:49:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4197044-russians-shell-kherson-killing-60yearold-woman.html",
       "published_at": "2026-12-19T12:49:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4197034-russian-drone-attack-on-kharkiv-injures-12yearold-girl.html",
       "published_at": "2026-12-19T12:15:00+00:00"
      }
     ],
     "places": [
      {
       "name": "חרסון, אוקראינה",
       "lat": 46.6401,
       "lon": 32.6144
      },
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      }
     ]
    },
    {
     "id": "UKRAINE-12191537-06",
     "title": "תקיפה אוקראינית על גשר קרים והשבתת תנועת הרכבות",
     "summary": "משרד התחבורה הרוסי מסר כי תנועת הרכבות בגשר קרים הושעתה זמנית עקב תקיפה אוקראינית. בקרמלין התייחסו לדיווחים על שימוש בטכנולוגיית לוויין ישראלית בתקיפה.",
     "axis": "חצי האי קרים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T13:47:30+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T13:47:30+00:00",
     "last_update_at": "2026-12-19T05:13:33+00:00",
     "what_is_not_verified": "מידת הנזק שנגרם לגשר קרים והשימוש האוקראיני הנטען במערכת תקשורת ישראלית",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cvglrr7804rro?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-19T05:13:33+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50551",
       "published_at": "2026-12-18T13:47:30+00:00"
      }
     ],
     "places": [
      {
       "name": "גשר קרים, קרים",
       "lat": 45.2786,
       "lon": 36.5393
      }
     ]
    },
    {
     "id": "UKRAINE-12191537-07",
     "title": "דיווח רוסי על יירוט נרחב של כטב\"מים אוקראיניים",
     "summary": "משרד ההגנה הרוסי טען כי מערכות ההגנה האווירית יירטו 180 כטב\"מים אוקראיניים במהלך הלילה מעל מחוזות שונים, חצי האי קרים ומימי ים אזוב והים השחור.",
     "axis": "עומק רוסיה והים השחור",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T06:08:42+00:00",
     "last_update_at": "2026-12-19T06:08:42+00:00",
     "what_is_not_verified": "מספר הכטב\"מים המדויק שיורט בפועל על ידי רוסיה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2238249",
       "published_at": "2026-12-19T06:08:42+00:00"
      }
     ],
     "places": [
      {
       "name": "קרים",
       "lat": 45.2835,
       "lon": 34.2008
      }
     ]
    },
    {
     "id": "UKRAINE-12191537-08",
     "title": "התפטרות ולרי זלוז'ני מתפקיד שגריר אוקראינה בבריטניה",
     "summary": "מפקד הצבא האוקראיני לשעבר, ולרי זלוז'ני, הגיש מכתב התפטרות מתפקידו כשגריר בבריטניה, על רקע סקרים פוליטיים המציגים אותו כיריבו המרכזי של הנשיא זלנסקי.",
     "axis": "הזירה המדינית באוקראינה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T17:52:27+00:00",
     "last_update_at": "2026-12-19T15:12:04+00:00",
     "what_is_not_verified": "האם מכתב ההתפטרות הרשמי כבר התקבל ואושר על ידי הנשיא זלנסקי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/19/ukraine-valerii-zaluzhnyi-resigns-uk-ambassador",
       "published_at": "2026-12-19T15:12:04+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22095203",
       "published_at": "2026-12-18T20:44:33+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50559",
       "published_at": "2026-12-18T17:56:21+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/18/valerii-zaluzhnyi-ukraine-s-former-commander-in-chief-tenders-his-resignation-as-ukraine-s-ambassador-to-britain-according-to-ukrainska-pravda",
       "published_at": "2026-12-18T17:52:27+00:00"
      }
     ],
     "places": [
      {
       "name": "לונדון, בריטניה",
       "lat": 51.5074,
       "lon": -0.1278
      }
     ]
    },
    {
     "id": "UKRAINE-12191537-09",
     "title": "מגעים להפסקת אש זמנית בתקופת החגים",
     "summary": "הנשיא זלנסקי ציין כי הפסקות אש זמניות בתיווך אמריקאי בחג המולד ובשנה החדשה, שיחולו גם בים השחור, מהוות הזדמנות לרגיעה ממושכת יותר; רוסיה ציינה כי תכבד את הזמנים שנקבעו.",
     "axis": "משא ומתן והפסקות אש",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T02:06:57+00:00",
     "last_update_at": "2026-12-19T02:06:57+00:00",
     "what_is_not_verified": "עמידת הצדדים בפועל בהפסקת האש לאחר תקדימים של הפרות בעבר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/19/ukraine-war-briefing-zelenskyy-says-upcoming-truces-with-russia-offer-good-chance-for-longer-ceasefire",
       "published_at": "2026-12-19T02:06:57+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12191537-10",
     "title": "התחייבות יפנית לסיוע תקציבי לאוקראינה והגבלות ויזה אירופיות על חיילים רוסים",
     "summary": "יפן התחייבה לסיוע של 3.5 מיליארד דולר לתקציב אוקראינה דרך הבנק העולמי לשנת 2027. במקביל, הנציבות האירופית קבעה דרישות הצהרה חדשות לאזרחים רוסים המבקשים אשרות כניסה כדי למנוע כניסת מי שהשתתפו במלחמה.",
     "axis": "סיוע צבאי וסנקציות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T19:53:13+00:00",
     "last_update_at": "2026-12-19T12:33:41+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/japan-pledges-3-5-billion-world-bank-2027-budget-support-to-ukraine-zelensky-says/",
       "published_at": "2026-12-19T12:33:41+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/18/european-commission-requires-russians-applying-for-schengen-visas-to-certify-they-haven-t-taken-part-in-russia-s-war-against-ukraine",
       "published_at": "2026-12-18T19:53:13+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מעורבות רוסיה בתקיפת שלוש ספינות הסוחר בים השחור סמוך לחופי רומניה",
    "מידת הנזק המדויק שנגרם לגשר קרים והטענה כי אוקראינה נעזרה במערכת לוויינית ישראלית בתקיפה",
    "טענות הצבא הרוסי בדבר התקדמות או ניסיון הסתערות על העיר זפוריז'יה",
    "קבלת מכתב ההתפטרות הרשמי של ולרי זלוז'ני על ידי נשיא אוקראינה",
    "נתוני משרד ההגנה הרוסי לגבי הפלת 180 כטב\"מים אוקראיניים ואבדות של מעל אלף חיילים אוקראינים ביממה"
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
      "פגיעה שיטתית בפוטנציאל הכלכלי והצבאי של רוסיה כדי לכפות עליה את סיום התוקפנות מכוח הזכות להגנה עצמית",
      "הגעה להפסקת אש יציבה וארוכת טווח שתחל בתקופת החגים ותכלול את הים השחור"
     ],
     "inferred": [
      "שיבוש שרשראות האספקה הלוגיסטיות והדלק של הצבא הרוסי בדרום ובחצי האי קרים",
      "ייצוב העורף וההגנה האווירית בערים המרכזיות לקראת מהלכים דיפלומטיים עתידיים"
     ],
     "forecast": [
      "המשך מיקוד התקיפות במתקני אנרגיה ובסיסי שיגור כטב\"מים ברוסיה במקביל לניסיון לשמר את הפסקת האש בחגים"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "כיבוד הסדרי הפסקת האש הזמנית בחג המולד ובשנה החדשה",
      "תקיפת מתקני תעבורה ואנרגיה של צבא אוקראינה ומניעת הובלת מטענים צבאיים במסדרון הימי בים השחור"
     ],
     "inferred": [
      "הפעלת לחץ כבד על האוכלוסייה האזרחית ומערכות ההגנה של אוקראינה באמצעות מתקפות כטב\"מים מסיביות",
      "ערעור חופש השיט אל נמלי אוקראינה והרתעת מדינות תומכות באזור הים השחור"
     ],
     "forecast": [
      "המשך הלחימה בעצימות גבוהה עד למועד כניסת ההפוגה הזמנית, תוך סיכון להפרות הדדיות לאחריה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cvglrr7804rro?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-19T15:37:38+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/19/ukraine-war-briefing-zelenskyy-says-upcoming-truces-with-russia-offer-good-chance-for-longer-ceasefire",
     "accessed_at": "2026-12-19T15:37:38+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22095203",
     "accessed_at": "2026-12-19T15:37:38+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/japan-pledges-3-5-billion-world-bank-2027-budget-support-to-ukraine-zelensky-says/",
     "accessed_at": "2026-12-19T15:37:38+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1400245",
     "accessed_at": "2026-12-19T15:37:38+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/18/european-commission-requires-russians-applying-for-schengen-visas-to-certify-they-haven-t-taken-part-in-russia-s-war-against-ukraine",
     "accessed_at": "2026-12-19T15:37:38+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/19/8068508/",
     "accessed_at": "2026-12-19T15:37:38+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/defense/2238249",
     "accessed_at": "2026-12-19T15:37:38+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50559",
     "accessed_at": "2026-12-19T15:37:38+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4197034-russian-drone-attack-on-kharkiv-injures-12yearold-girl.html",
     "accessed_at": "2026-12-19T15:37:38+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-19T00:42:00+00:00",
  "changes": {
   "UKRAINE-12191537-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפת כטב\"מים על ספינות בים השחור סמוך לחופי רומניה",
    "score": 1.0
   },
   "UKRAINE-12191537-02": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "התקיפה האוקראינית על בית הזיקוק אילסקי בדרום רוסיה",
    "score": 1.0
   },
   "UKRAINE-12191537-03": {
    "kind": "new"
   },
   "UKRAINE-12191537-04": {
    "kind": "possible",
    "prev": "פגיעות והפצצות רוסיות במחוז דניפרופטרובסק ובמחוז דונצק",
    "score": 0.467
   },
   "UKRAINE-12191537-05": {
    "kind": "new"
   },
   "UKRAINE-12191537-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפה אוקראינית על גשר הרכבת בקרץ' המחבר את קרים לרוסיה",
    "score": 1.0
   },
   "UKRAINE-12191537-07": {
    "kind": "new"
   },
   "UKRAINE-12191537-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "דיווחים סותרים סביב התפטרות ולרי זלוז'ני מתפקיד השגריר בבריטניה",
    "score": 1.0
   },
   "UKRAINE-12191537-09": {
    "kind": "new"
   },
   "UKRAINE-12191537-10": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "האיחוד האירופי הטיל הגבלות יצוא על גליצרין לרוסיה והחמיר הנחיות ויזה",
    "score": 1.0
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-19T1541__north-202612191541.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-19T15:41:26+00:00",
   "window": {
    "from": "2026-12-18T15:41:26+00:00",
    "to": "2026-12-19T15:41:26+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612191541"
   },
   "summary": "בגזרה הצפונית נמשכת המתיחות המבצעית בדרום לבנון לצד מאמצים ישראליים להסרת איומים סמוך לאזור הביטחוני, במקביל לפעילות טיס מוגברת עד מרחב ביירות. במקביל, הזירה הבינלאומית והפנים-לבנונית נערכת לשינוי סדרי הכוחות עם ההחלטה על נסיגת כוח יוניפי\"ל עד סוף שנת 2027, מהלך שחיזבאללה תוקף בחריפות בעודו מתמודד עם צעדי הרשויות בביירות. בסוריה גובר הלחץ המדיני על ישראל מצד דמשק ומדינות תורמות בעקבות פגיעה קטלנית בפקחי או\"ם באזור החיץ, לצד ניסיונות השלטון החדש לייצב את המערכת הפנימית והכלכלית.",
   "fronts": [
    {
     "name": "חזית דרום לבנון",
     "status": "חילופי אש ותקיפות ממוקדות של צה\"ל מהאוויר נגד פעילי חיזבאללה והתרעות תעופה, תחת משטר הפסקת אש שברירי ושינוי עתידי בהיערכות כוחות האו\"ם"
    },
    {
     "name": "חזית דרום סוריה ואזור החיץ בגולן",
     "status": "מתיחות מדינית וצבאית גוברת בעקבות הרג פקחי אונדו\"ף מירי ישראלי ודרישות לחקירה בינלאומית ולנסיגת כוחות ישראליים"
    },
    {
     "name": "חזית פנים-לבנון (ביירות)",
     "status": "מאבק פוליטי פנימי בין חיזבאללה לבין מוסדות המדינה על רקע צעדים להגבלת פעילותו והיערכות להפגנות מחאה"
    }
   ],
   "events": [
    {
     "id": "NORTH-12191541-01",
     "title": "אישור החלטת מועצת הביטחון של האו\"ם על סיום מנדט יוניפי\"ל ונסיגה הדרגתית מלבנון",
     "summary": "מועצת הביטחון של האו\"ם אישרה החלטה הקובעת את סיום מנדט כוח יוניפי\"ל בסוף שנת 2026 ונסיגה מדורגת של הכוחות לאורך שנת 2027, תוך שימור סמכויות מוגבלות לתקופת המעבר.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-18T17:44:39+00:00",
     "last_update_at": "2026-12-19T15:12:02+00:00",
     "what_is_not_verified": "היקף הסמכויות המדויק שיישאר בידי הכוח ומנגנון התמיכה העתידי בלבנון",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/article/22096606",
       "published_at": "2026-12-19T15:12:02+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/19/unifils-48-years-in-lebanon-a-history-of-the-uns-deadliest-mission?traffic_source=rss",
       "published_at": "2026-12-19T11:20:58+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/un-security-council-backs-phased-unifil-exit-from-lebanon",
       "published_at": "2026-12-19T10:54:23+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-gaza-strikes-kill-4-houthis-target-saudi-power-stations",
       "published_at": "2026-12-19T09:06:18+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/lebanon-peacekeepers-continue-missions-during-2027-drawdown-un-security-council",
       "published_at": "2026-12-18T20:30:19+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/c65y1yde4ke1o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-18T19:57:35+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135493",
       "published_at": "2026-12-18T19:54:59+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50561",
       "published_at": "2026-12-18T19:21:09+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/un-security-council-backs-phased-unifil-exit-lebanon",
       "published_at": "2026-12-18T18:46:30+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hksdblqzqg",
       "published_at": "2026-12-18T18:01:51+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22095075",
       "published_at": "2026-12-18T17:44:39+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12191541-02",
     "title": "תקיפה ישראלית מן האוויר וחיסול שני פעילי חיזבאללה בדרום לבנון",
     "summary": "כלי טיס של חיל האוויר תקף וחיסל שני אנשי חיזבאללה שרכבו על אופנוע באזור הביטחוני בדרום לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T12:47:27+00:00",
     "last_update_at": "2026-12-19T13:15:04+00:00",
     "what_is_not_verified": "זהותם המדויקת של שני ההרוגים ושיוכם הארגוני מעבר להודעת צה\"ל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50576",
       "published_at": "2026-12-19T13:15:04+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/bodies-of-2-people-recovered-after-israeli-strike-in-southern-lebanon/4164618",
       "published_at": "2026-12-19T13:07:15+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135517",
       "published_at": "2026-12-19T12:51:08+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1400226",
       "published_at": "2026-12-19T12:49:18+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25861",
       "published_at": "2026-12-19T12:47:27+00:00"
      }
     ],
     "places": [
      {
       "name": "כפר תבנית, לבנון",
       "lat": 33.3519,
       "lon": 35.5186
      },
      {
       "name": "ג'רמק, לבנון",
       "lat": 33.3831,
       "lon": 35.5324
      }
     ]
    },
    {
     "id": "NORTH-12191541-03",
     "title": "תקיפות מטוסי קרב ישראליים בכפרים בדרום לבנון",
     "summary": "מטוסי קרב ישראליים תקפו מטרות במספר מוקדים במחוז נבטיה ובדרום לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T12:37:26+00:00",
     "last_update_at": "2026-12-19T12:40:54+00:00",
     "what_is_not_verified": "יעדי התקיפות המדויקים ומידת הנזק או הנפגעים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_390943cd5786ab6d",
       "url": "https://english.almanar.com.lb/article/164807/",
       "published_at": "2026-12-19T12:40:54+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_390943cd5786ab6d",
       "url": "https://t.me/abualiexpress/135514",
       "published_at": "2026-12-19T12:37:26+00:00"
      }
     ],
     "places": [
      {
       "name": "בית יאחון, לבנון",
       "lat": 33.1582,
       "lon": 35.4212
      },
      {
       "name": "נבטיה אל-פוקא, לבנון",
       "lat": 33.3619,
       "lon": 35.4987
      }
     ]
    },
    {
     "id": "NORTH-12191541-04",
     "title": "פעילות כלי טיס בלתי מאויש ישראלי בשמי הדאחייה בביירות",
     "summary": "דווח על גיחות ותנועת כטב\"ם ישראלי מעל הפרבר הדרומי של הבירה הלבנונית.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T10:06:00+00:00",
     "last_update_at": "2026-12-19T10:06:00+00:00",
     "what_is_not_verified": "מטרת הגיחה ומשך הפעילות בשמי הפרבר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_ead82d707d366237",
       "url": "https://english.almanar.com.lb/article/164742/",
       "published_at": "2026-12-19T10:06:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12191541-05",
     "title": "היערכות חיזבאללה לעצרת מחאה המונית במרכז ביירות",
     "summary": "חיזבאללה וכוחות בעלי בריתו מקדמים הפגנת המונים בכיכר ריאד א-סולח כדי למחות על צעדי הממשל הלבנוני נגד פעילות הארגון ולהגן על מעמדו הפוליטי והחברתי.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-19T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-19T11:33:29+00:00",
     "last_update_at": "2026-12-19T11:33:29+00:00",
     "what_is_not_verified": "היקף ההשתתפות הצפוי ותוכן הנאום המלא שיישא מזכ\"ל הארגון",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_1ae50f7254e0c72d",
       "url": "https://english.almanar.com.lb/article/164767/",
       "published_at": "2026-12-19T11:33:29+00:00"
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
     "id": "NORTH-12191541-06",
     "title": "דרישת סוריה ונפאל לחקירה בינלאומית עצמאית בעקבות הרג פקחי או\"ם",
     "summary": "בכירי ממשל מסוריה ומנפאל תבעו מן הקהילה הבינלאומית ומישראל נטילת אחריות מלאה וחקירה בראשות האו\"ם לגבי ירי ארטילרי ישראלי שפגע בכוחות אונדו\"ף באזור החיץ בחרמון והביא למותם של ארבעה חיילים נפאלים.",
     "axis": "סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T14:19:41+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-18T14:19:41+00:00",
     "last_update_at": "2026-12-19T14:37:28+00:00",
     "what_is_not_verified": "ממצאי תחקיר צה\"ל הרשמיים בנוגע לנסיבות הירי",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1400254",
       "published_at": "2026-12-19T14:37:28+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/syria-nepal-push-independent-un-probe-israeli-fire-killed-four-peacekeepers",
       "published_at": "2026-12-19T13:46:29+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/19/nepal-syria-press-israel-for-accountability-over-peacekeepers-deaths?traffic_source=rss",
       "published_at": "2026-12-19T13:41:45+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/top-nepalese-diplomat-demands-full-accountability-for-deaths-of-4-un-peacekeepers-in-syria/4164609",
       "published_at": "2026-12-19T12:52:05+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/nepals-foreign-minister-calls-full-accountability-peacekeepers-killing",
       "published_at": "2026-12-19T12:45:06+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/19/nepal-syria-want-accountability-after-israeli-strike-killed-peacekeepers?traffic_source=rss",
       "published_at": "2026-12-19T12:27:30+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/deadly-israeli-attack-on-un-peacekeepers-in-syria-sets-dangerous-precedent-foreign-minister/4164593",
       "published_at": "2026-12-19T12:21:09+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383966651",
       "published_at": "2026-12-18T14:19:41+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      },
      {
       "name": "החרמון הסורי, סוריה",
       "lat": 33.4169,
       "lon": 35.8564
      }
     ]
    },
    {
     "id": "NORTH-12191541-07",
     "title": "הנחיות נשיא סוריה לשיקום כלכלי וטיפול בעוני בעקבות חזרת עקורים",
     "summary": "נשיא סוריה אחמד א-שרע הנחה את ממשלתו להתמקד בצמצום ממדי העוני, שיקום מוסדות המדינה והפסקת פתרונות זמניים במחנות אוהלים, על רקע חזרת מיליוני פליטים ועקורים לבתיהם.",
     "axis": "סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-17T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-19T14:50:40+00:00",
     "last_update_at": "2026-12-19T14:50:40+00:00",
     "what_is_not_verified": "מקורות המימון ליישום תוכניות הפיתוח ופינוי כלל מחנות האוהלים תוך שנה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/syrias-sharaa-calls-government-alleviate-poverty",
       "published_at": "2026-12-19T14:50:40+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    }
   ],
   "not_verified": [
    "סוג ואופי כלי הרכב שהותקף באזור ג'רמק-עישייה מול דיווחי האופנוע בא-דמשקיה",
    "מידת ההתקדמות והמסקנות של תחקירי צה\"ל בנוגע לפגיעה באנשי אונדו\"ף בחרמון הסורי",
    "לוח הזמנים המעשי של פריסת צבא לבנון במקומם של כוחות יוניפי\"ל הנסוגים"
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
     "actor": "ישראל",
     "declared": [
      "הסרת איומים על אזרחי המדינה ועל כוחות צה\"ל תוך שמירה על הסכם הפסקת האש בלבנון"
     ],
     "inferred": [
      "סיכול התבססות מחודשת של חיזבאללה סמוך לגבול ושימור חופש הפעולה המודיעיני וההתקפי באוויר",
      "בלימת לחצים בינלאומיים לנסיגה מאזור החיץ בסוריה"
     ],
     "forecast": [
      "המשך סיכולים ממוקדים של חוליות נעות בדרום לבנון ותגובות הגנתיות מדודות להאשמות בסוריה"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "הגנה על עצם קיומה של ההתנגדות ומאבק באמצעים עממיים ופוליטיים נגד צעדי הרשויות בלבנון הנתמכות בידי ארצות הברית",
      "דרישה לנסיגה ישראלית מלאה משטחי דרום לבנון"
     ],
     "inferred": [
      "בלימת יוזמות ממשלתיות להצרת צעדיו הצבאיים בביירות וסביבתה תוך שימור השפעתו הפוליטית",
      "התנגדות לשינוי מערך הכוחות הבינלאומי שעלול לחזק את פיקוח המדינה על גבולותיה"
     ],
     "forecast": [
      "החרפת גיוס ההמונים וההפגנות ברחובות ביירות לצד הימנעות מהסלמה צבאית רחבה וישירה עם צה\"ל"
     ]
    },
    {
     "actor": "סוריה (ההנהגה החדשה)",
     "declared": [
      "דרישה לאחריות מלאה של ישראל על הרג כוחות או\"ם ופתיחה בחקירה בינלאומית עצמאית",
      "שיקום כלכלי, עידוד ייצור, הורדת שיעורי האבטלה והפסקת המגורים במחנות אוהלים"
     ],
     "inferred": [
      "מינוף תקריות בינלאומיות כדי ללחוץ על ישראל לסגת מאזור החיץ ולהדק את הקשרים עם האו\"ם ומדינות האזור",
      "ביסוס לגיטימציה שלטונית פנימית וחיצונית לאחר הדחת משטר אסד"
     ],
     "forecast": [
      "המשך פעילות דיפלומטית במוסדות האו\"ם נגד נוכחות ישראל בדרום סוריה, תוך התמקדות בייצוב פנים-ארצי"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/19/nepal-syria-want-accountability-after-israeli-strike-killed-peacekeepers?traffic_source=rss",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/164767/",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/syria-nepal-push-independent-un-probe-israeli-fire-killed-four-peacekeepers",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/deadly-israeli-attack-on-un-peacekeepers-in-syria-sets-dangerous-precedent-foreign-minister/4164593",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/c65y1yde4ke1o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/un-security-council-backs-phased-unifil-exit-from-lebanon",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22095075",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1400254",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/nepals-foreign-minister-calls-full-accountability-peacekeepers-killing",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syrias-sharaa-calls-government-alleviate-poverty",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135514",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50576",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25861",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383966651",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hksdblqzqg",
     "accessed_at": "2026-12-19T15:41:26+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-19T00:46:11+00:00",
  "changes": {
   "NORTH-12191541-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "חזבאללה גינה את החלטת האו\"ם על יוניפי\"ל וטען שהיא מתעלמת מנוכחות צה\"ל",
    "score": 1.0
   },
   "NORTH-12191541-02": {
    "kind": "new"
   },
   "NORTH-12191541-03": {
    "kind": "new"
   },
   "NORTH-12191541-04": {
    "kind": "new"
   },
   "NORTH-12191541-05": {
    "kind": "possible",
    "prev": "מחאות וחסימות כבישים על ידי תומכי חזבאללה בביירות",
    "score": 0.633
   },
   "NORTH-12191541-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הגבלת ירי ארטילרי של צה\"ל בעקבות פגיעה בכוח אונדו\"ף בסוריה",
    "score": 1.0
   },
   "NORTH-12191541-07": {
    "kind": "new"
   }
  }
 }
};
