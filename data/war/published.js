/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-11T1144__yemen-202612111144.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-11T11:44:12+00:00",
   "window": {
    "from": "2026-12-10T11:44:12+00:00",
    "to": "2026-12-11T11:44:12+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "yemen-202612111144"
   },
   "summary": "הלחימה בתימן מסלימה בעקבות התחדשות העימותים הישירים בין כוחות ממשלת תימן והקואליציה לבין המיליציה החות'ית, כאשר מוקדי האש העיקריים מתרכזים במחוז תעז ובאזור החוף המערבי. המערך הצבאי של מתנגדי החות'ים מתמודד עם נסיגה טריטוריאלית משמעותית בעיר הנמל מוח'א הסמוכה למצר באב אל-מנדב ועם תקיפות כטב\"מים המופנות לעבר סעודיה. במקביל למאמצים הצבאיים, הממשלה מנסה לערער את שליטת החות'ים באמצעות מהלכים כלכליים ודפלומטיים מול הקהילה הבינלאומית.",
   "fronts": [
    {
     "name": "חזית תעז והדרום",
     "status": "קרבות עזים, מצור על העיר וריבוי נפגעים צבאיים ואזרחיים"
    },
    {
     "name": "חזית החוף המערבי ומצר באב אל-מנדב",
     "status": "השתלטות חות'ית על עמדות מפתח במוח'א ונסיגת כוחות ההתנגדות הלאומית"
    },
    {
     "name": "חזית תימן מול ערב הסעודית",
     "status": "שיגור כטב\"מים לעבר שטחי הממלכה ויירוטם בידי כוחות הקואליציה"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12111144-01",
     "title": "הלוויית עשרים לוחמי צבא תימן שנפלו בקרבות מול החות'ים במחוז תעז",
     "summary": "בעיר תעז נערך טקס הלוויה לעשרים אנשי כוחות הצבא שנהרגו במהלך עימותים עם המיליציה החות'ית.",
     "axis": "חזית תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T07:46:31+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T07:46:31+00:00",
     "last_update_at": "2026-12-11T11:37:33+00:00",
     "what_is_not_verified": "נסיבות הנפילה המדויקות והמועד הספציפי של כל תקרית לא פורטו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157536",
       "published_at": "2026-12-11T11:37:33+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/iran-seeks-save-energy-new-israel-govt-sworn",
       "published_at": "2026-12-11T07:46:31+00:00"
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
     "id": "YEMEN-12111144-02",
     "title": "יירוט שני כלי טיס בלתי מאוישים ששוגרו לעבר ערב הסעודית",
     "summary": "הקואליציה הודיעה על יירוט והשמדה של שני כטב\"מים ששיגרו החות'ים לכיוון שטח ערב הסעודית.",
     "axis": "חזית סעודיה - תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T05:58:11+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T05:58:11+00:00",
     "last_update_at": "2026-12-11T05:58:11+00:00",
     "what_is_not_verified": "מיקום היירוט המדויק ואופי הנזק בשטח אינם מצוינים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_2877542e1dc95cc7",
       "url": "https://www.sabanew.net/viewstory/157522",
       "published_at": "2026-12-11T05:58:11+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12111144-03",
     "title": "פגיעה באזרחים ובילדים בתקיפה אווירית בדרום תימן",
     "summary": "תקיפה אווירית בעיירה תורבה שבדרום המדינה גרמה לפיצוץ בשכונת מגורים ולמותם של מוכרי גלידה צעירים, על רקע התחדשות הלחימה בין החות'ים לכוחות הממשלה.",
     "axis": "דרום תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T05:30:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T05:00:48+00:00",
     "last_update_at": "2026-12-11T05:00:48+00:00",
     "what_is_not_verified": "זהות הגורם המבצע המדויק של התקיפה האווירית לא נמסרה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/global-development/2026/dec/11/yemen-airstrike-turbah-children-killed-ice-cream-sellers",
       "published_at": "2026-12-11T05:00:48+00:00"
      }
     ],
     "places": [
      {
       "name": "תורבה, תימן",
       "lat": 13.0377,
       "lon": 43.8949
      }
     ]
    },
    {
     "id": "YEMEN-12111144-04",
     "title": "נסיגת כוחות ההתנגדות הלאומית ממעוזיהם בחוף המערבי ובמוח'א",
     "summary": "כוחות ההתנגדות הלאומית בפיקוד טארק סאלח ספגו מפלה צבאית וארגונית חמורה לאחר שאיבדו את עיר החוף מוח'א סמוך למצר באב אל-מנדב בעקבות מתקפה חות'ית נרחבת.",
     "axis": "חוף הים האדום ובאב אל-מנדב",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T13:56:40+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-10T13:56:40+00:00",
     "last_update_at": "2026-12-10T13:56:40+00:00",
     "what_is_not_verified": "היקף האבדות המדויק ומספר הלוחמים שערקו לשורות אחרות אינם מאומתים במלואם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-national-resistance-forces-limbo-after-losing-bases",
       "published_at": "2026-12-10T13:56:40+00:00"
      }
     ],
     "places": [
      {
       "name": "מוח'א, תימן",
       "lat": 13.3179,
       "lon": 43.2501
      }
     ]
    },
    {
     "id": "YEMEN-12111144-05",
     "title": "הכחשת תקיפת מוסדות חינוך באוניברסיטת צנעא",
     "summary": "הקואליציה הכחישה את טענות החות'ים על כך שמתקני חינוך באוניברסיטת צנעא הותקפו על ידה.",
     "axis": "צנעא",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T21:59:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T21:59:00+00:00",
     "last_update_at": "2026-12-10T21:59:00+00:00",
     "what_is_not_verified": "מידת הנזק הפיזי בפועל במתחם האוניברסיטה לא אומתה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_dd4941944190ddc2",
       "url": "https://www.sabanew.net/viewstory/157518",
       "published_at": "2026-12-10T21:59:00+00:00"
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
     "id": "YEMEN-12111144-06",
     "title": "הפעלת מאות פעולות תקיפה של הצבא נגד יעדים חות'יים",
     "summary": "הכוחות המזוינים דיווחו על ביצוע תשע מאות פעולות פגיעה ממוקדות נגד עמדות ואתרים של החות'ים.",
     "axis": "פנים תימן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T16:10:54+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-10T16:10:54+00:00",
     "last_update_at": "2026-12-10T16:10:54+00:00",
     "what_is_not_verified": "המיקומים המדויקים, המועדים ותוצאות התקיפות אינם מפורטים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_209eaa2b54b2eb11",
       "url": "https://www.sabanew.net/viewstory/157501",
       "published_at": "2026-12-10T16:10:54+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12111144-07",
     "title": "הקמת חברת תקשורת במימון סעודי להחלשת השליטה החות'ית",
     "summary": "ממשלת תימן מקדמת הקמת חברת תקשורת חדשה בעלות של שמונה מאות ועשרה מיליון דולר בגיבוי סעודי במטרה לאתגר את האחיזה החות'ית במגזר זה.",
     "axis": "הזירה הכלכלית-טכנולוגית בתימן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T05:04:56+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T05:04:56+00:00",
     "last_update_at": "2026-12-11T05:04:56+00:00",
     "what_is_not_verified": "שלב היישום בפועל של התשתית החדשה ולוח הזמנים להפעלתה אינם ברורים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/11/can-a-government-backed-telecoms-company-weaken-yemens-houthis?traffic_source=rss",
       "published_at": "2026-12-11T05:04:56+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות החות'ים בדבר תקיפת יעדים אקדמיים באוניברסיטת צנעא",
    "המספר המדויק של הנפגעים וההיקף המלא של תשע מאות תקיפות הצבא המדווחות",
    "מידת התפרקותם המלאה של עשרים וארבעה חטיבות כוחות ההתנגדות הלאומית"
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
     "value": 3.2828,
     "unit": "ILS",
     "change_pct": 0.19,
     "source_id": "src_ecb",
     "as_of": "2026-12-10T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ממשלת תימן והקואליציה בראשות סעודיה",
     "declared": [
      "הכרזת החות'ים כארגון טרור באיחוד האירופי ופגיעה ברשתות המימון שלהם",
      "יירוט מתקפות אוויריות והגנה על שטח סעודיה"
     ],
     "inferred": [
      "בנייה מחדש של כוחות קרקעיים מפורקים במזרח המדינה לשיקום ההרתעה",
      "צמצום המונופול הכלכלי של החות'ים בתחומי התקשורת והתשתיות"
     ],
     "forecast": [
      "המשך הסתמכות על תקיפות מהאוויר וסיוע סעודי לצד קושי להשיב שטחים שאבדו בחוף המערבי"
     ]
    },
    {
     "actor": "תנועת החות'ים",
     "declared": [
      "פגיעה ביעדים סעודיים וטענות לפגיעה במוסדות אזרחיים"
     ],
     "inferred": [
      "ביסוס השליטה הצבאית בנתיבי שיט מרכזיים סמוך למצר באב אל-מנדב",
      "הגברת הלחץ הקרקעי על מוקדי התנגדות מבודדים בעיר תעז"
     ],
     "forecast": [
      "החרפת הלחץ הצבאי בקו החוף ושיגורים נוספים לעבר מרחבים אזוריים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/11/can-a-government-backed-telecoms-company-weaken-yemens-houthis?traffic_source=rss",
     "accessed_at": "2026-12-11T11:44:12+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/global-development/2026/dec/11/yemen-airstrike-turbah-children-killed-ice-cream-sellers",
     "accessed_at": "2026-12-11T11:44:12+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/yemens-national-resistance-forces-limbo-after-losing-bases",
     "accessed_at": "2026-12-11T11:44:12+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157501",
     "accessed_at": "2026-12-11T11:44:12+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-10T00:44:05+00:00",
  "changes": {
   "YEMEN-12111144-01": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "פציעת ילד מירי ארטילרי של החות'ים מדרום לתעז",
    "score": 0.817
   },
   "YEMEN-12111144-02": {
    "kind": "new"
   },
   "YEMEN-12111144-03": {
    "kind": "new"
   },
   "YEMEN-12111144-04": {
    "kind": "new"
   },
   "YEMEN-12111144-05": {
    "kind": "new"
   },
   "YEMEN-12111144-06": {
    "kind": "new"
   },
   "YEMEN-12111144-07": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-11T1540__iran-202612111540.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-11T15:40:32+00:00",
   "window": {
    "from": "2026-12-10T15:40:32+00:00",
    "to": "2026-12-11T15:40:32+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "iran-202612111540"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל נמשך במתכונת של מתיחות צבאית, חילופי איומים והשפעות כלכליות ישירות של מצב הלחימה בתוך איראן. במקביל להכרזת טהראן על הגבלות שיט עתידיות במצר הורמוז, המערכת הישראלית מתארגנת מחדש תחת הנהגה חדשה שדנה באפשרויות הפעולה. בארצות הברית נרשם לחץ פרלמנטרי לקטוע את פעולות הלחימה, בעוד הסוכנות הבינלאומית לאנרגיה אטומית מעריכה כי יכולות הגרעין האיראניות נותרו ברובן ללא פגע.",
   "fronts": [
    {
     "name": "המפרץ הפרסי ומצר הורמוז",
     "status": "מתיחות ואיומים בהטלת הגבלות שיט בנתיבי הסחר הימיים"
    },
    {
     "name": "חזית ישראל - איראן",
     "status": "דיונים ביטחוניים ישראליים על היערכות לתקיפה לצד חילופי האשמות מטהראן בעקבות חילופי השלטון"
    },
    {
     "name": "חזית ארה\"ב - איראן",
     "status": "המשך לחימה ברקע מאמצי חקיקה בקונגרס להפסקתה ומתיחות צבאית במפרץ"
    },
    {
     "name": "גבול איראן - עיראק",
     "status": "לחץ דיפלומטי וביטחוני איראני למניעת התבססות אופוזיציה כורדית"
    }
   ],
   "events": [
    {
     "id": "IRAN-12111540-01",
     "title": "הודעת איראן על איסור מעבר במצר הורמוז לאוניות הפוקדות נמלים בישראל",
     "summary": "הרשות האיראנית למצר הפרסי הודיעה כי ספינות שיגיעו לנמלים בישראל החל מראשית שנת 2027 לא יורשו לעבור במצר הורמוז לתקופה של שנתיים, לצד המשך האיסור הקיים על ספינות בעלות זיקה לישראל.",
     "axis": "איראן - ישראל / ימי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T02:43:32+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T02:43:32+00:00",
     "last_update_at": "2026-12-11T11:05:38+00:00",
     "what_is_not_verified": "אופן האכיפה המעשי של ההנחיה בנתיב השיט הבינלאומי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/11/irans-24-month-hormuz-ban-on-ships-visiting-israeli-ports-what-we-know?traffic_source=rss",
       "published_at": "2026-12-11T11:05:38+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50363",
       "published_at": "2026-12-11T02:43:32+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12111540-02",
     "title": "לגלוג של משמרות המהפכה על פיקוד המרכז האמריקאי בנוגע למצר הורמוז",
     "summary": "דובר משמרות המהפכה הגיב בביטול לשימוש בסרטוני ארכיון מצד מפקדת פיקוד המרכז של צבא ארצות הברית שניסו להמחיש תנועה ימית רגילה במצר, ופנה ישירות למפקד הפיקוד.",
     "axis": "איראן - ארה\"ב / ימי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T13:57:58+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T13:57:58+00:00",
     "last_update_at": "2026-12-11T13:57:58+00:00",
     "what_is_not_verified": "ההקשר המדויק של הפנייה בנוגע למערכת רמוס 600",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86347029/Your-second-REMUS-600-says-hi-IRGC-mocks-CENTCOM-chief",
       "published_at": "2026-12-11T13:57:58+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12111540-03",
     "title": "הערכת סבא\"א בנוגע לתוכנית הגרעין האיראנית בעקבות המלחמה",
     "summary": "יושב ראש הסוכנות הבינלאומית לאנרגיה אטומית ציין כי הלחימה שהתרחשה לא פגעה באופן משמעותי בתוכנית הגרעין של איראן, וכי המגעים הדיפלומטיים בסוגיית האורניום המועשר תקועים.",
     "axis": "איראן - גרעין",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T08:44:15+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T08:44:15+00:00",
     "last_update_at": "2026-12-11T08:44:15+00:00",
     "what_is_not_verified": "רמת הפגיעה המדויקת במתקנים ספציפיים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612116150",
       "published_at": "2026-12-11T08:44:15+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12111540-04",
     "title": "הצבעת בית הנבחרים בארה\"ב לעצירת המלחמה מול איראן",
     "summary": "בית הנבחרים של ארצות הברית תמך ברוב דחוק בהחלטה שנועדה לעצור את המלחמה מול איראן ללא אישור מפורש מהקונגרס.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T23:19:49+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T23:19:49+00:00",
     "last_update_at": "2026-12-10T23:19:49+00:00",
     "what_is_not_verified": "האם ההחלטה תחייב בפועל את הממשל האמריקאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-house-backs-resolution-seeking-end-iran-war",
       "published_at": "2026-12-10T23:19:49+00:00"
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
     "id": "IRAN-12111540-05",
     "title": "התייחסויות בטהראן לחילופי השלטון בישראל",
     "summary": "בכירים במשרד ההגנה האיראני, יועץ למנהיג העליון ומזכיר המועצה העליונה לביטחון לאומי תקפו את ראש ממשלת ישראל היוצא והגדירו את תקופתו כשרשרת פשעים, תוך הדגשה כי הדחתו לא תמנע הליכים משפטיים נגדו.",
     "axis": "איראן - ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T08:21:01+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T08:21:01+00:00",
     "last_update_at": "2026-12-11T15:36:35+00:00",
     "what_is_not_verified": "היתכנות משפטית של הליכים בינלאומיים נגד נתניהו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86347043/Netanyahu-s-record-is-nothing-but-war-crimes-Iran-s-defense",
       "published_at": "2026-12-11T15:36:35+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86347042/Netanyahu-is-gone-his-prosecution-remains-in-force-Iran-Leader-s",
       "published_at": "2026-12-11T15:03:59+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135125",
       "published_at": "2026-12-11T08:21:01+00:00"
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
     "id": "IRAN-12111540-06",
     "title": "דיונים בצמרת המדינית והביטחונית בישראל על איום איראן",
     "summary": "סוגיית ההיערכות והפעולה מול איראן עמדה במוקד פגישות החפיפה של ראש הממשלה הנכנס גדי איזנקוט, וכן בדיוני שר הביטחון ליברמן עם פורום המטה הכללי של צה\"ל.",
     "axis": "איראן - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T02:30:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T02:30:00+00:00",
     "last_update_at": "2026-12-11T14:16:14+00:00",
     "what_is_not_verified": "האם התקבלה החלטה אופרטיבית על תקיפה ישראלית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/politics/article/22045822",
       "published_at": "2026-12-11T14:16:14+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/ryahyrflmx",
       "published_at": "2026-12-11T11:03:48+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/politics/article/22042570",
       "published_at": "2026-12-11T02:30:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12111540-07",
     "title": "טענה להימצאות ציוד תקשורת לוויינית אצל משמרות המהפכה",
     "summary": "כלי תקשורת חשף צילום שהופיע ברשתות ועליו ציוד תקשורת לוויינית מסוג סטארלינק בשורות משמרות המהפכה של איראן, מבלי שהוכח כי שימש לפעילות נגד כוחות ארצות הברית.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T20:40:32+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T20:40:32+00:00",
     "last_update_at": "2026-12-10T20:40:32+00:00",
     "what_is_not_verified": "האם הציוד שימש בפועל לתקיפת כוחות אמריקאיים כפי שנטען בדיווחים קודמים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "fh_f721ae96afa4b2dd",
       "url": "https://www.france24.com/en/tv-shows/truth-or-fake/20261210-iran-war-elon-musk-s-starlink-found-in-iranian-military-hands-france-24-reveals",
       "published_at": "2026-12-10T20:40:32+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12111540-08",
     "title": "ביקור שר החוץ של איראן בעיראק לדיון בסוגיות גבולות וביטחון",
     "summary": "שר החוץ האיראני עבאס עראקצ'י ביקר בבגדאד ובחבל כורדיסטן העיראקי, והציב קו אדום מפני איומים ופעילות של קבוצות אופוזיציה כורדיות-איראניות בסמוך לגבול.",
     "axis": "איראן - עיראק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T14:21:04+00:00",
     "last_update_at": "2026-12-11T14:34:30+00:00",
     "what_is_not_verified": "מידת ההיענות בפועל של השלטונות בבגדאד ובארביל לדרישות הפינוי האיראניות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_fdd",
       "source_root_id": "or_fdd",
       "url": "https://www.fdd.org/analysis/irans-foreign-minister-visits-iraq-for-talks-on-border-security-and-regional-tensions/",
       "published_at": "2026-12-11T14:34:30+00:00"
      },
      {
       "source_id": "src_lwj",
       "source_root_id": "or_fdd",
       "url": "https://www.longwarjournal.org/archives/2026/12/irans-foreign-minister-visits-iraq-for-talks-on-border-security-and-regional-tensions.php",
       "published_at": "2026-12-11T14:21:04+00:00"
      }
     ],
     "places": [
      {
       "name": "בגדאד, עיראק",
       "lat": 33.3062,
       "lon": 44.3872
      }
     ]
    }
   ],
   "not_verified": [
    "הטענה לשימוש בציוד סטארלינק לתקיפות בפועל נגד כוחות אמריקאיים",
    "מידת הנזק המוחלט שנגרם לתשתיות הגרעין באיראן",
    "ההיתכנות של הוצאת צווי מעצר או העמדה לדין בינלאומי של בנימין נתניהו",
    "האפשרות להוצאה לפועל של מתקפה ישראלית או אמריקאית משותפת בטווח המיידי"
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
      "מניעת מעבר במצר הורמוז מכלי שיט שיעגנו בישראל",
      "הגדרת ביטחון הגבול עם עיראק כקו אדום וסילוק גורמי אופוזיציה כורדיים",
      "העמדה לדין של מנהיגי ישראל על פשעי מלחמה"
     ],
     "inferred": [
      "שמירה על שרידות תוכנית הגרעין והשפעתה האזורית למרות הלחץ הצבאי והכלכלי",
      "שימוש בקלף חופש השיט כמנוף לחץ בינלאומי להפסקת המלחמה"
     ],
     "forecast": [
      "המשך פעילות אכיפה ואיומים ימיים במפרץ הפרסי לצד ניסיונות להדק את השליטה בגבול עיראק"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "המשך המאבק במשטר האיראני",
      "תיאום עם ארצות הברית לבלימת התוקפנות האיראנית"
     ],
     "inferred": [
      "שקילת פעולות צבאיות ממוקדות להסרת איומים ישירים מאיראן",
      "שמירה על חופש פעולה ביטחוני תוך גיבוש מדיניות הממשלה החדשה"
     ],
     "forecast": [
      "המשך היערכות ביטחונית גבוהה של צה\"ל לאפשרות של הסלמה מחודשת מול טהראן"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "המשך תיאום מאמצים לבלימת תוקפנותה של איראן",
      "הצגת תנועת שיט סדירה במצר הורמוז"
     ],
     "inferred": [
      "שאיפה לבלום את ההסלמה הצבאית לנוכח התנגדות פוליטית גוברת בקונגרס להמשך המלחמה",
      "בחינת ערוצים דיפלומטיים אפשריים בעקבות חילופי ההנהגה בישראל"
     ],
     "forecast": [
      "גרירת רגליים מדינית עד להתכנסות הקונגרס החדש והגברת הלחץ החקיקתי לסיום הפעולות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/11/irans-24-month-hormuz-ban-on-ships-visiting-israeli-ports-what-we-know?traffic_source=rss",
     "accessed_at": "2026-12-11T15:40:32+00:00"
    },
    {
     "source_id": "src_fdd",
     "url": "https://www.fdd.org/analysis/irans-foreign-minister-visits-iraq-for-talks-on-border-security-and-regional-tensions/",
     "accessed_at": "2026-12-11T15:40:32+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/tv-shows/truth-or-fake/20261210-iran-war-elon-musk-s-starlink-found-in-iranian-military-hands-france-24-reveals",
     "accessed_at": "2026-12-11T15:40:32+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612116150",
     "accessed_at": "2026-12-11T15:40:32+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86347042/Netanyahu-is-gone-his-prosecution-remains-in-force-Iran-Leader-s",
     "accessed_at": "2026-12-11T15:40:32+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/politics/article/22042570",
     "accessed_at": "2026-12-11T15:40:32+00:00"
    },
    {
     "source_id": "src_lwj",
     "url": "https://www.longwarjournal.org/archives/2026/12/irans-foreign-minister-visits-iraq-for-talks-on-border-security-and-regional-tensions.php",
     "accessed_at": "2026-12-11T15:40:32+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-house-backs-resolution-seeking-end-iran-war",
     "accessed_at": "2026-12-11T15:40:32+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135125",
     "accessed_at": "2026-12-11T15:40:32+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50363",
     "accessed_at": "2026-12-11T15:40:32+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/ryahyrflmx",
     "accessed_at": "2026-12-11T15:40:32+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-11T03:40:25+00:00",
  "changes": {
   "IRAN-12111540-01": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "איום איראני על מצר הורמוז",
    "score": 1.0
   },
   "IRAN-12111540-02": {
    "kind": "new"
   },
   "IRAN-12111540-03": {
    "kind": "new"
   },
   "IRAN-12111540-04": {
    "kind": "down",
    "from": "verified",
    "to": "initial",
    "prev": "החלטת בית הנבחרים האמריקאי על מלחמת איראן",
    "score": 1.0
   },
   "IRAN-12111540-05": {
    "kind": "new"
   },
   "IRAN-12111540-06": {
    "kind": "new"
   },
   "IRAN-12111540-07": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "הצבת ציוד סטארלינק בידי משמרות המהפכה באיראן",
    "score": 1.0
   },
   "IRAN-12111540-08": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-11T1140__ukraine-202612111140.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-11T11:40:25+00:00",
   "window": {
    "from": "2026-12-10T11:40:25+00:00",
    "to": "2026-12-11T11:40:25+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612111140"
   },
   "summary": "רוסיה מנהלת מתקפת פגיעה נרחבת באמצעות טילים, פצצות דואות וכטבמים נגד תשתיות האנרגיה, תחנות הכוח והגשרים ב-12 מחוזות באוקראינה ובקייב. מנגד, אוקראינה מפעילה מערכי יירוט וממשיכה בתקיפות בעומק השטח הרוסי, בעוד שבחזית הקרקעית נמשכת מלחמת התשה בתנאי שטח קשים. במקביל נרשמות מתיחויות פנימיות וביטחוניות בקייב בעקבות פיצוץ רכב קטלני, לצד מאמצי מדינות אירופה לעבות מערכי הגנה והתרעה במזרח היבשת.",
   "fronts": [
    {
     "name": "חזית האוויר והעורף האוקראיני",
     "status": "מתקפות רוסיות כבדות של טילים וכטבמים נגד תשתיות קריטיות וגשרים, מלוות בפעילות יירוט אינטנסיבית"
    },
    {
     "name": "חזית חרסון",
     "status": "הפצצות דואות רוסיות השביתו את תחנת הכוח והחום המקומית ופגעו במבני מגורים"
    },
    {
     "name": "חזית דונבאס",
     "status": "קרבות עמדה בתנאים תברואתיים ירודים ומכת מכרסמים בשוחות"
    },
    {
     "name": "חזית חרקוב",
     "status": "פגיעות של יחידות כטבמים רוסיות בעמדות תקשורת לוויינית אוקראיניות"
    },
    {
     "name": "העורף הרוסי",
     "status": "תקיפות אוקראיניות נגד יעדים עירוניים, בהם טגנרוג שבה נרשמו אבדות בנפש"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12111140-01",
     "title": "מתקפה רוסית נרחבת באמצעות טילים וכטבמים על קייב ו-12 מחוזות באוקראינה",
     "summary": "כוחות רוסיים שיגרו עשרות טילים ולמעלה ממאה כטבמים לעבר מטרות תשתית אנרגיה, גשרים ומבנים אזרחיים בבירה קייב וב-12 מחוזות נוספים, כולל פגיעה בגשרים ובמתקני חשמל.",
     "axis": "חזית האוויר והעורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T18:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-10T23:10:24+00:00",
     "last_update_at": "2026-12-11T11:19:00+00:00",
     "what_is_not_verified": "המספר המדויק של הטילים והכטבמים ששוגרו ושיעור היירוטים שנויים במחלוקת בין הדיווחים השונים, וכן נבדק מידע לגבי שבעה טילים נוספים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4194191-air-defenses-down-34-missiles-130-drones-in-russian-overnight-attack-on-ukraine.html",
       "published_at": "2026-12-11T11:19:00+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2233615",
       "published_at": "2026-12-11T11:12:42+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4194175-russia-attacks-kyiv-and-12-ukrainian-regions-overnight-with-over-150-drones-28-missiles.html",
       "published_at": "2026-12-11T10:42:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/11/8067277/",
       "published_at": "2026-12-11T10:38:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/11/8067274/",
       "published_at": "2026-12-11T10:26:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russia-launches-missile-attack-on-ukraine-explosions-reported-in-cherkasy-oblast/",
       "published_at": "2026-12-11T09:22:12+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/11/ukraine-war-briefing-ballistic-missiles-kyiv-dnipro-putin-annual-conference",
       "published_at": "2026-12-11T01:19:41+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50362",
       "published_at": "2026-12-10T23:10:24+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      },
      {
       "name": "דניפרו, אוקראינה",
       "lat": 51.5567,
       "lon": 30.6122
      },
      {
       "name": "סומי, אוקראינה",
       "lat": 50.912,
       "lon": 34.8028
      }
     ]
    },
    {
     "id": "UKRAINE-12111140-02",
     "title": "פגיעות בפצצות דואות בתחנת הכוח והחום בחרסון",
     "summary": "הפצצות רוסיות גרמו נזק כבד לתחנת הכוח והחום בעיר חרסון, והשביתו את יכולתה לספק חימום לתושבי האזור במהלך החורף.",
     "axis": "חזית חרסון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T18:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T10:04:00+00:00",
     "last_update_at": "2026-12-11T11:27:06+00:00",
     "what_is_not_verified": "קיים חוסר התאמה לגבי כמות הפצצות הדואות שפגעו במתקן (שש לעומת שבע פצצות).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-glide-bomb-strikes-leave-kherson-power-plant-out-of-service-at-least-until-end-of-winter/",
       "published_at": "2026-12-11T11:27:06+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/11/8067273/",
       "published_at": "2026-12-11T10:20:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/11/8067269/",
       "published_at": "2026-12-11T10:04:00+00:00"
      }
     ],
     "places": [
      {
       "name": "חרסון, אוקראינה",
       "lat": 46.6401,
       "lon": 32.6144
      }
     ]
    },
    {
     "id": "UKRAINE-12111140-03",
     "title": "פיצוץ מכונית תופת במרכז קייב",
     "summary": "פיצוץ רכב ברחוב וליקה ז'יטומירסקה במרכז קייב גרם למותם של ארבעה בני אדם ולפציעת אדם נוסף. הרשויות חוקרות את המקרה בחשד לפעולת טרור שאינה קשורה לתקיפות הטילים הרוסיות.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T09:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T09:47:00+00:00",
     "last_update_at": "2026-12-11T11:32:36+00:00",
     "what_is_not_verified": "זהות הקורבנות והיעד טרם אומתו סופית; טענות בערוצי טלגרם לפיהן מפקד חטיבה 56 נפגע או נהרג הוכחשו על ידי גורמים רשמיים באוקראינה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cm782y0v445do?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-11T11:32:36+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/11/4-killed-in-central-kyiv-car-explosion",
       "published_at": "2026-12-11T10:59:20+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/deadly-car-explosion-rocks-central-kyiv-kills-4/",
       "published_at": "2026-12-11T09:54:04+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/11/explosion-in-central-kyiv-kills-several-people",
       "published_at": "2026-12-11T09:47:54+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/11/8067260/",
       "published_at": "2026-12-11T09:47:00+00:00"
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
     "id": "UKRAINE-12111140-04",
     "title": "השמדת עמדות סטארלינק אוקראיניות במחוז חרקוב",
     "summary": "מפקד יחידת כטבמים של קבוצת הכוחות הרוסית צפון טען כי כוחותיו השמידו יותר מ-20 תחנות תקשורת לוויינית סטארלינק במחוז חרקוב.",
     "axis": "חזית חרקוב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T11:01:54+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T11:01:54+00:00",
     "last_update_at": "2026-12-11T11:01:54+00:00",
     "what_is_not_verified": "אין אימות עצמאי או תיעוד רשמי מצד אוקראינה לגבי כמות התחנות שהושמדו בפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2233595",
       "published_at": "2026-12-11T11:01:54+00:00"
      }
     ],
     "places": [
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      }
     ]
    },
    {
     "id": "UKRAINE-12111140-05",
     "title": "מכת מכרסמים בעמדות הצבא בחזית דונבאס",
     "summary": "צילומים תרמיים מרחפנים חשפו ריכוזים עצומים של עכברים בעמדות צבאיות בדונבאס בעקבות שדות שלא נקצרו, תנאי תברואה לקויים והימצאות גופות חללים.",
     "axis": "חזית דונבאס",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T02:46:33+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T02:46:33+00:00",
     "last_update_at": "2026-12-11T02:46:33+00:00",
     "what_is_not_verified": "היקף התופעה המלא והשפעתה התפעולית על היחידות הלוחמות לא נבדקו מעבר לתיעוד המצולם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_fpv",
       "url": "https://t.me/alexmehacarmel/50364",
       "published_at": "2026-12-11T02:46:33+00:00"
      }
     ],
     "places": [
      {
       "name": "דונבאס, אוקראינה",
       "lat": 47.9864,
       "lon": 37.2746
      }
     ]
    },
    {
     "id": "UKRAINE-12111140-06",
     "title": "פגיעה אוקראינית בעיר טגנרוג ברוסיה",
     "summary": "רשויות מקומיות ברוסיה דיווחו כי 14 בני אדם נהרגו ותשעה נוספים נעדרים בעקבות תקיפה שיוחסה לאוקראינה בעיר טגנרוג.",
     "axis": "העורף הרוסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T19:23:11+00:00",
     "last_update_at": "2026-12-10T19:23:11+00:00",
     "what_is_not_verified": "הפרטים על סוג החימוש שפגע בעיר והיקף הנפגעים המדויק מסתמכים אך ורק על דיווחי הרשויות המקומיות ברוסיה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cme87k3j64w9o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-10T19:23:11+00:00"
      }
     ],
     "places": [
      {
       "name": "טגנרוג, רוסיה",
       "lat": 47.2155,
       "lon": 38.9284
      }
     ]
    },
    {
     "id": "UKRAINE-12111140-07",
     "title": "שגרירות ארצות הברית בקייב עברה למתכונת עבודה מרחוק",
     "summary": "שגרירות ארצות הברית באוקראינה הודיעה כי צוותה יעבור לעבודה מרחוק מלאה בעקבות המשך התקיפות על הבירה, ותישאר סגורה לקהל עד 14 בדצמבר.",
     "axis": "הזירה המדינית-דיפלומטית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T09:50:06+00:00",
     "last_update_at": "2026-12-11T09:50:06+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/us-embassy-moves-staff-to-remote-work-as-russia-continues-to-attack-kyiv/",
       "published_at": "2026-12-11T09:50:06+00:00"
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
     "id": "UKRAINE-12111140-08",
     "title": "חשיפת נתוני אבדות של אזרחי מרכז אסיה בצבא רוסיה",
     "summary": "תחקיר שהתבסס על פריצת מאגרי מידע של רוססטט העלה שלפחות 2,648 אזרחי מדינות מרכז אסיה נהרגו בעת ששירתו בצבא הרוסי במלחמה, רובם מאוזבקיסטן ומטג'יקיסטן.",
     "axis": "גיוס וכוח אדם בצבא רוסיה",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T09:31:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T09:31:00+00:00",
     "last_update_at": "2026-12-11T09:31:00+00:00",
     "what_is_not_verified": "הנתונים מתבססים על הדלפה ממאגר מידע ממשלתי שטרם אומת באופן רשמי בידי ממשלת רוסיה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_bbc",
       "url": "https://meduza.io/en/news/2026/12/11/more-than-2-500-central-asian-citizens-died-fighting-for-russia-against-ukraine-bbc-russia-reports",
       "published_at": "2026-12-11T09:31:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12111140-09",
     "title": "מגעים לפריסת מכמי התרעה של נאטו במזרח אירופה",
     "summary": "גרמניה מקיימת מגעים עם פולין ורומניה לפריסת תחנות מכם לגילוי טילים בליסטיים בשטחן, במטרה לבסס מערכת התרעה מוקדמת אירופית.",
     "axis": "סיוע ביטחוני והגנת מזרח אירופה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T09:37:36+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T09:37:36+00:00",
     "last_update_at": "2026-12-11T09:37:36+00:00",
     "what_is_not_verified": "ההסכמים טרם נחתמו ונמצאים בשלבי משא ומתן בלבד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/11/germany-wants-to-deploy-radars-capable-of-detecting-ballistic-missiles-on-nato-s-eastern-flank",
       "published_at": "2026-12-11T09:37:36+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספר הפצצות הדואות שפגעו בתחנת הכוח בחרסון (שש מול שבע)",
    "דיווחים על נוכחותו או מותו של מפקד חטיבה 56 בפיצוץ הרכב בקייב (הוכחשו רשמית)",
    "נתוני היירוט והמספר הכולל של טילים וכטבמים ששוגרו במתקפה הלילית",
    "מספר תחנות הסטארלינק שהושמדו במחוז חרקוב לפי טענת הצבא הרוסי",
    "אבדות בנפש בקרב אזרחי מדינות מרכז אסיה בצבא רוסיה לפי נתוני פריצת ההאקרים"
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
     "value": 1.0855,
     "unit": "USD",
     "change_pct": -0.23,
     "source_id": "src_ecb",
     "as_of": "2026-12-10T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "השלמת כיבוש כל מחוז דונצק",
      "המשך המלחמה עד להשגת כלל היעדים שהוגדרו",
      "חיזוק הנוכחות הצבאית במובלעת קלינינגרד"
     ],
     "inferred": [
      "השבתת מערכות החימום, החשמל והתחבורה באוקראינה כדי להתיש את האוכלוסייה בחורף",
      "גיוס מהגרים וזרים לצמצום מחסור בכוח אדם לוחם"
     ],
     "forecast": [
      "המשך גלי תקיפות מרוכזים נגד מתקני אנרגיה בערים המרכזיות",
      "מאמץ קרקעי מוגבר להרחבת האחיזה במזרח אוקראינה"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "הגנה על שטח המדינה ואזרחיה מפני תקיפות אוויריות ופגיעה בתשתיות",
      "דרישה לעמת את מוסקבה בפורומים בינלאומיים (כגון ה-G20) על המשך הלחימה",
      "שמירה על רפורמות הנדרשות להצטרפות לאיחוד האירופי"
     ],
     "inferred": [
      "שמירה על רציפות השירותים החיוניים בערים תחת תנאי חורף קשים",
      "הרתעת רוסיה באמצעות תקיפות בעומק שטחה הריבוני"
     ],
     "forecast": [
      "הגברת הלחץ על בעלות הברית לאספקת מערכות הגנה אווירית ויירוט נוספות",
      "פינוי מוגבר של אוכלוסיות מאזורים שבהם הושבתו מערכות החימום כמו חרסון"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cme87k3j64w9o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-11T11:40:25+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/11/ukraine-war-briefing-ballistic-missiles-kyiv-dnipro-putin-annual-conference",
     "accessed_at": "2026-12-11T11:40:25+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/us-embassy-moves-staff-to-remote-work-as-russia-continues-to-attack-kyiv/",
     "accessed_at": "2026-12-11T11:40:25+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/11/germany-wants-to-deploy-radars-capable-of-detecting-ballistic-missiles-on-nato-s-eastern-flank",
     "accessed_at": "2026-12-11T11:40:25+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/11/8067260/",
     "accessed_at": "2026-12-11T11:40:25+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2233595",
     "accessed_at": "2026-12-11T11:40:25+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50364",
     "accessed_at": "2026-12-11T11:40:25+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4194175-russia-attacks-kyiv-and-12-ukrainian-regions-overnight-with-over-150-drones-28-missiles.html",
     "accessed_at": "2026-12-11T11:40:25+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-10T17:14:36+00:00",
  "changes": {
   "UKRAINE-12111140-01": {
    "kind": "new"
   },
   "UKRAINE-12111140-02": {
    "kind": "new"
   },
   "UKRAINE-12111140-03": {
    "kind": "new"
   },
   "UKRAINE-12111140-04": {
    "kind": "new"
   },
   "UKRAINE-12111140-05": {
    "kind": "new"
   },
   "UKRAINE-12111140-06": {
    "kind": "possible",
    "prev": "מתקפה אוקראינית על טגאנרוג",
    "score": 0.633
   },
   "UKRAINE-12111140-07": {
    "kind": "new"
   },
   "UKRAINE-12111140-08": {
    "kind": "new"
   },
   "UKRAINE-12111140-09": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-11T1145__north-202612111145.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-11T11:45:54+00:00",
   "window": {
    "from": "2026-12-10T11:45:54+00:00",
    "to": "2026-12-11T11:45:54+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "north-202612111145"
   },
   "summary": "בגזרה הצפונית נמשכת פעילות צבאית ישראלית מקומית בדרום לבנון הכוללת פיצוץ מבנים והפגזות, לצד שיגור מיירטים ופשיטות מעצר בדרום סוריה. במקביל, בתוך לבנון מתפתח עימות פנימי חריף בין ממשלת לבנון לחזבאללה, שמקיים הפגנות ימי זעם ומאיים להפיל את השלטון על רקע תפיסת חומרי נפץ. בסוריה, הממשל החדש ממשיך בהסדרת התשתיות ובניית קשרים עם טורקיה, ששבה ומצהירה על תמיכה באחדות המדינה.",
   "fronts": [
    {
     "name": "דרום לבנון (ישראל מול חזבאללה)",
     "status": "חיכוך צבאי מתמשך; צה\"ל פועל קרקעית במרחב האבטחה, מבצע פיצוץ מבנים וירי ארטילרי, ומתרגל תרחישי פשיטה"
    },
    {
     "name": "פנים לבנון (ממשלת לבנון מול חזבאללה)",
     "status": "הסלמה פוליטית ואזרחית חריפה; חסימות כבישים, הפגנות 'יום זעם' ואיומים ישירים של חזבאללה על סמכויות הממשלה"
    },
    {
     "name": "דרום סוריה (ישראל מול איומים בסוריה)",
     "status": "כוננות ביטחונית גבוהה; שיגור מיירטים לעבר מטרות חשודות ופשיטות מעצר קרקעיות של צה\"ל"
    },
    {
     "name": "סוריה - טורקיה",
     "status": "הידוק יחסים ומעורבות מדינית; ביקור משלחת פרלמנטרית מאנקרה ותמיכה טורקית בשיקום ובמעבר הפוליטי"
    }
   ],
   "events": [
    {
     "id": "NORTH-12111145-01",
     "title": "פיצוץ יזום של מבנה בדרום לבנון על ידי כוחות צה\"ל",
     "summary": "חיילי צה\"ל ביצעו פיצוץ יזום של מבנה בכפר זוטר א-שרקיה בדרום לבנון, על פי תיעוד מלבנון.",
     "axis": "ישראל–חזבאללה / לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T11:34:41+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T11:34:41+00:00",
     "last_update_at": "2026-12-11T11:34:41+00:00",
     "what_is_not_verified": "האימות מבוסס על תיעוד לבנוני בלבד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135131",
       "published_at": "2026-12-11T11:34:41+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12111145-02",
     "title": "ירי ארטילרי של צה\"ל לעבר חדת'א בדרום לבנון",
     "summary": "ארטילריה ישראלית הפגיזה את העיירה חדת'א שבדרום לבנון, על פי דיווח כתב מקומי.",
     "axis": "ישראל–חזבאללה / לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T11:07:29+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T11:07:29+00:00",
     "last_update_at": "2026-12-11T11:07:29+00:00",
     "what_is_not_verified": "אין אימות מצה\"ל לירי הארטילרי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_8a19b0ae24318c73",
       "url": "https://english.almanar.com.lb/article/161597/",
       "published_at": "2026-12-11T11:07:29+00:00"
      }
     ],
     "places": [
      {
       "name": "חדת'א, לבנון",
       "lat": 33.165,
       "lon": 35.3916
      }
     ]
    },
    {
     "id": "NORTH-12111145-03",
     "title": "הדלקת נרות חנוכה בבית הכנסת בדמשק",
     "summary": "חגיגות חג החנוכה והדלקת נרות התקיימו בבית הכנסת אלפרנג' שבאזור העיר העתיקה של דמשק.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T10:38:58+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T10:38:58+00:00",
     "last_update_at": "2026-12-11T10:38:58+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135130",
       "published_at": "2026-12-11T10:38:58+00:00"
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
     "id": "NORTH-12111145-04",
     "title": "הכרזה על תרגיל צבאי נרחב של צה\"ל בצפון ובדרום לבנון",
     "summary": "דובר צה\"ל הודיע כי אוגדה 91 תפתח בתרגיל צבאי שיחל ביום ראשון בגליל ובמרחב הביטחוני שבו פועלים כוחות צה\"ל בדרום לבנון, לתרגול חדירה והגנה מפני כטב\"מים וטילים.",
     "axis": "ישראל–חזבאללה / לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T10:01:20+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T10:01:20+00:00",
     "last_update_at": "2026-12-11T10:01:20+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25811",
       "published_at": "2026-12-11T10:01:20+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום לבנון",
       "lat": 33.2481,
       "lon": 35.5119
      },
      {
       "name": "הגליל המערבי",
       "lat": 32.9371,
       "lon": 35.0838
      }
     ]
    },
    {
     "id": "NORTH-12111145-05",
     "title": "הצהרת תמיכה טורקית בריבונות סוריה ובהתפתחותה",
     "summary": "יו\"ר הפרלמנט הטורקי הצהיר על מחויבותה של אנקרה לסייע למעבר הפוליטי, לאחדות הטריטוריאלית ולמוסדות בסוריה לקראת ביקורו במדינה.",
     "axis": "סוריה–טורקיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T19:53:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T19:53:00+00:00",
     "last_update_at": "2026-12-11T09:44:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_dailysabah",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.dailysabah.com/politics/we-will-stand-side-by-side-turkiye-reaffirms-support-for-syria/news",
       "published_at": "2026-12-11T09:44:00+00:00"
      },
      {
       "source_id": "src_dailysabah",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.dailysabah.com/politics/turkish-parliamentary-speaker-lawmakers-set-to-visit-syria/news",
       "published_at": "2026-12-10T19:53:00+00:00"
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
     "id": "NORTH-12111145-06",
     "title": "איומי חזבאללה על ממשלת לבנון והפגנות יום הזעם השני",
     "summary": "בכיר חזבאללה ח'ליל רזק איים כי אם הארגון יחליט לצאת לרחובות כדי להשיב את כוח ההכרעה, לא תישאר סמכות שלטונית במדינה, זאת במקביל להפגנות וחסימות כבישים במחוז אל-מתן ובביירות עקב פרשת חומרי הנפץ בדהר אל-בידר.",
     "axis": "פנים-לבנון / חזבאללה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T12:39:40+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-10T12:39:40+00:00",
     "last_update_at": "2026-12-11T09:27:01+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135128",
       "published_at": "2026-12-11T09:27:01+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/iran-seeks-save-energy-new-israel-govt-sworn",
       "published_at": "2026-12-11T07:46:31+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/972089/hezbollah-supporters-gather-in-metn-for-second-friday-of-rage-amid-hea/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972089",
       "published_at": "2026-12-11T07:29:13+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/972074/hezbollah-official-warns-no-authority-will-remain-if-leadership-calls/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972074",
       "published_at": "2026-12-11T06:02:07+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/11/aje-onl-nf_lebanese-army-launch-flares-pro-hezbollah-protests-111226?traffic_source=rss",
       "published_at": "2026-12-11T05:11:05+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50355",
       "published_at": "2026-12-10T17:54:11+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50344",
       "published_at": "2026-12-10T12:39:40+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "מחוז אל-מתן, לבנון",
       "lat": 33.9336,
       "lon": 35.5993
      },
      {
       "name": "אנסאריה, לבנון",
       "lat": 33.4103,
       "lon": 35.2791
      }
     ]
    },
    {
     "id": "NORTH-12111145-07",
     "title": "מעצר צעיר בפשיטה לילית של צה\"ל בדרום סוריה",
     "summary": "כוחות צה\"ל נכנסו באישון לילה למרחב דרום סוריה ועצרו צעיר מקומי.",
     "axis": "ישראל–סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T05:48:34+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T05:48:34+00:00",
     "last_update_at": "2026-12-11T05:48:34+00:00",
     "what_is_not_verified": "פרטי העצור והמיקום המדויק אינם מפורטים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-army-detains-young-man-after-midnight-incursion-in-southern-syria/4155274",
       "published_at": "2026-12-11T05:48:34+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12111145-08",
     "title": "נאום ראש ממשלת לבנון על ריבונות המדינה וסוגיית חומרי הנפץ",
     "summary": "ראש ממשלת לבנון נואף סלאם הדגיש כי החלטות מלחמה ושלום מסורות אך ורק למוסדות המדינה ודחה טענות לאי-חוקיות החלטת הממשלה להעביר את תיק חומרי הנפץ למועצה המשפטית.",
     "axis": "פנים-לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T15:48:03+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T15:48:03+00:00",
     "last_update_at": "2026-12-10T15:48:03+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/972007/pm-salam-reaffirms-governments-commitment-to-state-sovereignty-rejects/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972007",
       "published_at": "2026-12-10T15:48:03+00:00"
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
     "id": "NORTH-12111145-09",
     "title": "שיגור מיירט צה\"ל לעבר מטרה אווירית חשודה בדרום סוריה",
     "summary": "דובר צה\"ל עדכן כי שוגר מיירט לעבר מטרה אווירית חשודה שזוהתה בשמי דרום סוריה ללא הפעלת התרעות. במקביל דווח על תגבור כוננות ביישובים סמוכים.",
     "axis": "ישראל–סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T14:44:50+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T14:44:50+00:00",
     "last_update_at": "2026-12-10T15:11:21+00:00",
     "what_is_not_verified": "סוג המטרה האווירית והאם היירוט הצליח לא צוינו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95302",
       "published_at": "2026-12-10T15:11:21+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95301",
       "published_at": "2026-12-10T14:46:16+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25805",
       "published_at": "2026-12-10T14:44:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12111145-10",
     "title": "היערכות לפתיחת שדה התעופה בקמישלי בצפון-מזרח סוריה",
     "summary": "רשות התעופה האזרחית בסוריה הודיעה כי שדה התעופה הבינלאומי בקמישלי מוכן ביותר מ-95% לקראת פתיחה רשמית לטיסות פנים וטיסות בינלאומיות.",
     "axis": "סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T20:29:38+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-10T20:29:38+00:00",
     "last_update_at": "2026-12-10T20:29:38+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/qamishli-airport-nears-reopening-as-readiness-exceeds-95/",
       "published_at": "2026-12-10T20:29:38+00:00"
      }
     ],
     "places": [
      {
       "name": "קמישלי, סוריה",
       "lat": 37.0496,
       "lon": 41.2307
      }
     ]
    }
   ],
   "not_verified": [
    "סוג המטרה האווירית שיורטה בדרום סוריה ותוצאות היירוט",
    "זהות הצעיר שנעצר בפשיטת צה\"ל בדרום סוריה ומניע המעצר",
    "היקף הנזק או הנפגעים בהפגזה בחדת'א ובפיצוץ בזוטר א-שרקיה"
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
     "value": 3.2828,
     "unit": "ILS",
     "change_pct": 0.19,
     "source_id": "src_ecb",
     "as_of": "2026-12-10T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "קיום תרגיל אוגדתי מתוכנן מראש לבחינת מוכנות לאיומי חדירה, רקטות וכטב\"מים בצפון",
      "שיגור מיירט לעבר מטרה חשודה שנצפתה בדרום סוריה להסרת איום מיידי"
     ],
     "inferred": [
      "שימור חופש הפעולה הצבאי ומרחב החיץ בדרום לבנון ובדרום סוריה למניעת התבססות מחודשת של גורמי טרור"
     ],
     "forecast": [
      "המשך פעילות סיכול נקודתית קרקעית ואווירית לאורך גבולות סוריה ולבנון תוך הגברת מוכנות כוחות צה\"ל בצפון"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "התרעה לממשלת לבנון כי כוח ההכרעה יוחזר לרחוב ואי-הישארות אף גורם שלטוני בכיסאו אם תתקבלנה החלטות נגד ההתנגדות",
      "המשך מחאות 'יום הזעם' עקב העברת חקירת חומרי הנפץ למועצה המשפטית"
     ],
     "inferred": [
      "הפעלת לחץ אזרחי וצבאי על הממשלה הלבנונית כדי למנוע את פירוקו מנכסיו ומחופש פעולתו לאחר המלחמה"
     ],
     "forecast": [
      "החרפת העימותים הפנימיים ברחובות ביירות וסביבתה מול כוחות הביטחון של צבא לבנון"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "השארת סמכויות מלחמה ושלום בלעדית בידי מוסדות המדינה והחלת ריבונות על כל השטח לפי הסכם טאיף",
      "העברת תיק חומרי הנפץ בדהר אל-בידר לטיפול מערכת המשפט ושמירה על ביטחון הציבור"
     ],
     "inferred": [
      "ניסיון לדחוק את מעמדו העצמאי של חזבאללה ולהפגין משילות מול לחצים בינלאומיים ופנימיים"
     ],
     "forecast": [
      "קושי ממשי באכיפת סמכויות מול התנגדות עממית ומאורגנת של חזבאללה ללא גלישה להתנגשות אלימה"
     ]
    },
    {
     "actor": "טורקיה",
     "declared": [
      "תמיכה מלאה במעבר הפוליטי בסוריה, באחדותה הטריטוריאלית ובבניית מוסדותיה השלטוניים"
     ],
     "inferred": [
      "הבטחת השפעה גיאו-פוליטית מרכזית בעיצוב המשטר והשלטון החדש בסוריה ומניעת התבססות גורמים עוינים לאנקרה"
     ],
     "forecast": [
      "המשך ביקורים רשמיים והעמקת הסיוע המוסדי והכלכלי לממשל החדש בסוריה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/11/aje-onl-nf_lebanese-army-launch-flares-pro-hezbollah-protests-111226?traffic_source=rss",
     "accessed_at": "2026-12-11T11:45:54+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/161597/",
     "accessed_at": "2026-12-11T11:45:54+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/israeli-army-detains-young-man-after-midnight-incursion-in-southern-syria/4155274",
     "accessed_at": "2026-12-11T11:45:54+00:00"
    },
    {
     "source_id": "src_dailysabah",
     "url": "https://www.dailysabah.com/politics/turkish-parliamentary-speaker-lawmakers-set-to-visit-syria/news",
     "accessed_at": "2026-12-11T11:45:54+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/qamishli-airport-nears-reopening-as-readiness-exceeds-95/",
     "accessed_at": "2026-12-11T11:45:54+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/lebanon-news/972007/pm-salam-reaffirms-governments-commitment-to-state-sovereignty-rejects/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-972007",
     "accessed_at": "2026-12-11T11:45:54+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/iran-seeks-save-energy-new-israel-govt-sworn",
     "accessed_at": "2026-12-11T11:45:54+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135128",
     "accessed_at": "2026-12-11T11:45:54+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50344",
     "accessed_at": "2026-12-11T11:45:54+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25805",
     "accessed_at": "2026-12-11T11:45:54+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95301",
     "accessed_at": "2026-12-11T11:45:54+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-10T17:23:54+00:00",
  "changes": {
   "NORTH-12111145-01": {
    "kind": "new"
   },
   "NORTH-12111145-02": {
    "kind": "possible",
    "prev": "תקיפות והפצצות של ישראל באזור זואר אל-שרקיא בדרום לבנון",
    "score": 0.467
   },
   "NORTH-12111145-03": {
    "kind": "new"
   },
   "NORTH-12111145-04": {
    "kind": "possible",
    "prev": "חידוש שיחות צבאיות בחסות אמריקאית בין לבנון לישראל",
    "score": 0.633
   },
   "NORTH-12111145-05": {
    "kind": "new"
   },
   "NORTH-12111145-06": {
    "kind": "new"
   },
   "NORTH-12111145-07": {
    "kind": "new"
   },
   "NORTH-12111145-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "דחיית ישיבת ממשלת לבנון בעקבות חסימות כבישים על ידי תומכי חיזבאללה",
    "score": 0.817
   },
   "NORTH-12111145-09": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "שיגור מיירט לעבר מטרה אווירית בדרום סוריה",
    "score": 1.0
   },
   "NORTH-12111145-10": {
    "kind": "new"
   }
  }
 }
};
