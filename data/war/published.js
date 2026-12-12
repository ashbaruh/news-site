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
  "draft": "drafts/iran/2026-12-12T0340__iran-202612120340.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-12T03:40:27+00:00",
   "window": {
    "from": "2026-12-11T03:40:27+00:00",
    "to": "2026-12-12T03:40:27+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "iran-202612120340"
   },
   "summary": "העימות בין איראן לבין ארה\"ב וישראל מתאפיין בהמשך לחימה ישירה, הכוללת סגר ימי אמריקני מתמשך בים הערבי וטענות איראניות ליירוט כלי טיס של ארה\"ב. הזירה הימית במצר הורמוז מתוחה עם תקריות ירי ואיומים מצד איראן על נתיבי השיט, לצד סגירת מעברי גבול מצידה של עיראק. בישראל חל חילוף שלטוני המלווה בדיונים על נחיצות תקיפה מיידית באיראן, בעוד המשטר בטהראן מתמודד עם השלכות תשתיתיות ונזקים כלכליים של המלחמה.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ",
     "status": "מתיחות ביטחונית גבוהה ואיומים על ספינות סוחר לצד פגיעה במכלית"
    },
    {
     "name": "המערכה הימית מול ארה\"ב",
     "status": "אכיפת מצור ימי פעיל של צבא ארה\"ב והסטת עשרות כלי שיט מסחריים"
    },
    {
     "name": "הזירה האווירית בדרום איראן",
     "status": "הפלת כטבמים על פי טענות איראניות"
    },
    {
     "name": "ציר עיראק-איראן",
     "status": "צעדי הגבלה עיראקיים על הגבול וסגירת מעברים תחת לחץ אמריקני"
    }
   ],
   "events": [
    {
     "id": "IRAN-12120340-01",
     "title": "פגיעת קליע לא מזוהה במכלית במצר הורמוז",
     "summary": "מכלית שיצאה ממצר הורמוז נפגעה מקליע לא ידוע מול חופי עומאן, לא דווח על נפגעים או נזק סביבתי.",
     "axis": "איראן - שיט בינלאומי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-12T00:45:45+00:00",
     "last_update_at": "2026-12-12T00:45:45+00:00",
     "what_is_not_verified": "זהות הקליע והגורם ששיגר אותו אינם ידועים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/tanker-struck-unknown-projectile-near-strait-hormuz-ukmto-says",
       "published_at": "2026-12-12T00:45:45+00:00"
      }
     ],
     "places": [
      {
       "name": "ח'סב, עומאן",
       "lat": 26.1841,
       "lon": 56.247
      },
      {
       "name": "מצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12120340-02",
     "title": "הפלת כטבמים אמריקניים בדרום איראן",
     "summary": "משמרות המהפכה הודיעו כי יירטו שלושה כטבמי תקיפה מתקדמים של ארצות הברית בדרום המדינה.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T22:15:36+00:00",
     "last_update_at": "2026-12-11T22:15:36+00:00",
     "what_is_not_verified": "אין אימות עצמאי להפלת הכטבמים מעבר לטענת משמרות המהפכה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irgc-says-it-downed-us-drones-southern-iran",
       "published_at": "2026-12-11T22:15:36+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12120340-03",
     "title": "אכיפת סגר ימי אמריקני על איראן",
     "summary": "פיקוד המרכז האמריקני הודיע כי הסיט 170 כלי שיט מסחריים מאז החלת הסגר הימי ביולי.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-12T00:01:18+00:00",
     "last_update_at": "2026-12-12T00:01:18+00:00",
     "what_is_not_verified": "אין אימות עצמאי לנתוני ההסטה של פיקוד המרכז",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_3058d60e815e3182",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/centcom-claims-170-vessels-redirected-during-iran-naval-blockade",
       "published_at": "2026-12-12T00:01:18+00:00"
      }
     ],
     "places": [
      {
       "name": "הים הערבי",
       "lat": 20.0,
       "lon": 65.0
      }
     ]
    },
    {
     "id": "IRAN-12120340-04",
     "title": "איום איראני לחסימת מצר הורמוז לספינות הפוקדות נמלים בישראל",
     "summary": "רשות מצר המפרץ של איראן הודיעה כי ספינות שיעגנו בישראל מינואר 2027 לא יורשו לעבור במצר הורמוז למשך שנתיים.",
     "axis": "איראן - ישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T02:43:32+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T02:43:32+00:00",
     "last_update_at": "2026-12-11T03:40:27+00:00",
     "what_is_not_verified": "מידת יכולת האכיפה בפועל של האיסור המתוכנן",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50363",
       "published_at": "2026-12-11T02:43:32+00:00"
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
     "id": "IRAN-12120340-05",
     "title": "השבתת מוסדות באיראן בעקבות משבר אנרגיה ונזקי מלחמה",
     "summary": "הרשויות באיראן הכריזו על ימי השבתה למערכת החינוך ולמוסדות ציבוריים עקב מחסור בגז שמקורו בנזקי מלחמה ועיצומים.",
     "axis": "איראן - פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T14:27:28+00:00",
     "last_update_at": "2026-12-11T20:46:33+00:00",
     "what_is_not_verified": "היקף ההשפעה המדויק של נזקי המלחמה מול גורמי מזג האוויר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-announces-second-shutdown-saturday-face-gas-shortages-flu-spread",
       "published_at": "2026-12-11T20:46:33+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-announces-second-shutdown-saturday-face-gas-shortages-flu-spread",
       "published_at": "2026-12-11T20:32:13+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261211-iran-declares-new-public-holiday-to-save-energy-as-war-exacerbates-shortages",
       "published_at": "2026-12-11T14:27:28+00:00"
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
     "id": "IRAN-12120340-06",
     "title": "דיוני חפיפה בישראל בנושא תקיפה באיראן",
     "summary": "נתניהו הפעיל לחץ על איזנקוט לבצע תקיפה מיידית באיראן, אך ראש הממשלה הנכנס לא השתכנע מהצורך המיידי לפעולה כזו.",
     "axis": "ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T14:16:14+00:00",
     "last_update_at": "2026-12-12T02:15:33+00:00",
     "what_is_not_verified": "פרטי השיחות הסגורות מבוססים על הדלפות עיתונאיות ולא על הודעה רשמית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/handover-meeting-netanyahu-urges-eisenkot-attack-iran-immediately",
       "published_at": "2026-12-12T02:15:33+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612112068",
       "published_at": "2026-12-11T19:46:11+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/politics/article/22045822",
       "published_at": "2026-12-11T14:16:14+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12120340-07",
     "title": "סגירת מעברי גבול בין עיראק לאיראן",
     "summary": "עיראק החלה בסגירת מעברי גבול עם איראן באזור כורדיסטן, פעולה שבאיראן מפרשים כלחץ בהובלה אמריקנית.",
     "axis": "איראן - עיראק / ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T17:25:59+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-11T17:25:59+00:00",
     "last_update_at": "2026-12-11T17:25:59+00:00",
     "what_is_not_verified": "מידת המעורבות האמריקנית הישירה בהחלטה העיראקית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261211-iraq-closes-kurdistan-border-crossings-iran",
       "published_at": "2026-12-11T17:25:59+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12120340-08",
     "title": "הערכת סבא\"א לגבי מצב תוכנית הגרעין האיראנית",
     "summary": "מנכ\"ל סוכנות האנרגיה האטומית טען כי התקיפות שהחלו בפברואר לא פגעו מהותית בתוכנית הגרעין וכי המגעים לפינוי האורניום הוקפאו.",
     "axis": "איראן - ישראל / ארה\"ב",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-11T16:46:17+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-11T16:46:17+00:00",
     "last_update_at": "2026-12-11T16:46:17+00:00",
     "what_is_not_verified": "סטטוס המגעים בפועל ומצב מתקני הגרעין במדויק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22046254",
       "published_at": "2026-12-11T16:46:17+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מקור הקליע שפגע במכלית ליד מצר הורמוז",
    "טענת משמרות המהפכה בדבר יירוט שלושה כטבמים אמריקניים מדגם דרקון אדום",
    "הדיווחים על חילופי הדברים המדויקים בשיחת החפיפה בין נתניהו לאיזנקוט",
    "ההקפאה המלאה של המגעים לפינוי האורניום המועשר מאיראן"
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
      "שמירה על גבולות המדינה והגנה על הריבונות הטריטוריאלית מפני תוקפנות",
      "איסור מעבר במצר הורמוז לספינות שסוחרות עם נמלים ישראליים"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי וביטחוני במרחב הימי כדי לסדוק את הסגר האמריקני",
      "בלימת שחיקת השפעתה הפוליטית והביטחונית בשטחי עיראק"
     ],
     "forecast": [
      "המשך ניסיונות תקיפה ושיבוש של כלי שיט במצר הורמוז ובסביבתו",
      "החרפת אמצעי החיסכון וההשבתות במשק המקומי עקב המחסור בדלקים"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "אכיפת סגר ימי הדוק ומניעת מעבר כלי שיט להבטחת הציות להנחיות",
      "הגבלת גישת מפעלי תעשייה באיראן להון ולחומרי גלם"
     ],
     "inferred": [
      "החלשת יכולתה הכלכלית והצבאית של איראן מבלי להגיע להכרעה יבשתית כוללת",
      "ניתוק הקשרים הכלכליים והביטחוניים בין בגדאד לטהראן"
     ],
     "forecast": [
      "המשך פעילות אכיפה ימית מוגברת בים הערבי ובמפרץ",
      "הפעלת סנקציות ממוקדות נוספות על מפרי עיצומים ורשתות הברחה"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "שמירה על יכולת הרתעה והגנה עצמית מול איומים אזוריים"
     ],
     "inferred": [
      "שימור אופציית הפעולה הצבאית נגד פרויקט הגרעין האיראני תוך בחינת עיתויה",
      "המשך תיאום אסטרטגי הדוק עם פיקוד המרכז של צבא ארה\"ב"
     ],
     "forecast": [
      "המשך היערכות ביטחונית גבוהה מחשש להתלקחות מחודשת עם טהראן",
      "שקילה מחדש של מועד המהלכים הצבאיים הישירים תחת הממשל החדש"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/iran-announces-second-shutdown-saturday-face-gas-shortages-flu-spread",
     "accessed_at": "2026-12-12T03:40:27+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261211-iraq-closes-kurdistan-border-crossings-iran",
     "accessed_at": "2026-12-12T03:40:27+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612112068",
     "accessed_at": "2026-12-12T03:40:27+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22046254",
     "accessed_at": "2026-12-12T03:40:27+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/handover-meeting-netanyahu-urges-eisenkot-attack-iran-immediately",
     "accessed_at": "2026-12-12T03:40:27+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50363",
     "accessed_at": "2026-12-12T03:40:27+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-11T15:40:32+00:00",
  "changes": {
   "IRAN-12120340-01": {
    "kind": "possible",
    "prev": "לגלוג של משמרות המהפכה על פיקוד המרכז האמריקאי בנוגע למצר הורמוז",
    "score": 0.467
   },
   "IRAN-12120340-02": {
    "kind": "new"
   },
   "IRAN-12120340-03": {
    "kind": "new"
   },
   "IRAN-12120340-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "הודעת איראן על איסור מעבר במצר הורמוז לאוניות הפוקדות נמלים בישראל",
    "score": 1.0
   },
   "IRAN-12120340-05": {
    "kind": "new"
   },
   "IRAN-12120340-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "דיונים בצמרת המדינית והביטחונית בישראל על איום איראן",
    "score": 1.0
   },
   "IRAN-12120340-07": {
    "kind": "possible",
    "prev": "ביקור שר החוץ של איראן בעיראק לדיון בסוגיות גבולות וביטחון",
    "score": 0.467
   },
   "IRAN-12120340-08": {
    "kind": "same",
    "from": "assessment",
    "to": "assessment",
    "prev": "הערכת סבא\"א בנוגע לתוכנית הגרעין האיראנית בעקבות המלחמה",
    "score": 0.65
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
