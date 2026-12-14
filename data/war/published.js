/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-13T1639__yemen-202612131639.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-13T16:39:45+00:00",
   "window": {
    "from": "2026-12-12T16:39:45+00:00",
    "to": "2026-12-13T16:39:45+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612131639"
   },
   "summary": "העימות בתימן מתרחב הן בחזיתות הקרקעיות הפנימיות והן בתקיפות חוצות גבול לעבר סעודיה. כוחות ממשלת תימן והקואליציה מתמודדים מול תנועת החות'ים, שפועלת במקביל בתקיפות כטב\"מים נגד כוחות הביטחון בעדן ומנסה לפגוע במטרות אסטרטגיות בריאד. במקביל, כוחות הקרקע הממשלתיים מדווחים על לחץ צבאי מוגבר בתעז מול תקיפות אוויריות מדווחות של הקואליציה בצפון תימן.",
   "fronts": [
    {
     "name": "חזית ריאד ועומק סעודיה",
     "status": "איומי שיגור כטב\"מים וטילים מצד החות'ים מול פעולות יירוט של מערכות ההגנה של הקואליציה"
    },
    {
     "name": "חזית מחוז תעז (סבר)",
     "status": "קרבות קרקעיים מוגברים וניסיונות התקדמות של כוחות הממשלה מול עמדות החות'ים"
    },
    {
     "name": "חזית עדן",
     "status": "הסלמה נקודתית בעקבות תקיפות כטב\"מים של החות'ים על מפקדת משמר החופים"
    },
    {
     "name": "חזית צדעא וצפון תימן",
     "status": "תקיפות אוויריות של הקואליציה הסעודית עם דיווחים חות'יים על עשרות נפגעים"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12131639-01",
     "title": "יירוט כטב\"ם חות'י ששוגר לעבר אזור ריאד",
     "summary": "מערכות ההגנה האווירית של הקואליציה בהובלת סעודיה יירטו והשמידו כלי טיס בלתי מאויש ששוגר על ידי החות'ים לעבר אזור ריאד.",
     "axis": "סעודיה - תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T05:30:37+00:00",
     "last_update_at": "2026-12-13T13:54:56+00:00",
     "what_is_not_verified": "אין אימות עצמאי להפלה מלבד הודעת דובר הקואליציה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/13/houthi-drone-downed-near-riyadh-as-fighting-in-yemens-taiz-intensifies?traffic_source=rss",
       "published_at": "2026-12-13T13:54:56+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-coalition-downs-houthi-drone-near-riyadh",
       "published_at": "2026-12-13T08:37:37+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-180",
       "published_at": "2026-12-13T07:59:24+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/drone-fired-houthis-towards-riyadh-intercepted-saudi-led-coalition-says",
       "published_at": "2026-12-13T05:30:37+00:00"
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
     "id": "YEMEN-12131639-02",
     "title": "התקפת כטב\"מים על מפקדת משמר החופים בעדן",
     "summary": "מתקפה באמצעות שלושה כטב\"מים מתאבדים פגעה במפקדת משמר החופים ברובע א-תוואהי בעדן, וכתוצאה ממנה נהרגו לפחות ארבעה או חמישה בני אדם ונפצעו נוספים.",
     "axis": "פנים-תימן (עדן)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T15:01:57+00:00",
     "last_update_at": "2026-12-13T04:14:05+00:00",
     "what_is_not_verified": "מספר ההרוגים המדויק (ארבעה לפי הרשויות המקומיות, חמישה לפי שר הפנים) וקיומם של שני נעדרים.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-government-forces-take-control-new-positions-taiz-report-says",
       "published_at": "2026-12-13T04:14:05+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemen-gov-says-four-killed-houthi-strike-aden-coastguards",
       "published_at": "2026-12-12T23:19:00+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemeni-authorities-say-four-killed-houthi-strike-aden-coastguards-after-arms",
       "published_at": "2026-12-12T22:30:24+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261212-new-houthi-strikes-in-saudi-arabia-following-attack-in-yemen",
       "published_at": "2026-12-12T21:59:37+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/four-killed-drone-attack-aden-protests-tel-aviv",
       "published_at": "2026-12-12T21:15:05+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/houthis-say-55-killed-in-prison-strike",
       "published_at": "2026-12-12T15:01:57+00:00"
      }
     ],
     "places": [
      {
       "name": "עדן, תימן",
       "lat": 12.7896,
       "lon": 45.0285
      }
     ]
    },
    {
     "id": "YEMEN-12131639-03",
     "title": "הסלמת הלחימה ותקיפות ממשלתיות על עמדות החות'ים בתעז",
     "summary": "קרבות עזים מתנהלים במחוז תעז, כאשר כוחות הממשלה טוענים לכיבוש עמדות חדשות בחזית סבר ולביצוע עשרות תקיפות נגד יעדי החות'ים.",
     "axis": "פנים-תימן (תעז)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T21:15:05+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T21:15:05+00:00",
     "last_update_at": "2026-12-13T13:54:56+00:00",
     "what_is_not_verified": "היקף ההתקדמות הקרקעית ומספר התקיפות המדויק שנטען על ידי כוחות הממשלה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/13/houthi-drone-downed-near-riyadh-as-fighting-in-yemens-taiz-intensifies?traffic_source=rss",
       "published_at": "2026-12-13T13:54:56+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-180",
       "published_at": "2026-12-13T07:59:24+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-government-forces-take-control-new-positions-taiz-report-says",
       "published_at": "2026-12-13T04:14:05+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/four-killed-drone-attack-aden-protests-tel-aviv",
       "published_at": "2026-12-12T21:15:05+00:00"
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
     "id": "YEMEN-12131639-04",
     "title": "טענות חות'יות לנפגעים מתקיפות אוויריות בצפון תימן",
     "summary": "החות'ים דיווחו על עשרות הרוגים ופצועים בתקיפות של הקואליציה הסעודית, ובכלל זה פגיעה במתקן מעצר בצדעא ופגיעה בבית מגורים במחוז צחר.",
     "axis": "סעודיה - תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T15:01:57+00:00",
     "last_update_at": "2026-12-13T08:37:37+00:00",
     "what_is_not_verified": "היקף הנפגעים המדויק ופגיעה ישירה במתקן כליאה לא אומתו על ידי מקור עצמאי.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-coalition-downs-houthi-drone-near-riyadh",
       "published_at": "2026-12-13T08:37:37+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemen-gov-says-four-killed-houthi-strike-aden-coastguards",
       "published_at": "2026-12-12T23:19:00+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/dozens-killed-saudi-strike-detention-facility-yemen-houthi-run-agency-says",
       "published_at": "2026-12-12T17:46:30+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/houthis-say-55-killed-in-prison-strike",
       "published_at": "2026-12-12T15:01:57+00:00"
      }
     ],
     "places": [
      {
       "name": "צדעא, תימן",
       "lat": 16.9409,
       "lon": 43.763
      }
     ]
    },
    {
     "id": "YEMEN-12131639-05",
     "title": "הצהרת החות'ים על תקיפות מרובות בעומק סעודיה",
     "summary": "תנועת החות'ים הודיעה כי שיגרה תקיפות לעבר מתקן גז בריאד, הרובע הפיננסי בבירה, נמל ג'דה ותחנת שאיבה של צינור הנפט מזרח-מערב.",
     "axis": "סעודיה - תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T21:59:37+00:00",
     "last_update_at": "2026-12-12T23:19:00+00:00",
     "what_is_not_verified": "עצם ביצוע התקיפות הללו והפגיעות הישירות הנטענות על ידי החות'ים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemen-gov-says-four-killed-houthi-strike-aden-coastguards",
       "published_at": "2026-12-12T23:19:00+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261212-new-houthi-strikes-in-saudi-arabia-following-attack-in-yemen",
       "published_at": "2026-12-12T21:59:37+00:00"
      }
     ],
     "places": [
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
     "id": "YEMEN-12131639-06",
     "title": "פגיעות במגדלים בריאד והתרעות טילים באירועי תרבות",
     "summary": "מאמר דעה מתאר פגיעה של החות'ים במגדל ממלכה בריאד שהביאה לפציעת 13 בני אדם, לצד פגיעה במגדל אל-פייסליה והפעלת אזעקות במהלך הופעה בפסטיבל עונת ריאד.",
     "axis": "סעודיה - תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T15:47:18+00:00",
     "last_update_at": "2026-12-13T15:47:18+00:00",
     "what_is_not_verified": "פרטי הפגיעות המדויקים, המועדים ונזקי השריפה במגדלים מבוססים על טור דעה בלבד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/commentisfree/2026/dec/13/houthi-strikes-saudi-arabia-grand-plans-future-jeopardy",
       "published_at": "2026-12-13T15:47:18+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, ערב הסעודית",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    }
   ],
   "not_verified": [
    "מספר ההרוגים המדויק במתקפה על משמר החופים בעדן (ארבעה או חמישה)",
    "מספר ההרוגים והפצועים בתקיפת מתקן הכליאה בצדעא (נטען בין 55 ל-57 הרוגים)",
    "טענות החות'ים לפגיעות ישירות במתקני גז, צינור נפט ונמל ג'דה בסעודיה",
    "הדיווח בטור הדעה על פגיעה ממשית במגדל ממלכה ובמגדל אל-פייסליה בריאד"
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
     "value": 3.3212,
     "unit": "ILS",
     "change_pct": 1.17,
     "source_id": "src_ecb",
     "as_of": "2026-12-11T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "תנועת החות'ים (אנצאר אללה)",
     "declared": [
      "תגובה ונקמה על יירוט כלי שיט להברחת אמצעי לחימה על ידי משמר החופים בעדן",
      "פגיעה בתשתיות אנרגיה, תחבורה ומרכזים פיננסיים בעומק סעודיה"
     ],
     "inferred": [
      "הרתעת כוחות הביטחון התימניים מסיכול נתיבי אספקה ימיים",
      "הפעלת לחץ כלכלי ומורלי על סעודיה כדי לערער את היציבות בבירתה"
     ],
     "forecast": [
      "המשך ניסיונות שיגור כטב\"מים לעבר יעדים בסעודיה ולעבר מוסדות ממשלתיים בדרום תימן"
     ]
    },
    {
     "actor": "הקואליציה בהובלת סעודיה וממשלת תימן",
     "declared": [
      "הגנה על המרחב האווירי של סעודיה ויירוט כלי טיס עוינים",
      "בלימת הברחות אמצעי לחימה והגנה על נתיבי השיט הבינלאומיים",
      "השגת שליטה בעמדות מפתח במחוז תעז"
     ],
     "inferred": [
      "שחיקת היכולות הצבאיות והאוויריות של החות'ים באמצעות הפצצות ממוקדות בצפון תימן",
      "אבטחת נמל עדן ומוקדי השלטון הדרומיים מפני תקיפות כטב\"מים"
     ],
     "forecast": [
      "המשך הפעלת מאמצי הגנה אווירית אינטנסיביים בריאד והחרפת הקרבות הקרקעיים סביב תעז"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/13/houthi-drone-downed-near-riyadh-as-fighting-in-yemens-taiz-intensifies?traffic_source=rss",
     "accessed_at": "2026-12-13T16:39:45+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/dozens-killed-saudi-strike-detention-facility-yemen-houthi-run-agency-says",
     "accessed_at": "2026-12-13T16:39:45+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261212-new-houthi-strikes-in-saudi-arabia-following-attack-in-yemen",
     "accessed_at": "2026-12-13T16:39:45+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/commentisfree/2026/dec/13/houthi-strikes-saudi-arabia-grand-plans-future-jeopardy",
     "accessed_at": "2026-12-13T16:39:45+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-government-forces-take-control-new-positions-taiz-report-says",
     "accessed_at": "2026-12-13T16:39:45+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/yemen-gov-says-four-killed-houthi-strike-aden-coastguards",
     "accessed_at": "2026-12-13T16:39:45+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-13T03:42:04+00:00",
  "changes": {
   "YEMEN-12131639-01": {
    "kind": "new"
   },
   "YEMEN-12131639-02": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "מתקפת כטבמים חותית על מפקדת משמר החופים בעדן",
    "score": 1.0
   },
   "YEMEN-12131639-03": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "הסלמת הלחימה והמצור במחוז תעז",
    "score": 1.0
   },
   "YEMEN-12131639-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תפיסת כלי שיט להברחת אמצעי לחימה על ידי משמר החופים של תימן",
    "score": 1.0
   },
   "YEMEN-12131639-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות חותיות על יעדי תשתית ואנרגיה ברחבי סעודיה",
    "score": 1.0
   },
   "YEMEN-12131639-06": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-14T0040__iran-202612140040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-14T00:40:24+00:00",
   "window": {
    "from": "2026-12-13T00:40:24+00:00",
    "to": "2026-12-14T00:40:24+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612140040"
   },
   "summary": "העימות הצבאי והכלכלי בין איראן לבין ארצות הברית וישראל מחריף במרחב הימי והאווירי במפרץ. טהראן מדווחת על יירוט כטב\"מים אמריקאיים ותקריות מוקשים במצר הורמוז תחת מצור ימי וסנקציות, בעוד ארה\"ב מכחישה את הטענות על פגיעה בספנות. במקביל, הנהגת ישראל החדשה נערכת לאפשרות של מתקפה מול איראן ומתאמת עמדות עם הממשל האמריקאי.",
   "fronts": [
    {
     "name": "המפרץ הפרסי ומצר הורמוז",
     "status": "מתיחות ימית ואווירית סביב נתיבי השיט, טענות לפגיעה במכליות ויירוט כטב\"מים אמריקאיים"
    },
    {
     "name": "החזית המדינית-ביטחונית ישראל-ארה\"ב מול איראן",
     "status": "תיאום צבאי ומדיני לקראת פגישת טראמפ ואיזנקוט, והיערכות בישראל לתקיפה אפשרית"
    },
    {
     "name": "החזית הכלכלית והמצור הימי",
     "status": "לחץ סנקציות ומצור ימי אמריקאי על יצוא נפט איראני, ומאמצי טהראן לעקוף את המצור בשווקים חדשים"
    }
   ],
   "events": [
    {
     "id": "IRAN-12140040-01",
     "title": "טענות סותרות על פגיעת מוקשים ימיים במכליות נפט במצר הורמוז",
     "summary": "משמרות המהפכה טענו כי חמש מכליות נפט נפגעו ממוקשים ימיים ועלו באש במצר הורמוז. פיקוד המרכז של צבא ארצות הברית הכחיש את הטענות באופן גורף והצהיר כי הנתיבים הבינלאומיים פונו ממוקשים ונותרו פנויים.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T17:37:45+00:00",
     "last_update_at": "2026-12-13T22:44:42+00:00",
     "what_is_not_verified": "האם מכליות נפט אכן נפגעו ממוקשים ימיים במצר הורמוז, לאור ההכחשה האמריקאית המוחלטת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "fh_3d7fac6ebab0b600",
       "url": "https://www.iranintl.com/en/202612135631",
       "published_at": "2026-12-13T22:44:42+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_3d7fac6ebab0b600",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-centcom-refutes-irgc-claims-five-tankers-hit-naval-mines-hormuz-today",
       "published_at": "2026-12-13T20:25:35+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_ad52234d05a2fa62",
       "url": "https://en.irna.ir/news/86348938/Two-more-oil-tankers-on-fire-after-striking-mines-in-Strait-of",
       "published_at": "2026-12-13T17:37:45+00:00"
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
     "id": "IRAN-12140040-02",
     "title": "טענת איראן להפלת וללכידת כלי טיס בלתי מאוישים של ארה\"ב מדרום לאי קשם",
     "summary": "חיל האוויר והחלל של משמרות המהפכה טען כי יירט כטב\"ם אמריקאי מדגם MQ-1 ER וכן השתלט באמצעות לוחמה אלקטרונית על כטב\"ם אמריקאי מדגם MQM-170 והנחית אותו שלם.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T17:54:05+00:00",
     "last_update_at": "2026-12-13T19:17:14+00:00",
     "what_is_not_verified": "אין אישור ממקורות אמריקאיים או בלתי תלויים על אובדן, הפלה או לכידה של כלי טיס אלה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_f786368825b60b10",
       "url": "https://en.irna.ir/news/86348989/IRGC-says-it-shoots-down-21st-US-MQ-1-drone-south-of-Qeshm-Island",
       "published_at": "2026-12-13T19:17:14+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_82562607400aed60",
       "url": "https://en.irna.ir/news/86348972/IRGC-says-it-captures-another-US-MQM-170-drone-intact",
       "published_at": "2026-12-13T18:36:52+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_f786368825b60b10",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irgc-says-it-captured-intact-us-drone-south-qeshm-island",
       "published_at": "2026-12-13T17:54:05+00:00"
      }
     ],
     "places": [
      {
       "name": "האי קשם, איראן",
       "lat": 26.7687,
       "lon": 55.8477
      }
     ]
    },
    {
     "id": "IRAN-12140040-03",
     "title": "איום איראני בתגובה על טיסות כטב\"מים אמריקאיים מבסיס בירדן",
     "summary": "סוכנות הידיעות תסנים פרסמה הודעה המאיימת בתגובה על הפרת המרחב האווירי בידי כטב\"ם אמריקאי שלטענתה המריא מבסיס מואפק א-סלטי בירדן והושמד מדרום לבושהר.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T15:49:14+00:00",
     "last_update_at": "2026-12-13T15:49:14+00:00",
     "what_is_not_verified": "נתיב הטיסה המדויק של הכטב\"ם והשמדתו מדרום לבושהר לא אומתו באופן בלתי תלוי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135219",
       "published_at": "2026-12-13T15:49:14+00:00"
      }
     ],
     "places": [
      {
       "name": "בסיס חיל האוויר מוופק א-סלטי, ירדן",
       "lat": 31.8205,
       "lon": 36.7794
      },
      {
       "name": "בושהר, איראן",
       "lat": 28.9311,
       "lon": 50.8458
      }
     ]
    },
    {
     "id": "IRAN-12140040-04",
     "title": "יירוט מטרה אווירית חשודה בדרום סוריה שמיוחסת לשיגור מאיראן",
     "summary": "בישראל העריכו כי כלי טיס בלתי מאויש שיורט בדרום סוריה שוגר משטח איראן לעבר מטרות ישראליות, בעוד סוכנות ידיעות איראנית הכחישה את השיגור.",
     "axis": "איראן - ישראל",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T19:20:31+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T19:20:31+00:00",
     "last_update_at": "2026-12-13T19:20:31+00:00",
     "what_is_not_verified": "מקור השיגור של הכטב\"ם שיורט בדרום סוריה ויעדו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h1j8rv2lqx",
       "published_at": "2026-12-13T19:20:31+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12140040-05",
     "title": "הארכת מצב מיוחד בעורף בישראל עקב מתיחות מול איראן ולבנון",
     "summary": "ממשלת ישראל התבקשה להאריך את המצב המיוחד בעורף על רקע הערכה לקיומה של סבירות גבוהה להתקפה בשל אי-הוודאות הביטחונית מול איראן ולבנון.",
     "axis": "איראן - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T19:43:13+00:00",
     "last_update_at": "2026-12-13T19:43:13+00:00",
     "what_is_not_verified": "עיתוי והיקף המתקפה הצפויה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hyzm4002eme",
       "published_at": "2026-12-13T19:43:13+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12140040-06",
     "title": "פגישה מתוכננת בין נשיא ארה\"ב טראמפ לראש ממשלת ישראל איזנקוט",
     "summary": "נשיא ארצות הברית דונלד טראמפ וראש ממשלת ישראל החדש גדי איזנקוט צפויים להיפגש במאר-א-לאגו בפלורידה כדי לדון בין היתר במלחמה באיראן.",
     "axis": "ישראל - ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T21:07:59+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T21:07:59+00:00",
     "last_update_at": "2026-12-14T00:05:57+00:00",
     "what_is_not_verified": "המועד המדויק והתוצאות של הפגישה המתוכננת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/14/trump-to-host-israeli-prime-minister-gadi-eisenkot-at-mar-a-lago-next-week?traffic_source=rss",
       "published_at": "2026-12-14T00:05:57+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-eisenkot-meet-us-next-week",
       "published_at": "2026-12-13T22:00:22+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261213-israel-s-eisenkot-expected-to-meet-trump-in-florida-later-this-month",
       "published_at": "2026-12-13T21:07:59+00:00"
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
     "id": "IRAN-12140040-07",
     "title": "סנקציות איראניות על אזרחי אזרבייג'ן עקב טענות לשיתוף פעולה עם ישראל",
     "summary": "איראן הטילה איסור כניסה על מספר אזרחים מאזרבייג'ן, בטענה למעורבות בהסתה, הפצת מידע כוזב ופעילויות עוינות כולל שיתוף פעולה עם ישראל.",
     "axis": "איראן - ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T19:33:54+00:00",
     "last_update_at": "2026-12-13T19:33:54+00:00",
     "what_is_not_verified": "זהות האזרחים האזרים והראיות לשיתוף פעולה עם ישראל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_fb3aebef4d0283eb",
       "url": "https://en.irna.ir/news/86348995/Iran-bans-entry-of-Azerbaijani-nationals-linked-to-anti-Iran",
       "published_at": "2026-12-13T19:33:54+00:00"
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
     "id": "IRAN-12140040-08",
     "title": "מינוי ניצן אלון לראש המועצה לביטחון לאומי בישראל",
     "summary": "ראש ממשלת ישראל גדי איזנקוט מינה את האלוף במילואים ניצן אלון, שהוביל בעבר את פרויקט המאבק באיום האיראני, לראש המל\"ל הבא.",
     "axis": "איראן - ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T16:55:56+00:00",
     "last_update_at": "2026-12-13T19:01:29+00:00",
     "what_is_not_verified": "מועד כניסתו הרשמי לתפקיד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/politics/article/22057626",
       "published_at": "2026-12-13T19:01:29+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/byaear3lmx",
       "published_at": "2026-12-13T16:55:56+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12140040-09",
     "title": "התבטאויות שר החוץ האיראני נגד כניעה לסנקציות ולמצור האמריקאי",
     "summary": "שר החוץ האיראני עבאס עראקצ'י הצהיר במהלך ביקורו בלוב כי ארצו לא תיכנע לעולם ללחץ כלכלי, סנקציות או מצור ימי מצד ארצות הברית, וטען שאין פתרון צבאי לסכסוך.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T15:03:31+00:00",
     "last_update_at": "2026-12-14T00:00:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_2d6583040d92f16f",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/14/iran-war-live-araghchi-urges-talks-houthis-fire-four-missiles-at-marib?traffic_source=rss",
       "published_at": "2026-12-14T00:00:00+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_2d6583040d92f16f",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/araghchi-says-iran-wants-expand-relations-libya",
       "published_at": "2026-12-13T19:19:08+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_2d6583040d92f16f",
       "url": "https://en.irna.ir/news/86348812/FM-Araghchi-Iran-will-never-yield-to-US-economic-pressure",
       "published_at": "2026-12-13T15:03:31+00:00"
      }
     ],
     "places": [
      {
       "name": "טריפולי, לוב",
       "lat": 32.8967,
       "lon": 13.1778
      }
     ]
    }
   ],
   "not_verified": [
    "טענת משמרות המהפכה כי חמש מכליות נפט נפגעו ממוקשים ימיים במצר הורמוז (הוכחשה לחלוטין על ידי פיקוד המרכז האמריקאי)",
    "טענת איראן בדבר הפלת כטב\"ם אמריקאי MQ-1 ER ולכידת MQM-170 מדרום לאי קשם",
    "טענת איראן בדבר השמדת כטב\"ם אמריקאי מדגם MQ-9 שהמריא מירדן מדרום לבושהר",
    "הערכת גורמי הביטחון בישראל כי כלי הטיס הבלתי מאויש שיורט בדרום סוריה שוגר מאיראן"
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
     "value": 3.3212,
     "unit": "ILS",
     "change_pct": 1.17,
     "source_id": "src_ecb",
     "as_of": "2026-12-11T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "אי-כניעה ללחץ כלכלי, למצור ימי או לסנקציות של ארצות הברית",
      "הפעלת זכות להגנה עצמית ותגובה מידתית נגד פעולות של צבא ארצות הברית",
      "קביעה כי אין פתרון צבאי למחלוקות"
     ],
     "inferred": [
      "שיבוש חופש השיט הבינלאומי במצר הורמוז כדי לייקר את מחירי האנרגיה ולהפעיל לחץ על המערב",
      "פיתוח קשרים דיפלומטיים ומסחריים חלופיים באפריקה להקלת השפעת המצור"
     ],
     "forecast": [
      "המשך שימוש בלוחמה אלקטרונית ויירוט כלי טיס בלתי מאוישים באזור המפרץ במקביל להכחשת פגיעות יזומות"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "שמירה על נתיבי שיט בינלאומיים פתוחים ובטוחים ממוקשים במצר הורמוז"
     ],
     "inferred": [
      "הידוק המצור הימי והלחץ הכלכלי כדי לצמצם את הכנסות הנפט של איראן מבלי להיגרר לעימות צבאי כולל",
      "המשך פעילות איסוף מודיעין אווירי סביב המרחב האיראני"
     ],
     "forecast": [
      "המשך אכיפת המצור הימי ותקיפות מוגבלות תוך ניסיון למנוע הידרדרות למלחמה אזורית כוללת"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "התנגדות להקמת מדינה פלסטינית בעת הנוכחית ומאבק בחמאס, חזבאללה ואיראן"
     ],
     "inferred": [
      "שמירה על מוכנות גבוהה בעורף מפני תגובה צבאית איראנית ישירה או עקיפה",
      "תיאום הדוק עם ממשל ארה\"ב להגברת הלחץ או לפעולה נגד המשטר בטהראן"
     ],
     "forecast": [
      "חיזוק שיתוף הפעולה האסטרטגי עם הממשל בוושינגטון סביב המערכה נגד איראן לאחר חילופי השלטון בישראל"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/14/iran-war-live-araghchi-urges-talks-houthis-fire-four-missiles-at-marib?traffic_source=rss",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261213-israel-s-eisenkot-expected-to-meet-trump-in-florida-later-this-month",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612135631",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86348812/FM-Araghchi-Iran-will-never-yield-to-US-economic-pressure",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/politics/article/22057626",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/araghchi-says-iran-wants-expand-relations-libya",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135219",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/byaear3lmx",
     "accessed_at": "2026-12-14T00:40:24+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-13T10:17:22+00:00",
  "changes": {
   "IRAN-12140040-01": {
    "kind": "new"
   },
   "IRAN-12140040-02": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "הפלת כלי טיס בלתי מאויש אמריקני בידי משמרות המהפכה",
    "score": 0.65
   },
   "IRAN-12140040-03": {
    "kind": "new"
   },
   "IRAN-12140040-04": {
    "kind": "new"
   },
   "IRAN-12140040-05": {
    "kind": "new"
   },
   "IRAN-12140040-06": {
    "kind": "possible",
    "prev": "הצבת הפלת המשטר באיראן כיעד מרכזי של ממשלת ישראל",
    "score": 0.467
   },
   "IRAN-12140040-07": {
    "kind": "new"
   },
   "IRAN-12140040-08": {
    "kind": "new"
   },
   "IRAN-12140040-09": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-13T1637__ukraine-202612131637.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-13T16:37:27+00:00",
   "window": {
    "from": "2026-12-12T16:37:27+00:00",
    "to": "2026-12-13T16:37:27+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612131637"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה מתאפיינת בגל תקיפות רוסי מתמשך נגד מתקני אנרגיה, תחנות כוח ותשתיות אזרחיות ברחבי אוקראינה במטרה להוביל לעלטה ופגיעה באספקת החימום. במקביל, כוחות אוקראינה מפעילים רחפנים מתקדמים לפגיעה בצירי תנועה ולוגיסטיקה עמוק בעורף הרוסי, וכן גובר הלחץ המדיני של ארצות הברית לקדם משא ומתן לסיום המלחמה בהקדם.",
   "fronts": [
    {
     "name": "חזית הדרום (זפוריז'יה וחרסון)",
     "status": "תקיפות אוויריות רוסיות על מוסדות בריאות ותחנות אנרגיה; פעילות רחפנים אוקראינית נגד צירי אספקה"
    },
    {
     "name": "חזית מזרח רוסיה והגבול (בלגורוד, בריאנסק וקורסק)",
     "status": "חילופי אש ותקיפות כטב\"מים דו-צדדיות עם נפגעים בצד הרוסי"
    },
    {
     "name": "חזית הים השחור",
     "status": "תקיפות רוסיות על ספינות משא ויעדים ימיים ליד אודסה"
    },
    {
     "name": "חזית המזרח (קופיאנסק ודונצק)",
     "status": "פעילות מבצעית של יחידות המשמר הלאומי האוקראיני ושימוש נרחב ברחפנים כבדים"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12131637-01",
     "title": "תקיפה רוסית נרחבת על מוסד רפואי בעיר זפוריז'יה",
     "summary": "מתקפה רוסית פגעה במתחם של מתקן רפואי ברובע שבצ'נקיבסקי בעיר, גרמה לנזק במבנה ובחלונות ופצעה חמישה בני אדם.",
     "axis": "זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T15:41:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T15:41:00+00:00",
     "last_update_at": "2026-12-13T16:12:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_3cfaa5fdf03bae55",
       "url": "https://www.ukrinform.net/rubric-ato/4194844-russian-strike-on-medical-facility-in-zaporizhzhia-injures-five.html",
       "published_at": "2026-12-13T16:12:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_3cfaa5fdf03bae55",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/13/8067566/",
       "published_at": "2026-12-13T15:41:00+00:00"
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
     "id": "UKRAINE-12131637-02",
     "title": "פגיעות רוסיות בתשתיות קריטיות ואנרגיה בשישה מחוזות ובחרסון",
     "summary": "הפצצות רוסיות בלילה השביתו את החימום המרכזי לכ-26 אלף תושבים בעקבות פגיעה בתחנת כוח תרמית בחרסון, וגרמו לנזק לתשתיות קריטיות בשישה מחוזות שונים.",
     "axis": "עורף אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T09:50:55+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T09:50:55+00:00",
     "last_update_at": "2026-12-13T15:25:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_1ca2b0e185e91f3e",
       "url": "https://www.ukrinform.net/rubric-ato/4194832-russian-strike-on-kherson-chp-plant-leaves-around-26000-residents-without-heating.html",
       "published_at": "2026-12-13T15:25:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_1ca2b0e185e91f3e",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/13/8067556/",
       "published_at": "2026-12-13T14:00:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_6a4f6873fecba332",
       "url": "https://kyivindependent.com/ukraine-faces-widespread-power-outages-as-russia-continues-targeting-energy-infrastructure/",
       "published_at": "2026-12-13T09:50:55+00:00"
      }
     ],
     "places": [
      {
       "name": "חרסון, אוקראינה",
       "lat": 46.6401,
       "lon": 32.6144
      },
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-12131637-03",
     "title": "פגיעה אוקראינית ברכב אספקה רוסי במריופול בעומק העורף",
     "summary": "רחפן קרב אוקראיני מסוג תצפית גוף ראשון תקף והשמיד משאית מטען לוגיסטית רוסית בכביש המהיר ליד מריופול, במרחק של כ-130 קילומטרים מקו החזית.",
     "axis": "דרום אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T16:40:54+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T16:40:54+00:00",
     "last_update_at": "2026-12-13T15:48:21+00:00",
     "what_is_not_verified": "הטווח המדויק ופרטי המערכות הטכנולוגיות ששימשו להפעלת הרחפן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50441",
       "published_at": "2026-12-13T15:48:21+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135218",
       "published_at": "2026-12-13T14:45:20+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50418",
       "published_at": "2026-12-12T16:40:54+00:00"
      }
     ],
     "places": [
      {
       "name": "מריופול, אוקראינה",
       "lat": 47.0958,
       "lon": 37.55
      }
     ]
    },
    {
     "id": "UKRAINE-12131637-04",
     "title": "פגיעת תקיפה אוקראינית בוולוייקי שבמחוז בלגורוד",
     "summary": "מתקפה אוקראינית פצעה 16 בני אדם, בהם חמישה ילדים, ביישוב ולויקי הממוקם בשטח רוסיה סמוך לגבול.",
     "axis": "גבול רוסיה-אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T08:41:49+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T08:41:49+00:00",
     "last_update_at": "2026-12-13T08:41:49+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2234209",
       "published_at": "2026-12-13T08:41:49+00:00"
      }
     ],
     "places": [
      {
       "name": "ולוייקי, רוסיה",
       "lat": 50.2113,
       "lon": 38.1002
      }
     ]
    },
    {
     "id": "UKRAINE-12131637-05",
     "title": "טענות רוסיות לפגיעה בספינות משא, מפעל תעשייתי ותחנות כוח באוקראינה",
     "summary": "הצבא הרוסי דיווח כי פגע בשלוש אוניות משא שהובילו אמצעי לחימה באודסה ובים השחור, במתקן תעשייתי ברבנופוליה ובשתי תחנות חלוקת חשמל במחוזות ז'יטומיר וצ'רניהיב.",
     "axis": "מערב ודרום אוקראינה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T08:25:23+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T08:25:23+00:00",
     "last_update_at": "2026-12-13T08:26:46+00:00",
     "what_is_not_verified": "אין אימות עצמאי לדיווחים של הצבא הרוסי על היקף הפגיעות בספינות או במפעלים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2234197",
       "published_at": "2026-12-13T08:26:46+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2234195",
       "published_at": "2026-12-13T08:26:09+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2234193",
       "published_at": "2026-12-13T08:25:23+00:00"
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
     "id": "UKRAINE-12131637-06",
     "title": "שיחה מתוחה בין נשיא ארצות הברית לנשיא אוקראינה סביב קידום הסכם",
     "summary": "נשיא ארצות הברית דונלד טראמפ קיים שיחת טלפון קשה עם נשיא אוקראינה ודרש ממנו להגיע להסכם לסיום המלחמה ואף לנסוע למוסקבה לפגישה עם פוטין, תוך הפעלת לחץ מדיני.",
     "axis": "מדיני ודיפלומטי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T17:35:20+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T17:35:20+00:00",
     "last_update_at": "2026-12-13T08:52:45+00:00",
     "what_is_not_verified": "פרטי הטונים המדויקים בשיחה שצוטטו בעיתונות המערבית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/trump-claims-putin-wants-peace-deal-more-than-zelensky-despite-moscow-rejecting-ceasefire/",
       "published_at": "2026-12-13T08:52:45+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/13/ukraine-war-briefing-putin-to-join-g20-via-video-call-trump-says-as-zelenskyy-slams-kyivs-absence",
       "published_at": "2026-12-13T03:20:49+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/us-news/2026/dec/12/trump-zelenskyy-phone-call-ukraine-russia",
       "published_at": "2026-12-12T20:15:54+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50420",
       "published_at": "2026-12-12T17:35:20+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12131637-07",
     "title": "התרעה פולנית בנוגע לחימוש גרעיני ועיבוי כוחות רוסיים בקלינינגרד",
     "summary": "שר החוץ הפולני הזהיר כי נוכחות נשק גרעיני טקטי רוסי במובלעת קלינינגרד מסכנת את בירות אירופה, בעקבות הוראת נשיא רוסיה לחזק את המערך הצבאי באזור זה.",
     "axis": "הזירה האזורית והבלטית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T16:10:07+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T16:10:07+00:00",
     "last_update_at": "2026-12-12T16:37:27+00:00",
     "what_is_not_verified": "כמות טיסות התובלה הצבאיות בפועל לקלינינגרד",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50416",
       "published_at": "2026-12-12T16:10:07+00:00"
      }
     ],
     "places": [
      {
       "name": "קלינינגרד, רוסיה",
       "lat": 54.7046,
       "lon": 20.4566
      }
     ]
    },
    {
     "id": "UKRAINE-12131637-08",
     "title": "איתור שרידי כלי טיס ימי עם כיתוב קירילי בחופי יוון",
     "summary": "שרידים הנראים ככנף של רחפן ימי עם כיתוב קירילי אותרו על חוף באי מיקונוס ביוון ונלקחו לבדיקת הצבא היווני לקביעת מקורם.",
     "axis": "הים התיכון והזירה הימית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T15:18:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T15:18:00+00:00",
     "last_update_at": "2026-12-13T15:18:00+00:00",
     "what_is_not_verified": "שיוך הכלי לצבא רוסיה או לצבא אוקראינה טרם נקבע רשמית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/13/8067564/",
       "published_at": "2026-12-13T15:18:00+00:00"
      }
     ],
     "places": [
      {
       "name": "מיקונוס, יוון",
       "lat": 37.4514,
       "lon": 25.3923
      }
     ]
    }
   ],
   "not_verified": [
    "הדיווחים של הצבא הרוסי על פגיעה מדויקת בשלוש ספינות משא המכילות נשק באודסה",
    "מידת המעורבות והמקור של שברי הרחפן שאותרו באי מיקונוס ביוון",
    "הטענה לפיה טיל הסארמט הרוסי נכנס כבר לשירות מבצעי פעיל בפועל",
    "היקף טיסות התובלה הצבאית לקלינינגרד שנטען בדיווחי מודיעין גלוי"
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
     "value": 1.082,
     "unit": "USD",
     "change_pct": -0.32,
     "source_id": "src_ecb",
     "as_of": "2026-12-11T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "הגנה על מרחב האנרגיה ומניעת עלטה באמצעות קבלת טילי הגנה אווירית מתקדמים",
      "קבלת ערבויות ביטחון בינלאומיות אמינות או הצטרפות מלאה לברית נאט\"ו"
     ],
     "inferred": [
      "פגיעה שיטתית בצירי אספקה יבשתיים לקראת שיבוש הלוגיסטיקה של צבא רוסיה בחצי האי קרים",
      "התנגדות לוויתורים מדיניים חדים מול מוסקבה חרף לחצים מצד הממשל האמריקאי"
     ],
     "forecast": [
      "המשך הסתמכות גוברת על רחפנים לטווחים ארוכים ופעולות הגנה מקומיות בחזיתות השונות"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "שלילת האפשרות להצטרפות אוקראינה לנאט\"ו כקו אדום ביטחוני",
      "חיזוק הנוכחות הצבאית בקלינינגרד כדי למנוע מצור או ניסיון סיפוח"
     ],
     "inferred": [
      "הפעלת לחץ אזרחי כבד על אוקראינה בעונת החורף על ידי השבתת רשת החשמל והחימום",
      "השתלבות מחודשת בבמות בינלאומיות תוך מינוף עמדת הממשל האמריקאי החדש"
     ],
     "forecast": [
      "העמקת הפגיעה במערכות חשמל וגרירת הדיונים הדיפלומטיים לשיפור עמדות בשטח"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "סיום המלחמה באופן מיידי ועצירת מעגל ההרוגים החודשי",
      "קריאה להנהגת אוקראינה להגיע להסכם חתום מול מוסקבה"
     ],
     "inferred": [
      "הפעלת מנופי לחץ כבדים כולל איום בעצירת מערכות הגנה כדי לאלץ משא ומתן מזורז",
      "שאיפה לסגירת ההסכם עד תחילת ינואר בטרם חילופי כוחות פוליטיים פנימיים"
     ],
     "forecast": [
      "הגברת החיכוך המדיני מול קייב ואירופה במטרה לכפות פשרה דיפלומטית מהירה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/us-news/2026/dec/12/trump-zelenskyy-phone-call-ukraine-russia",
     "accessed_at": "2026-12-13T16:37:27+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/trump-claims-putin-wants-peace-deal-more-than-zelensky-despite-moscow-rejecting-ceasefire/",
     "accessed_at": "2026-12-13T16:37:27+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/13/8067564/",
     "accessed_at": "2026-12-13T16:37:27+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/defense/2234193",
     "accessed_at": "2026-12-13T16:37:27+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135218",
     "accessed_at": "2026-12-13T16:37:27+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50416",
     "accessed_at": "2026-12-13T16:37:27+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4194832-russian-strike-on-kherson-chp-plant-leaves-around-26000-residents-without-heating.html",
     "accessed_at": "2026-12-13T16:37:27+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-13T03:40:39+00:00",
  "changes": {
   "UKRAINE-12131637-01": {
    "kind": "new"
   },
   "UKRAINE-12131637-02": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "הסלמת התקיפות הרוסיות בחרסון בעקבות הפסקת האש באולשקי",
    "score": 0.817
   },
   "UKRAINE-12131637-03": {
    "kind": "new"
   },
   "UKRAINE-12131637-04": {
    "kind": "possible",
    "prev": "פגיעת כטב\"ם אוקראיני באזור ולויקי במחוז בלגורוד",
    "score": 0.467
   },
   "UKRAINE-12131637-05": {
    "kind": "possible",
    "prev": "התנגדות פולין והונגריה לקידום משא ומתן חקלאי להצטרפות אוקראינה לאיחוד האירופי",
    "score": 0.467
   },
   "UKRAINE-12131637-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "שיחת טלפון מתוחה בין טראמפ לזלנסקי ודרישה למשא ומתן במוסקבה",
    "score": 1.0
   },
   "UKRAINE-12131637-07": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "תגבור צבאי רוסי במובלעת קלינינגרד וחשש מנשק גרעיני",
    "score": 1.0
   },
   "UKRAINE-12131637-08": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-13T1642__north-202612131642.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-13T16:42:36+00:00",
   "window": {
    "from": "2026-12-12T16:42:36+00:00",
    "to": "2026-12-13T16:42:36+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612131642"
   },
   "summary": "בגזרה הצפונית נמשכת נוכחות צבאית ישראלית קרקעית בעומק דרום לבנון לצד פיצוץ תשתיות, בזמן שמפקדים בשטח מתריעים מפני קריסת הרגיעה ומערכת הביטחון עורכת תרגילי מוכנות. במקביל, הממשל בלבנון מתמודד עם מחאות נרחבות של תומכי חיזבאללה הדוחים דרישות לפירוק נשקם על רקע מגעים ליוזמה בינלאומית בהובלת ארצות הברית. בסוריה, הרשויות פועלות צבאית מול תאי דאעש בצפון המדינה, מסרבות להכיר בחובות כספיים כלפי איראן, ומתמודדות עם מתיחות ופעילות ביטחונית ישראלית בגבול הדרומי.",
   "fronts": [
    {
     "name": "דרום לבנון",
     "status": "רגיעה שברירית מלווה בפעולות הנדסיות, פשיטות, תקיפות ישראליות יומיומיות ותרגילים צבאיים"
    },
    {
     "name": "פנים לבנון",
     "status": "מתיחות פנימית גוברת ומחאות רחוב של תומכי חיזבאללה נגד כוונת הממשלה לפרק את הנשק"
    },
    {
     "name": "דרום סוריה וגבול ישראל",
     "status": "נוכחות ישראלית באזור ביטחון, חיכוך מול חוליות חמושות ומבצעים לסיכול הברחות נשק"
    },
    {
     "name": "צפון סוריה (חלב)",
     "status": "פעילות ביטחונית סורית ממוקדת ועימותים מול תאי ארגון דאעש"
    }
   ],
   "events": [
    {
     "id": "NORTH-12131642-01",
     "title": "חשיפת רשת להברחת אמצעי לחימה מסוריה לישראל בה מעורבים חיילים",
     "summary": "כוחות הביטחון הישראליים, כולל שב\"כ וימ\"מ, עצרו חיילי צה\"ל בסדיר, בקבע ובמילואים ואזרחים סורים בחשד להברחת טילי RPG, מטענים וכלי נשק מסוריה לתוך שטח ישראל.",
     "axis": "סוריה - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T09:27:43+00:00",
     "last_update_at": "2026-12-13T15:48:44+00:00",
     "what_is_not_verified": "לא מאומת היקף מעורבותם של כל החשודים והאם אמצעי הלחימה שימשו למעשי רצח כפי שנטען על ידי המשטרה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/crime/article/22048291",
       "published_at": "2026-12-13T15:48:44+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95339",
       "published_at": "2026-12-13T09:35:17+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/b1n6sciemx",
       "published_at": "2026-12-13T09:28:19+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383965723",
       "published_at": "2026-12-13T09:27:43+00:00"
      }
     ],
     "places": [
      {
       "name": "חדר, סוריה",
       "lat": 35.9644,
       "lon": 37.0424
      },
      {
       "name": "פקיעין, ישראל",
       "lat": 32.9772,
       "lon": 35.334
      }
     ]
    },
    {
     "id": "NORTH-12131642-02",
     "title": "היתקלות כוחות ביטחון סוריים עם חוליית דאעש בחלב",
     "summary": "איש כוחות הביטחון המיוחדים של סוריה נהרג במהלך פעילות משותפת עם המודיעין הכללי נגד מקום מסתור של דאעש בחלב, במהלכה פעיל בארגון פוצץ את עצמו.",
     "axis": "פנים-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T12:00:55+00:00",
     "last_update_at": "2026-12-13T15:27:10+00:00",
     "what_is_not_verified": "נסיבות מותו המדויקות של איש כוחות הביטחון הסורי אינן מפורטות במלואן.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/syrian-security-force-member-killed-operation-against",
       "published_at": "2026-12-13T15:27:10+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syrian-special-forces-member-killed-in-isis-suicide-blast-in-aleppo/4157490",
       "published_at": "2026-12-13T14:39:24+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/middleeastnews/972360/syrian-security-force-member-killed-in-operation-against-islamic-state/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972360",
       "published_at": "2026-12-13T12:00:55+00:00"
      }
     ],
     "places": [
      {
       "name": "חלב, סוריה",
       "lat": 36.1992,
       "lon": 37.1637
      }
     ]
    },
    {
     "id": "NORTH-12131642-03",
     "title": "לכידת בכיר בארגון דאעש בסוריה",
     "summary": "שירות המודיעין הכללי בסוריה עצר בכיר בארגון דאעש, אשר על פי גורם ביטחוני סורי היה אחראי להכנות מבצעיות של הארגון בעיראק.",
     "axis": "פנים-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T21:29:27+00:00",
     "last_update_at": "2026-12-13T15:27:10+00:00",
     "what_is_not_verified": "זהותו ושמו של הבכיר שנעצר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/syrian-security-force-member-killed-operation-against",
       "published_at": "2026-12-13T15:27:10+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383965704",
       "published_at": "2026-12-13T05:52:59+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syria-arrests-senior-member-of-daesh-terrorist-group/4157132",
       "published_at": "2026-12-12T21:29:27+00:00"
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
     "id": "NORTH-12131642-04",
     "title": "תקיפות והפגזות צה\"ל בדרום לבנון",
     "summary": "דווח על תקיפות ארטילריה, פיצוצים יזומים והטלת חומרי נפץ מרחפנים על ידי צה\"ל במספר כפרים ואזורים בדרום לבנון.",
     "axis": "דרום לבנון - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T10:36:08+00:00",
     "last_update_at": "2026-12-13T13:47:34+00:00",
     "what_is_not_verified": "היקף הנזק והנפגעים המדויקים מההפגזות והפיצוצים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135210",
       "published_at": "2026-12-13T13:47:34+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/162382/",
       "published_at": "2026-12-13T10:36:08+00:00"
      }
     ],
     "places": [
      {
       "name": "נבטיה אל-פוקא, לבנון",
       "lat": 33.3619,
       "lon": 35.4987
      }
     ]
    },
    {
     "id": "NORTH-12131642-05",
     "title": "איתור והשמדת תוואי מנהרה בואדי סלוקי בדרום לבנון",
     "summary": "כוחות חטיבת כפיר איתרו והשמידו תוואי מנהרה באורך של כשבעים מטרים שנועד לשהייה ממושכת בסבך ההררי של ואדי סלוקי.",
     "axis": "דרום לבנון - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-13T07:11:33+00:00",
     "last_update_at": "2026-12-13T07:11:33+00:00",
     "what_is_not_verified": "האם המנהרה הייתה פעילה בפועל בשנת 2025 כפי שהוערך.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_ynet",
       "url": "https://www.ynet.co.il/news/article/yokra14987920",
       "published_at": "2026-12-13T07:11:33+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12131642-06",
     "title": "פתיחת תרגיל נרחב של עוצבת הגליל",
     "summary": "עוצבת הגליל של צה\"ל החלה בתרגיל נרחב בן מספר ימים בגליל ובדרום לבנון לתרגול תרחישי הגנה וחדירה מהאוויר, הים והיבשה.",
     "axis": "דרום לבנון - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T04:38:01+00:00",
     "last_update_at": "2026-12-13T07:59:24+00:00",
     "what_is_not_verified": "לא מאומת משך התרגיל המדויק מעבר לאמירה שיימשך מספר ימים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-180",
       "published_at": "2026-12-13T07:59:24+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-military-begin-large-scale-exercise-galilee-southern-lebanon",
       "published_at": "2026-12-13T04:38:01+00:00"
      }
     ],
     "places": [
      {
       "name": "הגליל, ישראל",
       "lat": 32.8008,
       "lon": 35.589
      }
     ]
    },
    {
     "id": "NORTH-12131642-07",
     "title": "הפגנות פעילי ותומכי חיזבאללה בלבנון נגד החלטות הממשלה לפירוק הנשק",
     "summary": "תומכי חיזבאללה מפגינים בביירות ובצור במחאה על החלטת ממשלת לבנון להוציא את נשק הארגון מחוץ לחוק ולפרקו, כאשר בהפגנות נרשמו פציעות של אנשי ביטחון וחסימות כבישים.",
     "axis": "פנים-לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T08:18:02+00:00",
     "last_update_at": "2026-12-13T12:32:32+00:00",
     "what_is_not_verified": "מספרם המדויק של אנשי הביטחון הלבנונים שנפצעו בהפגנות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/2024-pagers-explosives-victims-turn-to-theatre",
       "published_at": "2026-12-13T12:32:32+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/162422/",
       "published_at": "2026-12-13T12:24:15+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135202",
       "published_at": "2026-12-13T08:18:02+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "צור, לבנון",
       "lat": 33.2721,
       "lon": 35.1964
      }
     ]
    },
    {
     "id": "NORTH-12131642-08",
     "title": "מחלוקת פומבית בין סוריה לאיראן סביב חובות עבר",
     "summary": "שר האוצר של סוריה הצהיר כי ממשלתו מסרבת להכיר בחובות למשטר האיראני מתקופת המשטר הקודם ומכנה אותם חובות בלתי לגיטימיים, בעוד בטהראן טוענים כי מדובר בהתחייבות בינלאומית מחייבת.",
     "axis": "סוריה - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-13T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-13T10:19:46+00:00",
     "last_update_at": "2026-12-13T10:19:46+00:00",
     "what_is_not_verified": "הסכום המדויק של החובות שבמחלוקת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/syria-and-iran-dispute-the-size-and-legitimacy-of-odious-debt/",
       "published_at": "2026-12-13T10:19:46+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      },
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "NORTH-12131642-09",
     "title": "גיבוש יוזמה דיפלומטית אמריקאית לפירוק חיזבאללה ונסיגת צה\"ל",
     "summary": "ממשל טראמפ מגבש טיוטת יוזמה בינלאומית לסיוע ללבנון, פריסת צבאה, פירוק קבוצות חמושות מנשקן ונסיגה ישראלית הדרגתית, כאשר גורמים בלבנון מציינים כי טרם התקבלה הצעה רשמית.",
     "axis": "דיפלומטיה אזורית (לבנון)",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T15:15:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T15:15:00+00:00",
     "last_update_at": "2026-12-13T14:50:55+00:00",
     "what_is_not_verified": "עמדתן הרשמית הסופית של המדינות השותפות והאם היוזמה תוצג רשמית לממשלת לבנון.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/features/lebanon-yet-to-receive-official-us-proposal-on-hezbollah-disarmament-israeli-withdrawal-sources/4157498",
       "published_at": "2026-12-13T14:50:55+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/draft-us-initiative-proposes-international-effort-to-disarm-hezbollah-support-lebanon-report/4157151",
       "published_at": "2026-12-13T00:29:27+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/972272/lebanon-sovereignty-initiative-washingtons-plan-and-six-key-objectives/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972272",
       "published_at": "2026-12-12T15:15:00+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "וושינגטון, ארצות הברית",
       "lat": 38.8951,
       "lon": -77.0364
      }
     ]
    },
    {
     "id": "NORTH-12131642-10",
     "title": "ארגון חמוש נטל אחריות על פעולה נגד צה\"ל באזור החיץ בסוריה",
     "summary": "הארגון 'אל-מוהאג'רין האוזבקי' טען כי ביצע תקיפה חמושה נגד כוחות צה\"ל באזור החיץ בדרום סוריה, בעקבות תקרית בה נהרגו שישה חמושים בוואדי א-רוקאד.",
     "axis": "דרום סוריה - ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T15:21:43+00:00",
     "last_update_at": "2026-12-13T10:44:43+00:00",
     "what_is_not_verified": "אמיתות הודעת הארגון לגבי זהות ששת החמושים שנהרגו והשתייכותם.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/what-the-wadi-al-ruqad-operation-changed-for-syria-and-israel/",
       "published_at": "2026-12-13T10:44:43+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50415",
       "published_at": "2026-12-12T15:21:43+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת המשטרה הישראלית כי חלק מאמצעי הלחימה שהוברחו מסוריה כבר שימשו למעשי רצח בישראל",
    "טענת ארגון אל-מוהאג'רין האוזבקי בדבר זהות החמושים שנהרגו באזור החיץ בוואדי א-רוקאד",
    "נסיבות מותו המדויקות של איש כוחות הביטחון המיוחדים של סוריה בפשיטה בחלב",
    "פרטי וסכומי החובות הנטענים בין סוריה לאיראן מתקופת משטר אסד"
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
     "value": 3.3212,
     "unit": "ILS",
     "change_pct": 1.17,
     "source_id": "src_ecb",
     "as_of": "2026-12-11T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "מניעת חזרת חיזבאללה לאזור דרום לבנון והתניית נסיגה בפירוק הארגון מנשקו",
      "הגנה על יישובי הצפון וזיהוי איומים מראש באמצעות נוכחות באזורי ביטחון"
     ],
     "inferred": [
      "המשך החזקת שטחים מעבר לקווי הגבול בלבנון ובסוריה לצורך יצירת אזורי חיץ קבועים",
      "סיכול צירי העברת והברחת אמצעי לחימה דרך הגבול הסורי"
     ],
     "forecast": [
      "כוחות צה\"ל ימשיכו לבצע פיצוצי תשתיות וסריקות בתוך שטח לבנון כל עוד לא נחתם הסכם אכיפה רשמי"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "סירוב מוחלט למסור את אמצעי הלחימה או להתפרק מנשקו"
     ],
     "inferred": [
      "הפעלת לחץ אזרחי ופוליטי ברחובות ביירות ודרום לבנון לבלימת מהלכי ממשלת לבנון נגד הארגון",
      "שימור תשתיות צבאיות מוסתרות בדרום לבנון חרף הפעילות הישראלית"
     ],
     "forecast": [
      "המשך עימותים ומחאות בערים מרכזיות בלבנון במקרה של ניסיון אכיפה ממשלתי"
     ]
    },
    {
     "actor": "הממשל הסורי",
     "declared": [
      "שמירה על הביטחון והיציבות לאורך קו הפרדת הכוחות בדרום",
      "התנערות מחובות העבר לאיראן כחובות בלתי לגיטימיים",
      "המשך מאבק וסיכול מפקדי ותאי ארגון דאעש"
     ],
     "inferred": [
      "בלימת ההשפעה האיראנית על כלכלת המדינה וניתוק מחויבויות למשטר הקודם",
      "שאיפה ללגיטימציה בינלאומית וחיזוק הריבונות תוך הגבלת חיכוך ישיר מול ישראל"
     ],
     "forecast": [
      "המשך פעולות ביטחוניות נגד חוליות דאעש בצפון והעמקת המשבר הדיפלומטי-כלכלי מול טהראן"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/162422/",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/draft-us-initiative-proposes-international-effort-to-disarm-hezbollah-support-lebanon-report/4157151",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/what-the-wadi-al-ruqad-operation-changed-for-syria-and-israel/",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/2024-pagers-explosives-victims-turn-to-theatre",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/crime/article/22048291",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/972272/lebanon-sovereignty-initiative-washingtons-plan-and-six-key-objectives/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972272",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-military-begin-large-scale-exercise-galilee-southern-lebanon",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syrian-security-force-member-killed-operation-against",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135202",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50415",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95339",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383965704",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/yokra14987920",
     "accessed_at": "2026-12-13T16:42:36+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-13T03:43:23+00:00",
  "changes": {
   "NORTH-12131642-01": {
    "kind": "new"
   },
   "NORTH-12131642-02": {
    "kind": "new"
   },
   "NORTH-12131642-03": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "מעצר בכיר בארגון דאעש בסוריה",
    "score": 1.0
   },
   "NORTH-12131642-04": {
    "kind": "new"
   },
   "NORTH-12131642-05": {
    "kind": "new"
   },
   "NORTH-12131642-06": {
    "kind": "new"
   },
   "NORTH-12131642-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנות וחסימות צירים בידי תומכי חזבאללה בלבנון",
    "score": 1.0
   },
   "NORTH-12131642-08": {
    "kind": "new"
   },
   "NORTH-12131642-09": {
    "kind": "same",
    "from": "shared_root",
    "to": "assessment",
    "prev": "יוזמה דיפלומטית אמריקאית לפירוק חזבאללה מנשקו",
    "score": 1.0
   },
   "NORTH-12131642-10": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "תקיפה נגד כוחות צה\"ל באזור החיץ בדרום סוריה",
    "score": 1.0
   }
  }
 }
};
