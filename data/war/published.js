/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-12T0041__yemen-202612120041.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-12T00:41:45+00:00",
   "window": {
    "from": "2026-12-11T00:41:45+00:00",
    "to": "2026-12-12T00:41:45+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612120041"
   },
   "summary": "הלחימה בתימן ובחזית מול סעודיה התחדשה והסלימה משמעותית, עם שיגור טילים ומל\"טים מצד החות'ים לעבר יעדים בסעודיה ותקיפות נגד של הקואליציה בראשות סעודיה בתוך תימן. במקביל, מתנהלים קרבות קשים ומצור סביב העיר הסטרטגית תעז, היוצרים משבר הומניטרי חמור.",
   "fronts": [
    {
     "name": "החזית הסעודית-חות'ית",
     "status": "פעילה ומתלקחת"
    },
    {
     "name": "החזית הפנים-תימנית בתעז",
     "status": "פעילה ומוסלמת"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12120041-01",
     "title": "יירוט טילים לעבר ריאד",
     "summary": "הקואליציה בהובלת סעודיה הודיעה כי כוחותיה יירו והשמידו שני טילים בליסטיים שנורו לעבר הבירה ריאד.",
     "axis": "הזירה הסעודית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T22:09:41+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T22:09:41+00:00",
     "last_update_at": "2026-12-12T00:30:24+00:00",
     "what_is_not_verified": "האם שוגרו טילים נוספים שאינם מדווחים רשמית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_b4f5a87f3ff29aa6",
       "url": "https://www.al-monitor.com/originals/2026/12/saudi-led-coalition-intercepts-two-houthi-missiles-fired-riyadh",
       "published_at": "2026-12-12T00:30:24+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_b4f5a87f3ff29aa6",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/12/iran-war-live-houthi-missiles-target-riyadh-as-yemen-fighting-escalates?traffic_source=rss",
       "published_at": "2026-12-12T00:00:00+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_b4f5a87f3ff29aa6",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-says-missiles-intercepted-near-riyadh",
       "published_at": "2026-12-11T23:11:35+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_c3c182fdf80c7114",
       "url": "https://www.sabanew.net/viewstory/157556",
       "published_at": "2026-12-11T22:09:41+00:00"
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
     "id": "YEMEN-12120041-02",
     "title": "איומי פינוי ואזהרות חות'יות נגד סעודיה",
     "summary": "החות'ים קראו לפינוי של אזורים שונים בריאד ובנמל ג'דה לקენת פעולות צבאיות מתוכננות.",
     "axis": "הזירה הסעודית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T17:09:44+00:00",
     "last_update_at": "2026-12-12T00:30:24+00:00",
     "what_is_not_verified": "היקף הנזקים האמיתי במטרות שהותקפו בסעודיה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/saudi-led-coalition-intercepts-two-houthi-missiles-fired-riyadh",
       "published_at": "2026-12-12T00:30:24+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-attacks-riyadh-financial-district-jeddah-port",
       "published_at": "2026-12-11T21:46:31+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-issue-evacuation-warnings-after-saudi-strikes-yemen",
       "published_at": "2026-12-11T17:09:44+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "ג'דה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      }
     ]
    },
    {
     "id": "YEMEN-12120041-03",
     "title": "לחימה והסלמה סביב העיר תעז",
     "summary": "עימותים קשים התרחשו בפריפריה של העיר תעז, והביאו לנפגעים רבים בקרב כוחות הממשלה והחות'ים.",
     "axis": "הזירה הפנים-תימנית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T12:14:19+00:00",
     "last_update_at": "2026-12-12T00:00:00+00:00",
     "what_is_not_verified": "מספר האבדות המדויק לכל צד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/12/iran-war-live-houthi-missiles-target-riyadh-as-yemen-fighting-escalates?traffic_source=rss",
       "published_at": "2026-12-12T00:00:00+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/157555",
       "published_at": "2026-12-11T22:02:45+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/100-dead-clashes-besieged-yemens-taiz-military-sources",
       "published_at": "2026-12-11T12:14:19+00:00"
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
     "id": "YEMEN-12120041-04",
     "title": "תקיפות אוויריות של הקואליציה בתימן",
     "summary": "מטוסי הקואליציה בהובלת סעודיה תקפו מספר מחוזות ואזורים בתימן, וגרמו לנפגעים אזרחיים לפי גורמים שונים.",
     "axis": "הזירה הפנים-תימנית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T18:48:15+00:00",
     "last_update_at": "2026-12-11T18:50:01+00:00",
     "what_is_not_verified": "המספר המדויק של התקיפות והאם כל המטרות היו אזרחיות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-accuse-saudi-launching-more-100-strikes-civilian-areas",
       "published_at": "2026-12-11T18:50:01+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-air-strikes-detention-centre-kill-28-people-yemens-saada-report",
       "published_at": "2026-12-11T18:48:15+00:00"
      }
     ],
     "places": [
      {
       "name": "צעדה, תימן",
       "lat": 16.9409,
       "lon": 43.763
      },
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    },
    {
     "id": "YEMEN-12120041-05",
     "title": "יירוט כלי טיס בלתי מאויש מעל מערב סעודיה",
     "summary": "הקואליציה בהובלת סעודיה דיווחה על יירוט מל\"ט חות'י מעל מערב סעודיה.",
     "axis": "הזירה הסעודית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T05:58:11+00:00",
     "last_update_at": "2026-12-11T17:09:44+00:00",
     "what_is_not_verified": "פרטים נוספים על סוג המל\"ט ומקום נפילת החלקים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_2877542e1dc95cc7",
       "url": "https://www.newarab.com/news/houthis-issue-evacuation-warnings-after-saudi-strikes-yemen",
       "published_at": "2026-12-11T17:09:44+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_2877542e1dc95cc7",
       "url": "https://www.sabanew.net/viewstory/157522",
       "published_at": "2026-12-11T05:58:11+00:00"
      }
     ],
     "places": [
      {
       "name": "מערב סעודיה",
       "lat": 6.9117,
       "lon": 79.8688
      }
     ]
    }
   ],
   "not_verified": [
    "מספר הנפגעים המדויק בתקיפות האוויריות והקרקעיות",
    "היקף הנזק המדויק במתקנים הכלכליים בריאד ובג'דה",
    "טענות החות'ים על סוגי החימוש המדויקים ששימשו את הקואליציה"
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
     "actor": "החות'ים",
     "declared": [
      "תגובה על תקיפות הקואליציה במידה שווה (נמל תמורת נמל, שדה תעופה תמורת שדה תעופה)",
      "המשך המבצעים הצבאיים נגד סעודיה ומטרותיה"
     ],
     "inferred": [
      "יצירת לחץ צבאי וכלכלי על סעודיה כדי להפסיק את תקיפותיה בתימן",
      "הרחבת השליטה הקרקעית בתוך תימן, בדגש על ערים מפתח כמו תעז"
     ],
     "forecast": [
      "המשך שיגורים לעבר עומק סעודיה",
      "החמרת המצור והלחימה סביב תעז"
     ]
    },
    {
     "actor": "הקואליציה בהובלת סעודיה",
     "declared": [
      "הגנה על שטחי סעודיה ויירוט איומים אוויריים",
      "בלימת התקדמות והתקפות החות'ים בתימן"
     ],
     "inferred": [
      "פגיעה ביכולות הצבאיות של החות'ים באמצעות תקיפות אוויריות נרחבות",
      "תמיכה בכוחות הממשלה התימנית באזורים המותקפים"
     ],
     "forecast": [
      "המשך תקיפות אוויריות נגד תשתיות וריכוזי כוחות חות'יים",
      "הגברת ההגנה האווירית על מתקנים אסטרטגיים בסעודיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/12/iran-war-live-houthi-missiles-target-riyadh-as-yemen-fighting-escalates?traffic_source=rss",
     "accessed_at": "2026-12-12T00:41:45+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-attacks-riyadh-financial-district-jeddah-port",
     "accessed_at": "2026-12-12T00:41:45+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-air-strikes-detention-centre-kill-28-people-yemens-saada-report",
     "accessed_at": "2026-12-12T00:41:45+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/houthis-issue-evacuation-warnings-after-saudi-strikes-yemen",
     "accessed_at": "2026-12-12T00:41:45+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157522",
     "accessed_at": "2026-12-12T00:41:45+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-11T11:44:12+00:00",
  "changes": {
   "YEMEN-12120041-01": {
    "kind": "new"
   },
   "YEMEN-12120041-02": {
    "kind": "new"
   },
   "YEMEN-12120041-03": {
    "kind": "possible",
    "prev": "הלוויית עשרים לוחמי צבא תימן שנפלו בקרבות מול החות'ים במחוז תעז",
    "score": 0.633
   },
   "YEMEN-12120041-04": {
    "kind": "new"
   },
   "YEMEN-12120041-05": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "יירוט שני כלי טיס בלתי מאוישים ששוגרו לעבר ערב הסעודית",
    "score": 1.0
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
  "draft": "drafts/ukraine/2026-12-12T0040__ukraine-202612120040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-12T00:40:27+00:00",
   "window": {
    "from": "2026-12-11T00:40:27+00:00",
    "to": "2026-12-12T00:40:27+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612120040"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה נמשכת בעוצמה גבוהה עם פגיעות מסיביות בתשתיות אנרגיה, הרג אזרחים במתקפות על תחבורה בזפוריז'יה ופעולות סיכול ממוקדות בלב קייב. לצד זאת, מתנהלים מגעים אינטנסיביים בתיווך אמריקני שהובילו לסיכום על עסקת חילופי שבויים נרחבת ולהצעות להפסקות אש זמניות לרגל החגים. במקביל, האיחוד האירופי מקדם עיצומים ארוכי טווח שנועדו להגביר את הלחץ הכלכלי על מוסקבה.",
   "fronts": [
    {
     "name": "חזית העורף האוקראיני והבירה",
     "status": "ספיגת תקיפות בליסטיות נגד תשתיות ופיגועי מכוניות תופת ממוקדים"
    },
    {
     "name": "חזית הדרום (זפוריז'יה וחרסון)",
     "status": "הפצצות כבדות על מתקני אנרגיה ואוטובוסים אזרחיים"
    },
    {
     "name": "חזית מזרח אוקראינה (דונצק)",
     "status": "המשך לחץ צבאי רוסי לכיבוש מלא של המחוז"
    },
    {
     "name": "חזית העומק ברוסיה",
     "status": "תקיפות כטב\"מים אוקראיניות נגד מתקנים ביטחוניים ושדות תעופה"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12120040-01",
     "title": "פיצוץ מכונית תופת בקייב שבו נהרגו קצינים בכירים",
     "summary": "רכב ממולכד התפוצץ במרכז קייב וגרם למותם של ארבעה בני אדם, בהם גנרל בכיר ושני קצינים נוספים בצבא אוקראינה.",
     "axis": "חזית פנים אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T15:48:47+00:00",
     "last_update_at": "2026-12-11T22:41:47+00:00",
     "what_is_not_verified": "זהות המבצעים המדויקת ומידת הקשר הישיר למנגנוני הביטחון הרוסיים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_252b07674be681cb",
       "url": "https://www.ynet.co.il/news/article/b1sqwjfe7l",
       "published_at": "2026-12-11T22:41:47+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_252b07674be681cb",
       "url": "https://www.bbc.co.uk/news/articles/cm782y0v445do?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-11T22:21:56+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_252b07674be681cb",
       "url": "https://kyivindependent.com/ukraine-war-latest-general-officers-killed-in-kyiv-car-bombing-attack-source-says-graphic-content/",
       "published_at": "2026-12-11T18:55:38+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_252b07674be681cb",
       "url": "https://www.bbc.co.uk/news/videos/cqp86rd69d7ko?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-11T16:43:48+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_252b07674be681cb",
       "url": "https://www.theguardian.com/world/2026/dec/11/suspected-car-bomb-kyiv-russia-airstrikes-ukraine",
       "published_at": "2026-12-11T15:48:47+00:00"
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
     "id": "UKRAINE-12120040-02",
     "title": "פגיעת טיל רוסי באוטובוס נוסעים בזפוריז'יה",
     "summary": "מתקפת טילים רוסית פגעה באוטובוס בעיר זפוריז'יה והביאה למותם של עשרים עד עשרים וחמישה בני אדם ולפציעת נוספים.",
     "axis": "חזית הדרום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T15:48:47+00:00",
     "last_update_at": "2026-12-11T22:41:47+00:00",
     "what_is_not_verified": "מספר ההרוגים המדויק, שנע בדיווחים בין עשרים לעשרים וחמישה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/b1sqwjfe7l",
       "published_at": "2026-12-11T22:41:47+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cm782y0v445do?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-11T22:21:56+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-general-officers-killed-in-kyiv-car-bombing-attack-source-says-graphic-content/",
       "published_at": "2026-12-11T18:55:38+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/11/suspected-car-bomb-kyiv-russia-airstrikes-ukraine",
       "published_at": "2026-12-11T15:48:47+00:00"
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
     "id": "UKRAINE-12120040-03",
     "title": "הסכם עקרוני על חילופי שבויים בהיקף נרחב והפסקות אש עונתיות",
     "summary": "הושגו הבנות לקראת שחרור הדדי של 1,702 שבויים מכל צד, לצד הצעות להפסקת אש זמנית לתקופת השנה החדשה וחג המולד.",
     "axis": "מגעים מדיניים ומשא ומתן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T17:32:45+00:00",
     "last_update_at": "2026-12-11T23:28:01+00:00",
     "what_is_not_verified": "מועדי הביצוע הסופיים של חילופי השבויים ומידת היישום המעשי של הפסקות האש.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2233979",
       "published_at": "2026-12-11T23:28:01+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/trump-zelensky-announce-largest-prisoner-exchange-of-russias-war/",
       "published_at": "2026-12-11T22:42:44+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2233969",
       "published_at": "2026-12-11T22:06:38+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/zelensky-trump-hold-phone-call-following-holiday-ceasefire-announcement/",
       "published_at": "2026-12-11T19:51:53+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/11/8067380/",
       "published_at": "2026-12-11T19:15:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/11/8067373/",
       "published_at": "2026-12-11T17:56:00+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135141",
       "published_at": "2026-12-11T17:46:31+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50386",
       "published_at": "2026-12-11T17:32:45+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12120040-04",
     "title": "אישור חבילת סנקציות חדשה של האיחוד האירופי נגד רוסיה",
     "summary": "שגרירי מדינות האיחוד האירופי סיכמו את חבילת הסנקציות העשרים ושתיים, הכוללת מגבלות אנרגיה, חסימות קריפטו ואיסור כניסה לאנשי צבא רוסים לשלוש שנים.",
     "axis": "הזירה המדינית-כלכלית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T18:26:00+00:00",
     "last_update_at": "2026-12-11T19:54:53+00:00",
     "what_is_not_verified": "פרטי האישור הסופי של שרי החוץ שנקבע למועד מאוחר יותר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_ed0e1911f3781495",
       "url": "https://meduza.io/en/news/2026/12/11/denmark-wanted-tougher-limits-on-visas-for-russian-tourists-euronews-reports-but-the-eu-s-new-sanctions-package-bans-only-russian-soldiers-for-now",
       "published_at": "2026-12-11T19:54:53+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_ed0e1911f3781495",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/11/8067377/",
       "published_at": "2026-12-11T18:26:00+00:00"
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
     "id": "UKRAINE-12120040-05",
     "title": "תקיפות והשבתת תחנת הכוח המשולבת בחרסון",
     "summary": "הפצצות כבדות של כוחות רוסיים על תחנת הכוח בחרסון גרמו להשבתתה המלאה לקראת עונת החורף, והרשויות המקומיות קראו למשפחות להתפנות מהאזור.",
     "axis": "חזית הדרום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T19:23:48+00:00",
     "last_update_at": "2026-12-11T23:55:00+00:00",
     "what_is_not_verified": "היקף הנזק המוחלט ויכולת השיקום בפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_770898d2911849ec",
       "url": "https://tass.com/politics/2233981",
       "published_at": "2026-12-11T23:55:00+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_770898d2911849ec",
       "url": "https://meduza.io/en/news/2026/12/11/kherson-s-governor-urges-families-with-children-to-leave-after-russian-attacks-damage-the-city-s-main-source-of-heat",
       "published_at": "2026-12-11T19:23:48+00:00"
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
     "id": "UKRAINE-12120040-06",
     "title": "מתקפת כטב\"מים אוקראינית על מפעל טילים בווליקי נובגורוד",
     "summary": "מפעל לייצור טילים בעיר הרוסית וליקי נובגורוד הותקף בידי כוחות אוקראיניים.",
     "axis": "חזית העומק ברוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T21:36:55+00:00",
     "last_update_at": "2026-12-11T21:36:55+00:00",
     "what_is_not_verified": "היקף הנזק המדויק שנגרם למתקן הצבאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50391",
       "published_at": "2026-12-11T21:36:55+00:00"
      }
     ],
     "places": [
      {
       "name": "וליקי נובגורוד, רוסיה",
       "lat": 58.521,
       "lon": 31.2758
      }
     ]
    },
    {
     "id": "UKRAINE-12120040-07",
     "title": "פגיעות ברשת התשתיות ובגשרים בקייב ובדניפרו",
     "summary": "מטחי טילים בליסטיים רוסיים פגעו במטרות תשתית וגשרים מרכזיים בקייב ובדניפרו, וגרמו לשיבושים באספקת המים והחשמל.",
     "axis": "חזית העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T01:19:41+00:00",
     "last_update_at": "2026-12-11T01:19:41+00:00",
     "what_is_not_verified": "משך הזמן שיידרש לתיקון הפגיעה בגשר הדרומי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/11/ukraine-war-briefing-ballistic-missiles-kyiv-dnipro-putin-annual-conference",
       "published_at": "2026-12-11T01:19:41+00:00"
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
      }
     ]
    }
   ],
   "not_verified": [
    "{'text': 'זהות מבצעי פיצוץ הרכב הממולכד בקייב והנתיב המדויק שבו הופעלו.'}",
    "{'text': \"מספר הנפגעים המדויק בתקיפת האוטובוס בזפוריז'יה.\"}",
    "{'text': 'המועד הסופי וההסכמה ההדדית המלאה ליישום הפסקות האש סביב מועדי החגים.'}",
    "{'text': 'היקף הנזק במפעל הטילים בווליקי נובגורוד.'}"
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
     "actor": "רוסיה",
     "declared": [
      "שחרור מלא ושליטה מוחלטת במחוז דונצק",
      "שימור היוזמה האסטרטגית בשדה הקרב והמשך המערכה הצבאית עד השגת יעדיה"
     ],
     "inferred": [
      "פגיעה שיטתית במערך האנרגיה האוקראיני כדי לכפות ויתורים בחורף",
      "שימוש בערוצי משא ומתן מול ארצות הברית לשבירת הבידוד המדיני"
     ],
     "forecast": [
      "המשך ריכוז מאמץ התקפי במזרח תוך תקיפות מרוחקות על רשת החשמל והמים"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "החזרת כלל השבויים המוחזקים בידי רוסיה",
      "החרפת הסנקציות הבינלאומיות על מוסקבה לעצירת המלחמה"
     ],
     "inferred": [
      "העברת הלחימה לעומק השטח הרוסי באמצעות פגיעה בבסיסים ובמפעלי נשק",
      "רתימת הממשל האמריקני להפעלת לחץ ישיר להפסקות אש זמניות"
     ],
     "forecast": [
      "המשך הגנה על מרכזי האוכלוסייה והתשתיות לצד ניסיונות לשמר ערוצי תמיכה מערביים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cm782y0v445do?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-12T00:40:27+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/11/ukraine-war-briefing-ballistic-missiles-kyiv-dnipro-putin-annual-conference",
     "accessed_at": "2026-12-12T00:40:27+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/zelensky-trump-hold-phone-call-following-holiday-ceasefire-announcement/",
     "accessed_at": "2026-12-12T00:40:27+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/11/kherson-s-governor-urges-families-with-children-to-leave-after-russian-attacks-damage-the-city-s-main-source-of-heat",
     "accessed_at": "2026-12-12T00:40:27+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/11/8067377/",
     "accessed_at": "2026-12-12T00:40:27+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2233981",
     "accessed_at": "2026-12-12T00:40:27+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135141",
     "accessed_at": "2026-12-12T00:40:27+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50391",
     "accessed_at": "2026-12-12T00:40:27+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/b1sqwjfe7l",
     "accessed_at": "2026-12-12T00:40:27+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-11T11:40:25+00:00",
  "changes": {
   "UKRAINE-12120040-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פיצוץ מכונית תופת במרכז קייב",
    "score": 1.0
   },
   "UKRAINE-12120040-02": {
    "kind": "new"
   },
   "UKRAINE-12120040-03": {
    "kind": "new"
   },
   "UKRAINE-12120040-04": {
    "kind": "new"
   },
   "UKRAINE-12120040-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעות בפצצות דואות בתחנת הכוח והחום בחרסון",
    "score": 1.0
   },
   "UKRAINE-12120040-06": {
    "kind": "new"
   },
   "UKRAINE-12120040-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "מתקפה רוסית נרחבת באמצעות טילים וכטבמים על קייב ו-12 מחוזות באוקראינה",
    "score": 1.0
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-12T0043__north-202612120043.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-12T00:43:00+00:00",
   "window": {
    "from": "2026-12-11T00:43:00+00:00",
    "to": "2026-12-12T00:43:00+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612120043"
   },
   "summary": "בזירה הצפונית מתנהל עימות מתמשך בדרום לבנון הכולל תקיפות של צה\"ל, לצד מחאות רחבות של חיזבאללה ותומכיו נאחע החלטות ממשלת לבנון נגד פעילותו הצבאית. בסוריה, נרשמות פעילויות צבאיות קרקעיות של צה\"ל בדרום המדינה המגונות על ידי דמשק, וכן הידוק שיתוף פעולה בין סוריה, ירדן וארצות הברית סביב המצב באזור.",
   "fronts": [
    {
     "name": "החזית הלבנונית",
     "status": "פעיל - הפגנות, עימותים פנימיים ותקיפות צה\"ל"
    },
    {
     "name": "החזית הסורית",
     "status": "פעיל - פשיטות צה\"ל, דרישות נסיגה ופעילות מטה משותף"
    }
   ],
   "events": [
    {
     "id": "NORTH-12120043-01",
     "title": "רכב דורס מפגיני חיזבאללה בביירות",
     "summary": "…",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-12T00:03:47+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T00:03:47+00:00",
     "last_update_at": "2026-12-12T00:03:47+00:00",
     "what_is_not_verified": "הפרטים המלאים על מצב הנפגעים אינם מאומתים במלואם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_src_tg_carmel",
       "url": "https://t.me/alexmehacarmel/50398",
       "published_at": "2026-12-12T00:03:47+00:00"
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
     "id": "NORTH-12120043-02",
     "title": "הפגנות ועימותים של תומכי חיזבאללה בלבנון",
     "summary": "תומכי חיזבאללה מוחים במוקדים שונים בלבנון, כולל מול מטה ממשלת לבנון בביירות ובפרברים נגד החלטות הממשלה.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T17:44:28+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T17:44:28+00:00",
     "last_update_at": "2026-12-11T20:39:16+00:00",
     "what_is_not_verified": "היקף הנזק המדויק מזיקוקי התבערה והעימותים אינו מאומת לחלוטין.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_50ded9dda04cc1f6",
       "url": "https://www.aa.com.tr/en/middle-east/hezbollah-supporters-clash-with-security-forces-outside-lebanon-s-government-headquarters/4156319",
       "published_at": "2026-12-11T20:39:16+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_50ded9dda04cc1f6",
       "url": "https://t.me/abualiexpress/135145",
       "published_at": "2026-12-11T19:23:47+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_50ded9dda04cc1f6",
       "url": "https://english.almanar.com.lb/article/161837/",
       "published_at": "2026-12-11T18:34:31+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_50ded9dda04cc1f6",
       "url": "https://www.newarab.com/news/hezbollah-protests-spread-christian-suburbs-beirut",
       "published_at": "2026-12-11T17:55:03+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_50ded9dda04cc1f6",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/hezbollah-escalates-amal-closes-ranks-upending-beiruts-bet-its-isolation",
       "published_at": "2026-12-11T17:44:28+00:00"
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
     "id": "NORTH-12120043-03",
     "title": "תקיפות אוויריות וארטילריות של צה\"ל בדרום לבנון",
     "summary": "חיל האוויר הישראלי וכוחות הארטילריה תקפו מספר עיירות וכפרים בדרום לבנון.",
     "axis": "ישראל-לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T16:16:59+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T16:16:59+00:00",
     "last_update_at": "2026-12-11T20:07:51+00:00",
     "what_is_not_verified": "מלוא היקף הנזקים והנפגעים בצד הלבנוני אינו מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_5d8b9d711fbbbc4e",
       "url": "https://english.almanar.com.lb/article/161877/",
       "published_at": "2026-12-11T20:07:51+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_5d8b9d711fbbbc4e",
       "url": "https://t.me/abualiexpress/135144",
       "published_at": "2026-12-11T19:22:08+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_a92c57f118df1ce3",
       "url": "https://english.almanar.com.lb/article/161817/",
       "published_at": "2026-12-11T16:16:59+00:00"
      }
     ],
     "places": [
      {
       "name": "טלוסה, לבנון",
       "lat": 33.2284,
       "lon": 35.4885
      },
      {
       "name": "ברעשית, לבנון",
       "lat": 33.1785,
       "lon": 35.4372
      }
     ]
    },
    {
     "id": "NORTH-12120043-04",
     "title": "כוחות צה\"ל ביצעו פשיטות ומעצרים בדרום סוריה",
     "summary": "כוחות צה\"ל נכנסו לכפר עאבידין בדראע ולאזורים בקוניטרה, ביצעו חיפושים בבתים ועצרו אזרחים סורים ששוחררו בהמשך.",
     "axis": "ישראל-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T13:00:09+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T13:00:09+00:00",
     "last_update_at": "2026-12-11T17:40:21+00:00",
     "what_is_not_verified": "תנאי המעצר המדויקים של העצורים טרם שחרורם אינם מאומתים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_src_enabbaladi",
       "url": "https://english.enabbaladi.net/archives/2026/12/damascus-condemns-israeli-raids-calls-for-detainees-release/",
       "published_at": "2026-12-11T17:40:21+00:00"
      },
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_src_enabbaladi",
       "url": "https://english.enabbaladi.net/archives/2026/12/israel-frees-three-brothers-hours-after-arrest-in-daraa/",
       "published_at": "2026-12-11T13:00:09+00:00"
      }
     ],
     "places": [
      {
       "name": "עאבידין, סוריה",
       "lat": 32.7841,
       "lon": 35.8706
      }
     ]
    }
   ],
   "not_verified": [
    "פרטים מלאים על היקף הנפגעים והנזקים בתקיפות בדרום לבנון",
    "תנאי המעצר המדויקים של התושבים שנעצרו על ידי צה\"ל בדרום סוריה",
    "פרטי היוזמה האמריקאית החדשה לריבונות לבנון"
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
      "מניעת פעילות צבאית של חיזבאללה",
      "שמירת הישגים מרחביים בגבול הצפון"
     ],
     "inferred": [
      "שמירה על חופש פעולה מבצעי בלבנון ובסוריה",
      "הגנה על יישובים באמצעות תרגילים צבאיים נרחבים ותגובה להתפתחויות"
     ],
     "forecast": [
      "המשך כוננות גבוהה בגבול הצפון ותרגול כוחות",
      "המשך החיכוך עם פעילי חיזבאללה במרחב הפנימי בלבנון"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "הגנה על קיומו ועל זכויות ההתנגדות",
      "ביטול החלטות הממשלה המפלילות את הפעילות הצבאית של הארגון"
     ],
     "inferred": [
      "הפעלת לחץ ציבורי ורחוב בלבנון כדי למנוע את יישום החלטות הריבונות והפירוק מנשק",
      "שימור יכולות והפגנת נוכחות מול ממשלת לבנון וצה\"ל"
     ],
     "forecast": [
      "המשך המחאות ופעולות השיבוש בביירות ובאזורים נוספים",
      "שמירת מתח מול הממסד הפוליטי בלבנון"
     ]
    },
    {
     "actor": "סוריה",
     "declared": [
      "שמירה על ריבונות טריטוריאלית ודרישה לנסיגת כוחות זרים",
      "חיזוק מעבר פוליטי, כלכלי וחברתי בתמיכת גורמים בינלאומיים ואזוריים"
     ],
     "inferred": [
      "הידוק שיתופי פעולה אזוריים (כגון עם ירדן וארה\"ב) לייצוב דרום סוריה",
      "התנגדות מדינית ודיפלומטית לפעולות צה\"ל בשטח סוריה"
     ],
     "forecast": [
      "הגשת פניות לגורמים בינלאומיים לאכיפת הסכמי הפרדת הכוחות",
      "המשך תהליכי שיקום והתארגנות של ממשלת המעבר"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/161817/",
     "accessed_at": "2026-12-12T00:43:00+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/hezbollah-supporters-clash-with-security-forces-outside-lebanon-s-government-headquarters/4156319",
     "accessed_at": "2026-12-12T00:43:00+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/israel-frees-three-brothers-hours-after-arrest-in-daraa/",
     "accessed_at": "2026-12-12T00:43:00+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/hezbollah-escalates-amal-closes-ranks-upending-beiruts-bet-its-isolation",
     "accessed_at": "2026-12-12T00:43:00+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/hezbollah-protests-spread-christian-suburbs-beirut",
     "accessed_at": "2026-12-12T00:43:00+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135144",
     "accessed_at": "2026-12-12T00:43:00+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50398",
     "accessed_at": "2026-12-12T00:43:00+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-11T11:45:54+00:00",
  "changes": {
   "NORTH-12120043-01": {
    "kind": "new"
   },
   "NORTH-12120043-02": {
    "kind": "possible",
    "prev": "איומי חזבאללה על ממשלת לבנון והפגנות יום הזעם השני",
    "score": 0.633
   },
   "NORTH-12120043-03": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "הכרזה על תרגיל צבאי נרחב של צה\"ל בצפון ובדרום לבנון",
    "score": 0.65
   },
   "NORTH-12120043-04": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "שיגור מיירט צה\"ל לעבר מטרה אווירית חשודה בדרום סוריה",
    "score": 0.65
   }
  }
 }
};
