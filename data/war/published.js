/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2027-01-01T1841__yemen-202701011841.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2027-01-01T18:41:06+00:00",
   "window": {
    "from": "2026-12-31T18:41:06+00:00",
    "to": "2027-01-01T18:41:06+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202701011841"
   },
   "summary": "הלחימה במחוז תעז שבתימן מסלימה סביב מצור חות'י ממושך, ירי צלפים והפגזות לעבר יעדים עירוניים ומסגדים, מול מתקפת נגד של כוחות צבא תימן ברכסי ההרים המשקיפים על העיר. במקביל, כוחות הקואליציה ממשיכים לסכל איומים ימיים ואוויריים חות'יים, הכוללים שיגור טילי שיוט, כטב\"מים וסירות נפץ. ממשלת תימן מנסה לפגוע בלכידות שורות החות'ים באמצעות חידוש הצעות חנינה כללית ללוחמים עורקים.",
   "fronts": [
    {
     "name": "חזית מחוז תעז ורכסי ההרים הסמוכים",
     "status": "פעילה ומתלקחת, כוללת מצור חות'י, ירי צלפים ופגזים, ומתקפת נגד ממשלתית"
    },
    {
     "name": "הזירה הימית והאווירית (הקואליציה מול החות'ים)",
     "status": "פעילה עם שיגורי טילים, כטב\"מים וסירות נפץ ויירוטם על ידי הקואליציה"
    }
   ],
   "events": [
    {
     "id": "YEMEN-01011841-01",
     "title": "הפגזת מסגדים בעיר תעז במהלך תפילת יום שישי",
     "summary": "החות'ים מואשמים בהפגזת שלושה מסגדים בעיר תעז במהלך תפילת יום שישי, פגיעה שגרמה לפציעת 19 אזרחים ולנפגעים נוספים.",
     "axis": "תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T09:16:45+00:00",
     "last_update_at": "2027-01-01T18:19:04+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק נע בדיווחים בין 19 פצועים לעשרות נפגעים, והחות'ים לא אישרו את ביצוע הירי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_9c5d96b7b5f6029c",
       "url": "https://www.aljazeera.com/news/2027/1/1/government-accuses-houthis-of-shelling-mosque-in-yemens-taiz?traffic_source=rss",
       "published_at": "2027-01-01T18:19:04+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_9c5d96b7b5f6029c",
       "url": "https://www.sabanew.net/viewstory/158732",
       "published_at": "2027-01-01T17:30:31+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_9c5d96b7b5f6029c",
       "url": "https://www.sabanew.net/viewstory/158727",
       "published_at": "2027-01-01T14:46:40+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_9c5d96b7b5f6029c",
       "url": "https://www.sabanew.net/viewstory/158725",
       "published_at": "2027-01-01T14:21:17+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_9c5d96b7b5f6029c",
       "url": "https://www.sabanew.net/viewstory/158720",
       "published_at": "2027-01-01T13:34:26+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_9c5d96b7b5f6029c",
       "url": "https://www.newarab.com/news/israel-kills-20-gaza-iran-host-six-way-talks-avert-war",
       "published_at": "2027-01-01T09:16:45+00:00"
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
     "id": "YEMEN-01011841-02",
     "title": "מתקפת נגד של צבא תימן בהרי משרעה וחדנאן בתעז",
     "summary": "צבא תימן הודיע כי פתח במתקפת נגד באזורי משרעה וחדנאן שברכס ההרים המשקיף על העיר תעז.",
     "axis": "תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T18:19:04+00:00",
     "last_update_at": "2027-01-01T18:19:04+00:00",
     "what_is_not_verified": "תוצאות מתקפת הנגד והיקף השליטה בשטח אינם מאומתים בדיווחים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_66aa21fa7c127ca6",
       "url": "https://www.aljazeera.com/news/2027/1/1/government-accuses-houthis-of-shelling-mosque-in-yemens-taiz?traffic_source=rss",
       "published_at": "2027-01-01T18:19:04+00:00"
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
     "id": "YEMEN-01011841-03",
     "title": "יירוט טיל שיוט, כלי טיס בלתי מאוישים וסירת נפץ ששוגרו על ידי החות'ים",
     "summary": "כוחות הקואליציה הודיעו על יירוט והשמדה של טיל שיוט, שני כלי טיס בלתי מאוישים וסירת נפץ ששוגרו על ידי המיליציה החות'ית.",
     "axis": "זירת תימן והים האדום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T21:01:55+00:00",
     "last_update_at": "2026-12-31T21:01:55+00:00",
     "what_is_not_verified": "המיקום המדויק של השיגור והיירוט, כמו גם זהות המטרות המיועדות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_8f94300e58c63df8",
       "url": "https://www.sabanew.net/viewstory/158702",
       "published_at": "2026-12-31T21:01:55+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-01011841-04",
     "title": "חידוש קריאת ממשלת תימן לחנינה ללוחמים חות'ים שיערקו",
     "summary": "הכוחות המזוינים של ממשלת תימן חידשו את קריאתם ללוחמים בשורות החות'ים לנצל צו חנינה כללי ולערוק, ברקע הלחימה במחוז תעז.",
     "axis": "פוליטי / צבאי תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T21:08:37+00:00",
     "last_update_at": "2026-12-31T23:58:09+00:00",
     "what_is_not_verified": "היקף ההיענות בפועל לקריאות החנינה בקרב הלוחמים החות'ים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_093eb2c9dc32436b",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-government-forces-renew-amnesty-offer-houthi-defectors",
       "published_at": "2026-12-31T23:58:09+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_093eb2c9dc32436b",
       "url": "https://www.sabanew.net/viewstory/158703",
       "published_at": "2026-12-31T21:08:37+00:00"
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
     "id": "YEMEN-01011841-05",
     "title": "החרפת המצור והאיום הצלפים על תעז לאחר כיבוש פסגת הר אל-ערוס",
     "summary": "התושבים בעיר תעז נתונים במצור מתמשך ותחת איום צליפה והפגזות, לאחר שהחות'ים השתלטו על פסגת הר אל-ערוס הסמוכה לעיר.",
     "axis": "תעז",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T17:30:24+00:00",
     "last_update_at": "2027-01-01T09:16:45+00:00",
     "what_is_not_verified": "מידת התקדמות הכוחות החות'ים מפסגת ההר לתוך מרכז העיר.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israel-kills-20-gaza-iran-host-six-way-talks-avert-war",
       "published_at": "2027-01-01T09:16:45+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemen-taiz-residents-tormented-fear-snipers",
       "published_at": "2026-12-31T17:30:24+00:00"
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
     "id": "YEMEN-01011841-06",
     "title": "דרישת מזכ\"ל האו\"ם לשחרור עובדי סיוע המוחזקים בידי החות'ים",
     "summary": "מזכ\"ל האו\"ם דרש שחרור מיידי של אנשי צוות של האו\"ם ועובדים הומניטריים המוחזקים במעצר על ידי המיליציה החות'ית.",
     "axis": "דיפלומטי / הומניטרי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T21:57:37+00:00",
     "last_update_at": "2026-12-31T21:57:37+00:00",
     "what_is_not_verified": "מספר העצורים המדויק, תנאי החזקתם ומיקומם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158704",
       "published_at": "2026-12-31T21:57:37+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספר הנפגעים הכולל בהפגזת המסגדים בתעז",
    "מיקום השיגור והיעד של טיל השיוט, הכטב\"מים וסירת הנפץ שיורטו על ידי הקואליציה",
    "מספר עובדי האו\"ם והסיוע המוחזקים במעצר אצל החות'ים",
    "מספר הלוחמים החות'ים שנענו לקריאות החנינה של הממשלה"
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
     "value": 3.378,
     "unit": "ILS",
     "change_pct": 1.66,
     "source_id": "src_ecb",
     "as_of": "2026-12-31T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ממשלת תימן והצבא הממשלתי",
     "declared": [
      "הענקת חנינה כללית ללוחמים שיתנתקו משורות החות'ים",
      "בלימת הפעילות של המיליציה ואיחוד השורות נגדה"
     ],
     "inferred": [
      "הסרת המצור מעל העיר תעז והחזרת השליטה ברכסים השולטים",
      "ערעור שורות הלוחמים של החות'ים באמצעות עידוד עריקה"
     ],
     "forecast": [
      "המשך פעולות התקפיות ברכסי ההרים סביב תעז לצמצום ירי הצלפים והפגזים"
     ]
    },
    {
     "actor": "תנועת החות'ים (אנצאר אללה)",
     "declared": [],
     "inferred": [
      "הידוק המצור על תעז והשתלטות על עמדות שולטות ברכסים הסמוכים",
      "הפעלת לחץ צבאי וימי באמצעות חימוש מגוון (טילים, כטב\"מים וסירות נפץ)"
     ],
     "forecast": [
      "המשך ניסיונות הפגיעה והשיגור לעבר יעדי הקואליציה וצירי תנועה"
     ]
    },
    {
     "actor": "כוחות הקואליציה",
     "declared": [
      "יירוט וסיכול איומי טילים, כלי טיס בלתי מאוישים וסירות נפץ חות'יות"
     ],
     "inferred": [
      "שמירה על חופש השיט והגנה מפני התקפות אסימטריות חות'יות"
     ],
     "forecast": [
      "המשך פעילות הגנה אווירית וימית לסיכול אמצעי לחימה חות'יים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2027/1/1/government-accuses-houthis-of-shelling-mosque-in-yemens-taiz?traffic_source=rss",
     "accessed_at": "2027-01-01T18:41:06+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemen-taiz-residents-tormented-fear-snipers",
     "accessed_at": "2027-01-01T18:41:06+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-government-forces-renew-amnesty-offer-houthi-defectors",
     "accessed_at": "2027-01-01T18:41:06+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/israel-kills-20-gaza-iran-host-six-way-talks-avert-war",
     "accessed_at": "2027-01-01T18:41:06+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158704",
     "accessed_at": "2027-01-01T18:41:06+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2027-01-01T00:50:25+00:00",
  "changes": {
   "YEMEN-01011841-01": {
    "kind": "new"
   },
   "YEMEN-01011841-02": {
    "kind": "new"
   },
   "YEMEN-01011841-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "יירוט טיל שיוט, כלי טיס בלתי מאוישים וסירת נפץ ששוגרו על ידי החות'ים לעבר סעודיה והים האדום",
    "score": 1.0
   },
   "YEMEN-01011841-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "ממשלת תימן חידשה את הצעת החנינה לפעילי חות'ים שיערקו",
    "score": 1.0
   },
   "YEMEN-01011841-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "assessment",
    "prev": "הסלמת הלחימה, ירי צלפים והפגזות במחוז ובעיר תעז",
    "score": 1.0
   },
   "YEMEN-01011841-06": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "דרישת מזכ\"ל האו\"ם לשחרור עובדי סיוע ואו\"ם המוחזקים בידי החות'ים",
    "score": 1.0
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2027-01-02T0659__iran-202701020659.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2027-01-02T06:59:28+00:00",
   "window": {
    "from": "2027-01-01T06:59:28+00:00",
    "to": "2027-01-02T06:59:28+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202701020659"
   },
   "summary": "העימות הישיר בין ארצות הברית וישראל לבין איראן הסלים בחדות עם פתיחת מבצע תקיפות אוויריות נרחב על מטרות צבאיות, אתרי גרעין, מערכי טילים והנהגת המשטר בעשרות מוקדים באיראן. בתגובה, איראן שיגרה מטחי טילים לעבר שטח ישראל, פגעה על פי טענותיה במטרות בעומאן ואיימה בהרחבת המלחמה אל מעבר לגבולותיה. במקביל, ישראל מתגברת כוחות בכלל הגזרות לקראת אפשרות של עימות רב-זירתי כולל.",
   "fronts": [
    {
     "name": "חזית איראן - ישראל וארצות הברית",
     "status": "לחימה פעילה ותקיפות הדדיות בעומק השטחים"
    },
    {
     "name": "חזית מפרץ הורמוז ועומאן",
     "status": "פגיעות בפועל, שימוש בחימוש כבד ויירוט רסיסים"
    },
    {
     "name": "גבולות ישראל (לבנון ופיקודים נוספים)",
     "status": "כוננות שיא ועיבוי כוחות מחשש להתרחבות המערכה"
    }
   ],
   "events": [
    {
     "id": "IRAN-01020659-01",
     "title": "פתיחת מבצע תקיפות נרחב של ארצות הברית וישראל באיראן",
     "summary": "ארצות הברית וישראל פתחו במבצע משותף שכלל תקיפות מן האוויר, טילים וכטב\"מים נגד שורת יעדים, בהם מערכי טילים בליסטיים, מערכות הגנה, אתרי גרעין ויעדים צבאיים בערים רבות ברחבי איראן.",
     "axis": "ישראל וארצות הברית מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-02T01:23:00+00:00",
     "last_update_at": "2027-01-02T06:53:12+00:00",
     "what_is_not_verified": "היקף הנזק הכולל במוקדי התקיפה השונים טרם אומת במלואו מעבר להצהרות הצדדים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/videos/cw622nvrj0r2o?at_medium=RSS&at_campaign=rss",
       "published_at": "2027-01-02T06:53:12+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25972",
       "published_at": "2027-01-02T05:01:18+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20270102-live-the-us-and-israel-strike-iran-with-mother-of-all-bombs-tehran-responds",
       "published_at": "2027-01-02T04:41:36+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383969057",
       "published_at": "2027-01-02T02:32:32+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20270102-us-and-israel-launch-strikes-on-iran-tehran-responds-with-missiles",
       "published_at": "2027-01-02T02:04:40+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136388",
       "published_at": "2027-01-02T01:23:00+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      },
      {
       "name": "אספהאן, איראן",
       "lat": 32.6708,
       "lon": 51.665
      },
      {
       "name": "שיראז, איראן",
       "lat": 29.606,
       "lon": 52.5378
      }
     ]
    },
    {
     "id": "IRAN-01020659-02",
     "title": "הטלת פצצת ענק אמריקנית במצר הורמוז",
     "summary": "ארצות הברית הודיעה כי הטילה פצצה כבדה מדגם מסוים על אי במצר הורמוז במסגרת גל התקיפות.",
     "axis": "ארצות הברית מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-02T06:21:36+00:00",
     "last_update_at": "2027-01-02T06:53:23+00:00",
     "what_is_not_verified": "שם האי המדויק ותוצאות הפגיעה בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/live/2027/jan/01/explosions-iran-tehran-cities-us-israel-military-operations",
       "published_at": "2027-01-02T06:53:23+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/ck9ddqxx042do?at_medium=RSS&at_campaign=rss",
       "published_at": "2027-01-02T06:21:36+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-01020659-03",
     "title": "תקיפת אתר הגרעין בפורדו",
     "summary": "ארגון האנרגיה האטומית של איראן דיווח כי אתר הגרעין בפורדו הותקף בתקיפות המשותפות, וציין כי אין סכנה לזיהום קרינתי בעקבות זאת.",
     "axis": "ישראל וארצות הברית מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-02T06:17:40+00:00",
     "last_update_at": "2027-01-02T06:46:30+00:00",
     "what_is_not_verified": "רמת הנזק הפנימי והמבני למתקן מעבר להודעת הארגון האיראני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_b38c33ce831d6800",
       "url": "https://www.al-monitor.com/originals/2027/01/un-watchdog-iaea-seeks-nuclear-safety-information-iran",
       "published_at": "2027-01-02T06:46:30+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_b38c33ce831d6800",
       "url": "https://en.irna.ir/news/86365825/Iran-s-Fordow-nuclear-site-targeted-in-US-Israeli-attack",
       "published_at": "2027-01-02T06:17:40+00:00"
      }
     ],
     "places": [
      {
       "name": "פורדו, איראן",
       "lat": 34.8842,
       "lon": 50.9974
      }
     ]
    },
    {
     "id": "IRAN-01020659-04",
     "title": "שיגור טילים מאיראן לעבר ישראל והמזרח התיכון",
     "summary": "צה\"ל זיהה שיגור טילים מאיראן לעבר שטח ישראל ופרסם הנחיות כניסה למרחבים מוגנים, במקביל לדיווחים על ירי טילים איראני לעבר יעדים נוספים באזור.",
     "axis": "איראן מול ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T04:04:03+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-02T04:04:03+00:00",
     "last_update_at": "2027-01-02T05:28:21+00:00",
     "what_is_not_verified": "מספר הטילים ששוגרו וכמות היירוטים או הפגיעות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25973",
       "published_at": "2027-01-02T05:28:21+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2027/1/2/us-and-israel-attack-iran-again-what-we-know-so-far?traffic_source=rss",
       "published_at": "2027-01-02T04:35:53+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202701029854",
       "published_at": "2027-01-02T04:04:03+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-01020659-05",
     "title": "טענת משמרות המהפכה לפגיעה במתקנים בעומאן ונפילת שרידים במדינה",
     "summary": "משמרות המהפכה של איראן טענו כי השמידו מתקני מכ\"ם ותקשורת לוויינית בעומאן, בעוד סוכנות הידיעות של עומאן דיווחה על פגיעת רסיסים ועצמים במספר אתרים במדינה.",
     "axis": "איראן מול מדינות המפרץ",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-02T06:57:07+00:00",
     "last_update_at": "2027-01-02T06:57:07+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת למתקני המכ\"ם והתקשורת בעומאן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/debris-projectiles-hit-oman-sites-irgc-claims-radar-facilities-destroyed",
       "published_at": "2027-01-02T06:57:07+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-01020659-06",
     "title": "דיווחים על פגיעה בבכירים בהנהגה ובמערך הביטחון האיראני",
     "summary": "פורסמו דיווחים והצהרות על תקיפות שכוונו נגד המנהיג העליון מג'תבא ח'אמנאי, מפקד משמרות המהפכה, וכן על מותם של הדיפלומט עלי באקרי כני, בכיר המודיעין אחמד עבדאללהזאדה וסעיד ג'לילי, לצד ניסיון חיסול שנטען שנכשל נגד אברהים עזיזי.",
     "axis": "ישראל וארצות הברית מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-02T01:28:28+00:00",
     "last_update_at": "2027-01-02T06:27:45+00:00",
     "what_is_not_verified": "גורלו ומצב בריאותו של המנהיג מג'תבא ח'אמנאי, וכן אימות עצמאי ומוחלט למותם של כלל האישים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202701025928",
       "published_at": "2027-01-02T06:27:45+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20270102-live-the-us-and-israel-strike-iran-with-mother-of-all-bombs-tehran-responds",
       "published_at": "2027-01-02T04:41:36+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/51017",
       "published_at": "2027-01-02T04:06:25+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22192969",
       "published_at": "2027-01-02T04:03:23+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95653",
       "published_at": "2027-01-02T03:32:48+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136389",
       "published_at": "2027-01-02T01:28:28+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-01020659-07",
     "title": "נפגעים בתקיפות במחוז פארס באיראן",
     "summary": "סגן מושל מחוז פארס באיראן דיווח כי לפחות שלושה עשר בני אדם נהרגו ויותר מעשרים נפצעו בתקיפות אמריקניות-ישראליות באזור מוקדם בבוקר.",
     "axis": "ישראל וארצות הברית מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-02T06:44:25+00:00",
     "last_update_at": "2027-01-02T06:44:25+00:00",
     "what_is_not_verified": "זהות ההרוגים (אזרחים או אנשי כוחות הביטחון)",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/fars-province-deputy-governor-says-13-killed-us-israeli-attacks",
       "published_at": "2027-01-02T06:44:25+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז פארס, איראן",
       "lat": 28.6693,
       "lon": 54.0642
      }
     ]
    },
    {
     "id": "IRAN-01020659-08",
     "title": "הערכות מודיעין אמריקניות בדבר פיתוח נשק כימי ופנטניל באיראן",
     "summary": "ראשי המודיעין בארצות הברית הצהירו כי איראן האיצה פיתוח ראשי קרב וטילים לנשיאת חומרים כימיים, ובמסמכים נטען גם לניסיונות איראניים לחמש חומרים נרקוטיים לפיזור אווירי.",
     "axis": "ארצות הברית מול איראן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-02T04:33:38+00:00",
     "last_update_at": "2027-01-02T06:49:53+00:00",
     "what_is_not_verified": "קיומה של תוכנית מבצעית מוכחת לפריסת נשק זה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1404837",
       "published_at": "2027-01-02T06:49:53+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2027/01/us-intelligence-chiefs-say-iran-accelerating-chemical-weapons-development",
       "published_at": "2027-01-02T06:46:30+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202701026769",
       "published_at": "2027-01-02T06:22:19+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2027/01/irans-effort-weaponize-fentanyl-started-after-february-us-israeli-attacks-sources",
       "published_at": "2027-01-02T05:46:27+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/s1pwzlug7e",
       "published_at": "2027-01-02T04:33:38+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-01020659-09",
     "title": "פניית סבא\"א לאיראן בנוגע לבטיחות מתקני הגרעין",
     "summary": "הסוכנות הבינלאומית לאנרגיה אטומית הודיעה כי פנתה לרשויות באיראן בבקשה לקבל מידע על בטיחות וביטחון הגרעין בעקבות התקיפות וטרם נענתה.",
     "axis": "הזירה הבינלאומית מול איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-02T06:46:30+00:00",
     "last_update_at": "2027-01-02T06:46:52+00:00",
     "what_is_not_verified": "מצב הבטיחות העדכני של כלל מתקני הגרעין באיראן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1404835",
       "published_at": "2027-01-02T06:46:52+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2027/01/un-watchdog-iaea-seeks-nuclear-safety-information-iran",
       "published_at": "2027-01-02T06:46:30+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-01020659-10",
     "title": "היערכות צה\"ל למערכה רב-זירתית ותגבור כוחות",
     "summary": "בעקבות פתיחת סבב הלחימה מול איראן, צה\"ל נערך למערכה רב-זירתית ועיבה כוחות בפיקודי הצפון, הדרום והמרכז, כולל תגבור חטיבות ומפקדות בגבול לבנון.",
     "axis": "ישראל מול איראן ושלוחותיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-02T01:07:02+00:00",
     "last_update_at": "2027-01-02T01:07:02+00:00",
     "what_is_not_verified": "מיקומי היערכות מדויקים של כלל הכוחות המתגברים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383969044",
       "published_at": "2027-01-02T01:07:02+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-01020659-11",
     "title": "התרעת איום אווירי בעיר לימסול בקפריסין",
     "summary": "תושבי העיר לימסול בקפריסין נקראו לתפוס מחסה ולהתרחק מחלונות בעקבות התרעת חירום על איום אווירי, אשר הוסרה כעבור שבע עשרה דקות בלא פירוט מקור האיום.",
     "axis": "העימות האזורי הרחב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T05:57:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-02T05:57:00+00:00",
     "last_update_at": "2027-01-02T05:57:00+00:00",
     "what_is_not_verified": "מקור האיום האווירי שהפעיל את ההתרעה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22193086",
       "published_at": "2027-01-02T05:57:00+00:00"
      }
     ],
     "places": [
      {
       "name": "לימסול, קפריסין",
       "lat": 34.6853,
       "lon": 33.0333
      }
     ]
    }
   ],
   "not_verified": [
    "מצבו וגורלו המדויק של המנהיג העליון של איראן מג'תבא ח'אמנאי",
    "מידת הנזק המבני המדויק באתר הגרעין בפורדו",
    "טענת משמרות המהפכה בדבר השמדת מתקני מכ\"ם בעומאן",
    "מספר הנפגעים הכולל ומותם של כל הבכירים שדווח כי נהרגו בתקיפות",
    "מקור האיום האווירי שהוביל להתרעה בלימסול בקפריסין"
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
     "value": 3.378,
     "unit": "ILS",
     "change_pct": 1.66,
     "source_id": "src_ecb",
     "as_of": "2026-12-31T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "תקיפת מערך הטילים הבליסטיים ומערכות ההגנה של איראן",
      "פגיעה באתרי גרעין וביעדים צבאיים הקשורים להתעצמות האיראנית"
     ],
     "inferred": [
      "סיכול צמרת ההנהגה האיראנית ושיבוש יכולות התגובה של המשטר",
      "מניעת איום קיומי מבוסס נשק גרעיני ובלתי קונבנציונלי"
     ],
     "forecast": [
      "המשך דריכות גבוהה והגנה מפני מטחי טילים איראניים",
      "אפשרות להרחבת הפעילות הצבאית לזירות נוספות אם שלוחות איראן יצטרפו"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "פגיעה ביכולות צבאיות וטרור איראניות",
      "בלימת האצת פיתוח נשק כימי וראשי קרב"
     ],
     "inferred": [
      "הפלת שלטון אנשי הדת בטהראן באמצעות פגיעה במנהיגיו",
      "יצירת לחץ צבאי מרבי לפני שינויים פוליטיים פנימיים בוושינגטון"
     ],
     "forecast": [
      "המשך הפעלת חימוש כבד נגד תשתיות אסטרטגיות",
      "התמודדות עם לחצים פוליטיים מבית לעצירת המערכה"
     ]
    },
    {
     "actor": "איראן",
     "declared": [
      "הנחתת מכה חסרת תקדים על היריב",
      "כפיית מלחמה מעבר לגבולות המדינה בסיוע כוחות ההתנגדות",
      "מימוש הזכות להגנה עצמית ושמירה על הריבונות"
     ],
     "inferred": [
      "שמירה על שרידות המשטר וההנהגה מול מתקפת עריפה",
      "גביית מחיר ישיר מארצות הברית ומבעלות בריתה באזור להרתעה"
     ],
     "forecast": [
      "המשך שיגור טילים וכטב\"מים לעבר יעדים ישראליים ואזוריים",
      "הפעלת גורמי ציר נוספים ברחבי המזרח התיכון"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2027/1/2/us-and-israel-attack-iran-again-what-we-know-so-far?traffic_source=rss",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2027/01/un-watchdog-iaea-seeks-nuclear-safety-information-iran",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/ck9ddqxx042do?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20270102-live-the-us-and-israel-strike-iran-with-mother-of-all-bombs-tehran-responds",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/live/2027/jan/01/explosions-iran-tehran-cities-us-israel-military-operations",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202701026769",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86365825/Iran-s-Fordow-nuclear-site-targeted-in-US-Israeli-attack",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22193086",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1404835",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/fars-province-deputy-governor-says-13-killed-us-israeli-attacks",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136389",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/51017",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25973",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95653",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383969044",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/s1pwzlug7e",
     "accessed_at": "2027-01-02T06:59:28+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2027-01-01T18:28:24+00:00",
  "changes": {
   "IRAN-01020659-01": {
    "kind": "possible",
    "prev": "איראן מקדמת כינוס אזורי דיפלומטי בטהרן",
    "score": 0.633
   },
   "IRAN-01020659-02": {
    "kind": "possible",
    "prev": "דיווחים על פגיעה במכליות נפט במצר הורמוז ומצור ימי אמריקני",
    "score": 0.467
   },
   "IRAN-01020659-03": {
    "kind": "new"
   },
   "IRAN-01020659-04": {
    "kind": "possible",
    "prev": "שיחות והיערכות בישראל ובארה\"ב לאפשרות של חידוש פעולות צבאיות מול איראן",
    "score": 0.467
   },
   "IRAN-01020659-05": {
    "kind": "new"
   },
   "IRAN-01020659-06": {
    "kind": "new"
   },
   "IRAN-01020659-07": {
    "kind": "new"
   },
   "IRAN-01020659-08": {
    "kind": "possible",
    "prev": "הכחשות הדדיות של ארה\"ב ואיראן בדבר תקיפות בדרום המדינה",
    "score": 0.467
   },
   "IRAN-01020659-09": {
    "kind": "new"
   },
   "IRAN-01020659-10": {
    "kind": "new"
   },
   "IRAN-01020659-11": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2027-01-02T0700__ukraine-202701020700.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2027-01-02T07:00:45+00:00",
   "window": {
    "from": "2027-01-01T07:00:45+00:00",
    "to": "2027-01-02T07:00:45+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202701020700"
   },
   "summary": "הפסקת האש בת 48 השעות לרגל השנה החדשה פגה, כאשר שני הצדדים מאשימים זה את זה באלפי הפרות ורוסיה חידשה מתקפות כטב\"מים וטילים רחבות היקף לעבר ערי אוקראינה. במקביל, כוחות ההגנה האווירית של רוסיה בלמו מטחי כטב\"מים אוקראיניים בשטחה, וביבשה נמשכו ניסיונות הסתננות וקרבות טיהור מקומיים בצפון-מזרח ובמזרח אוקראינה. לקראת הפוגה נוספת המתוכננת לחג המולד האורתודוקסי, המגעים הדיפלומטיים נותרים שבירים בצל שחיקת התמיכה המערבית והחרפת הרטוריקה הצבאית.",
   "fronts": [
    {
     "name": "ציר דונצק (סלוביאנסק, קונסטנטינובקה, דוברופיליה)",
     "status": "חיכוך מתמשך, עשרות עימותים ודיווחים על ניסיונות הסתננות רוסיים"
    },
    {
     "name": "ציר חרקוב (הופטיבקה, בלקליה)",
     "status": "פעילות טיהור נגד כוחות חי\"ר שהסתננו ליישובי גבול ותקיפות מהאוויר לעבר יעדים אזרחיים"
    },
    {
     "name": "ציר סומי",
     "status": "פגיעות של חימוש רוסי במבני מגורים ותשתיות אזרחיות עם נפגעים"
    },
    {
     "name": "חזית הדרום (חולאיפולה)",
     "status": "עימותים והפגזות נקודתיות במסגרת תקריות קו המגע"
    },
    {
     "name": "עורף רוסיה (בלגורוד, קורסק, בריאנסק)",
     "status": "יירוטים נרחבים של עשרות כטב\"מים והפגזות ארטילריות"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-01020700-01",
     "title": "מתקפת טילים וכטב\"מים רוסית נרחבת על אוקראינה בתום הפסקת האש",
     "summary": "רוסיה שיגרה טילי אוויר-קרקע ו-107 כלי טיס בלתי מאוישים, בהם כטב\"מי שאהד סילוניים, אל עבר שטח אוקראינה. מערכות ההגנה יירטו או שיבשו עשרות מהם ונרשמו פגיעות במספר מוקדים.",
     "axis": "מתקפות אוויריות והגנה אווירית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T06:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-02T06:27:00+00:00",
     "last_update_at": "2027-01-02T06:27:00+00:00",
     "what_is_not_verified": "המספר המדויק של הטילים ששוגרו לא צוין בדיווח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2027/01/02/8070418/",
       "published_at": "2027-01-02T06:27:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-01020700-02",
     "title": "יירוט עשרות כטב\"מים אוקראיניים מעל שטח רוסיה",
     "summary": "מערכות ההגנה האווירית של רוסיה יירטו והשמידו 91 כלי טיס בלתי מאוישים אוקראיניים בעלי כנף קבועה מעל אזורים שונים במדינה במהלך שעות הלילה.",
     "axis": "הגנה אווירית ברוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T06:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-02T06:28:25+00:00",
     "last_update_at": "2027-01-02T06:28:25+00:00",
     "what_is_not_verified": "פירוט האזורים המדויקים ברוסיה שבהם בוצעו היירוטים לא נמסר בהודעה הקצרה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_53d0dbd3a159294c",
       "url": "https://tass.com/defense/2244265",
       "published_at": "2027-01-02T06:28:25+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-01020700-03",
     "title": "האשמות הדדיות באלפי הפרות במהלך הפסקת האש של השנה החדשה",
     "summary": "עם סיום הפוגת 48 השעות, הצבא האוקראיני דיווח על כמעט עשרת אלפים הפרות מצד רוסיה שהובילו ל-16 הרוגים ועשרות פצועים, בעוד משרד ההגנה הרוסי טען ליותר מארבעת אלפים הפרות מצד אוקראינה.",
     "axis": "הפסקת אש ומגעים דיפלומטיים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T13:26:36+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T13:26:36+00:00",
     "last_update_at": "2027-01-02T05:08:41+00:00",
     "what_is_not_verified": "אין אימות עצמאי ובלתי תלוי להיקף ההפרות ולנתוני הנפגעים שכל צד ייחס לשני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_9b221fd40f742395",
       "url": "https://kyivindependent.com/new-year-passes-without-mass-russian-attack-despite-moscows-9-775-ceasefire-violations-military-says/",
       "published_at": "2027-01-02T05:08:41+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_9b221fd40f742395",
       "url": "https://www.pravda.com.ua/eng/news/2027/01/02/8070411/",
       "published_at": "2027-01-02T04:12:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_9b221fd40f742395",
       "url": "https://www.theguardian.com/world/2027/jan/02/ukraine-war-briefing-kyiv-and-moscow-accuse-each-other-of-multiple-ceasefire-violations-as-new-years-truce-ends",
       "published_at": "2027-01-02T00:12:06+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "fh_9b221fd40f742395",
       "url": "https://tass.com/defense/2244141",
       "published_at": "2027-01-01T21:25:26+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_9b221fd40f742395",
       "url": "https://t.me/alexmehacarmel/50928",
       "published_at": "2027-01-01T21:02:33+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_9b221fd40f742395",
       "url": "https://meduza.io/en/feature/2027/01/01/the-u-s-military-has-recorded-no-long-range-strikes-during-russia-and-ukraine-s-new-year-s-truce-but-kyiv-says-russian-attacks-have-still-killed-six-civilians",
       "published_at": "2027-01-01T16:07:02+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_9b221fd40f742395",
       "url": "https://www.theguardian.com/world/2027/jan/01/russia-violated-new-year-ceasefire-killing-six-people-says-ukraine",
       "published_at": "2027-01-01T13:26:36+00:00"
      }
     ],
     "places": [
      {
       "name": "סלוביאנסק, אוקראינה",
       "lat": 48.8523,
       "lon": 37.6058
      },
      {
       "name": "קונסטנטינובקה, אוקראינה",
       "lat": 48.5349,
       "lon": 37.6924
      },
      {
       "name": "חולאיפולה, אוקראינה",
       "lat": 47.6655,
       "lon": 36.2657
      }
     ]
    },
    {
     "id": "UKRAINE-01020700-04",
     "title": "פגיעה במבני מגורים ובאזרחים בעיר סומי",
     "summary": "תקיפה רוסית פגעה בבניין מגורים רב-קומות ובמבנים נוספים בסומי, וגרמה לפציעת שלושה בני אדם, בהם נער, לצד נזק כבד למבנים ולכלי רכב.",
     "axis": "תקיפות בעורף",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T00:02:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-02T00:02:00+00:00",
     "last_update_at": "2027-01-02T00:02:00+00:00",
     "what_is_not_verified": "סוג החימוש שפגע במבנה המגורים לא צוין במפורש",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2027/01/02/8070406/",
       "published_at": "2027-01-02T00:02:00+00:00"
      }
     ],
     "places": [
      {
       "name": "סומי, אוקראינה",
       "lat": 50.912,
       "lon": 34.8028
      }
     ]
    },
    {
     "id": "UKRAINE-01020700-05",
     "title": "תקיפת מתחם עסקי אזרחי בעיר בלקליה",
     "summary": "מתקפה רוסית כוונה נגד בית עסק אזרחי באחת משכונות העיר בלקליה שבמחוז חרקוב וגרמה להתלקחות שרפה במקום ללא נפגעים בנפש.",
     "axis": "תקיפות בעורף",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T02:08:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-02T02:08:00+00:00",
     "last_update_at": "2027-01-02T02:08:00+00:00",
     "what_is_not_verified": "סוג כלי הנשק ששימש לתקיפה אינו מפורט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2027/01/02/8070409/",
       "published_at": "2027-01-02T02:08:00+00:00"
      }
     ],
     "places": [
      {
       "name": "בלקליה, אוקראינה",
       "lat": 49.4521,
       "lon": 36.8398
      }
     ]
    },
    {
     "id": "UKRAINE-01020700-06",
     "title": "הסתננות כוחות רוסיים בסמוך לדוברופיליה במחוז דונצק",
     "summary": "קבוצת מעקב צבאית אוקראינית זיהתה חדירה והסתננות של כוחות רוסיים באזור הסמוך לדוברופיליה, לאחר לחימה ממושכת לטיהור האזור בחודשים שקדמו לכך.",
     "axis": "חזית המזרח",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T20:14:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T20:14:00+00:00",
     "last_update_at": "2027-01-01T20:14:00+00:00",
     "what_is_not_verified": "היקף הכוח המסתנן ומידת השליטה שלו בשטח לא פורטו בדיווח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_deepstate",
       "url": "https://www.pravda.com.ua/eng/news/2027/01/01/8070399/",
       "published_at": "2027-01-01T20:14:00+00:00"
      }
     ],
     "places": [
      {
       "name": "דוברופיליה, אוקראינה",
       "lat": 48.4683,
       "lon": 37.0903
      }
     ]
    },
    {
     "id": "UKRAINE-01020700-07",
     "title": "קרבות טיהור בכפר הגבול הופטיבקה במחוז חרקוב",
     "summary": "יחידות צבא אוקראיניות פעלו לטיהור כוחות חי\"ר רוסיים שהסתננו לשליש משטח כפר הגבול הופטיבקה, תוך שמירה על עמדות אוקראיניות ומניעת כיבוש מלא של היישוב.",
     "axis": "חזית חרקוב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T18:51:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T18:51:00+00:00",
     "last_update_at": "2027-01-01T18:51:00+00:00",
     "what_is_not_verified": "משך הזמן המדויק של השלמת מבצע הטיהור לא הוגדר עד תום",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2027/01/01/8070395/",
       "published_at": "2027-01-01T18:51:00+00:00"
      }
     ],
     "places": [
      {
       "name": "הופטיבקה, אוקראינה",
       "lat": 50.333,
       "lon": 36.2789
      }
     ]
    },
    {
     "id": "UKRAINE-01020700-08",
     "title": "גזר דין של 15 שנות מאסר שלא בפניו למנהיג הבדלני בדונצק",
     "summary": "בית משפט גזר 15 שנות מאסר והחרמת רכוש על דניס פושילין בגין פעילות שיתוף פעולה וארגון בחירות בלתי חוקיות בשטחים הכבושים במחוז דונצק.",
     "axis": "צעדים משפטיים ושלטוניים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T02:35:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-02T02:35:00+00:00",
     "last_update_at": "2027-01-02T02:35:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-society/4200959-dpr-leader-pushilin-sentenced-in-absentia-to-15-years-for-organizing-sham-elections-in-ukraine.html",
       "published_at": "2027-01-02T02:35:00+00:00"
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
     "id": "UKRAINE-01020700-09",
     "title": "מעצר חשודה בניסיון להרעלת חיילים אוקראינים",
     "summary": "שירות הביטחון של אוקראינה עצר עובדת בית קפה בחשד שגויסה בידי רוסיה להחדיר רעל כימי למשקאות של לובשי מדים.",
     "axis": "ביטחון פנים וסיכול ריגול",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T13:47:52+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T13:47:52+00:00",
     "last_update_at": "2027-01-01T13:47:52+00:00",
     "what_is_not_verified": "סוג הרעל הכימי והמועד שבו נועדה ההרעלה להתבצע אינם מצוינים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/sbu-arrests-barista-allegedly-recruited-by-russia-to-poison-ukrainian-soldiers-coffee/",
       "published_at": "2027-01-01T13:47:52+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-01020700-10",
     "title": "התרעת רוסיה כלפי הולנד בנוגע למעורבות חברה ביטחונית בלחימה",
     "summary": "שגריר רוסיה הזהיר כי פעילות אנשי חברה ביטחונית הולנדית בהקשר של תקיפות בשטח רוסיה עלולה להפוך את המדינה לצד בעימות, על רקע היעדר צעדים משפטיים נגדם בהולנד.",
     "axis": "דיפלומטיה בינלאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T12:34:26+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T12:34:26+00:00",
     "last_update_at": "2027-01-01T12:34:26+00:00",
     "what_is_not_verified": "היקף ואופי המעורבות של עובדי החברה בפועל בתקיפות אינם מאומתים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_d5fcf658031d0bb5",
       "url": "https://tass.com/politics/2244097",
       "published_at": "2027-01-01T12:34:26+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות הצדדים על המספר המדויק של הפרות הפסקת האש (9,775 מול 4,007)",
    "מספרי האבדות הכוללים של חיילים רוסים המוצגים בדיווחי הצבא האוקראיני",
    "מספר טילי השיוט שרוסיה שיגרה במתקפה הלילית של ה-2 בינואר",
    "הדיווחים על היקף ואופי מעורבות מודיעין צבאי אוקראיני בלחימה בסודאן"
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
     "value": 1.0585,
     "unit": "USD",
     "change_pct": -0.11,
     "source_id": "src_ecb",
     "as_of": "2026-12-31T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "הגנה על הריבונות והתושבים מפני תוקפנות רוסית",
      "עמידה בהסדרי הפסקת האש והגבלת הפעילות לתגובה בלבד",
      "העמדה לדין של משתפי פעולה עם הכיבוש הרוסי"
     ],
     "inferred": [
      "שימור הלגיטימציה הבינלאומית והבטחת המשך הסיוע הצבאי מאירופה ומארה\"ב",
      "פגיעה במערכי העורף הרוסיים באמצעות כטב\"מים ארוכי טווח כדי לייצר מאזן הרתעה",
      "מניעת קריסת קווי ההגנה בדונבאס תוך טיהור נקודתי של הסתננויות"
     ],
     "forecast": [
      "המשך הישענות על יירוט אווירי ושילוב מערכות הגנה חדשות נגד כטב\"מים סילוניים",
      "ניסיון להחזיק מעמד לקראת הפסקת האש הבאה המתוכננת ל-6-7 בינואר"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "בלימת תקיפות אוקראיניות על שטחה והגנה על גבולותיה",
      "מימוש יעדי המבצע וקידום שינויים פוליטיים וטריטוריאליים בשטחים שסופחו"
     ],
     "inferred": [
      "התשת התשתיות האזרחיות והמורל האוקראיני באמצעות מטחי כטב\"מים מסיביים",
      "משיכת זמן מתוך ציפייה לדעיכת הסיוע הצבאי והכלכלי מהמערב ועליית כוחות פוליטיים אוהדים באירופה",
      "הפעלת לחץ רצוף לאורך קו המגע כדי לנצל פרצות מקומיות בהגנה האוקראינית"
     ],
     "forecast": [
      "החרפת התקיפות האוויריות עם סיום חלונות ההפוגה",
      "המשך מאמצי הסתננות קרקעיים מוגבלים בגזרות דונצק וחרקוב"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2027/jan/01/russia-violated-new-year-ceasefire-killing-six-people-says-ukraine",
     "accessed_at": "2027-01-02T07:00:45+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/sbu-arrests-barista-allegedly-recruited-by-russia-to-poison-ukrainian-soldiers-coffee/",
     "accessed_at": "2027-01-02T07:00:45+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/feature/2027/01/01/the-u-s-military-has-recorded-no-long-range-strikes-during-russia-and-ukraine-s-new-year-s-truce-but-kyiv-says-russian-attacks-have-still-killed-six-civilians",
     "accessed_at": "2027-01-02T07:00:45+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2027/01/01/8070395/",
     "accessed_at": "2027-01-02T07:00:45+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2244097",
     "accessed_at": "2027-01-02T07:00:45+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50928",
     "accessed_at": "2027-01-02T07:00:45+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-society/4200959-dpr-leader-pushilin-sentenced-in-absentia-to-15-years-for-organizing-sham-elections-in-ukraine.html",
     "accessed_at": "2027-01-02T07:00:45+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2027-01-01T18:35:07+00:00",
  "changes": {
   "UKRAINE-01020700-01": {
    "kind": "new"
   },
   "UKRAINE-01020700-02": {
    "kind": "new"
   },
   "UKRAINE-01020700-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפרות הדדיות ופגיעות באזרחים במהלך הפסקת האש של השנה החדשה",
    "score": 1.0
   },
   "UKRAINE-01020700-04": {
    "kind": "new"
   },
   "UKRAINE-01020700-05": {
    "kind": "new"
   },
   "UKRAINE-01020700-06": {
    "kind": "new"
   },
   "UKRAINE-01020700-07": {
    "kind": "new"
   },
   "UKRAINE-01020700-08": {
    "kind": "new"
   },
   "UKRAINE-01020700-09": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "מעצר עובדת בית קפה בחשד לניסיון הרעלת חיילים אוקראינים",
    "score": 1.0
   },
   "UKRAINE-01020700-10": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2027-01-02T0714__north-202701020714.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2027-01-02T07:14:26+00:00",
   "window": {
    "from": "2027-01-01T07:14:26+00:00",
    "to": "2027-01-02T07:14:26+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "north-202701020714"
   },
   "summary": "הגזרה הצפונית ניצבת בדריכות גבוהה ברקע פתיחת מבצע ישראלי-אמריקאי נגד איראן, כאשר צה\"ל מעבה כוחות בגבול הצפון ותוקף יעדי חיזבאללה בדרום לבנון. במקביל בלבנון מתרחב הקרע הפנימי בין הממשלה לבין חיזבאללה, שמלווה בעימותים אלימים, הפגנות נגד הגבלת נשקו ומנוסת תושבים מהדרום. בדרום סוריה יורט כלי טיס בלתי מאויש ונשמעו פיצוצים, לצד מתיחות פוליטית וביטחונית של הממשל מול גורמים דרוזיים ושרידי המשטר הקודם.",
   "fronts": [
    {
     "name": "גבול ישראל - לבנון",
     "status": "חילופי אש מוגבלים, תקיפות צה\"ל נגד יעדי חיזבאללה, תגבור כוחות אוגדתיים והיערכות להסלמה רב-זירתית"
    },
    {
     "name": "הזירה הפנים-לבנונית",
     "status": "מחאות סוערות של חיזבאללה נגד הממשלה, עימותים אלימים עם כוחות הצבא בביירות וסגירת צירים"
    },
    {
     "name": "דרום סוריה וישראל",
     "status": "יירוט כלי טיס בלתי מאויש במחוז דרעא, דיווחי פיצוצים וסגירת המרחב האווירי"
    },
    {
     "name": "פנים סוריה (א-סווידא וטרטוס)",
     "status": "חיכוך פוליטי מול אוטונומיה דרוזית ומבצעי סיכול נגד תאי התנגדות למשטר החדש"
    }
   ],
   "events": [
    {
     "id": "NORTH-01020714-01",
     "title": "תקיפת צה\"ל והשמדת מבנה של חיזבאללה בכפר תבנית",
     "summary": "כוחות צה\"ל תקפו והשמידו מבנה ששימש את פעילי ארגון חיזבאללה לאיום על כוחות צבא במרחב תבנית בדרום לבנון.",
     "axis": "ישראל - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T21:42:41+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T21:42:41+00:00",
     "last_update_at": "2027-01-01T21:44:11+00:00",
     "what_is_not_verified": "היקף הנפגעים או פרטים נוספים על התקיפות הנמשכות במרחב",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136306",
       "published_at": "2027-01-01T21:44:11+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25947",
       "published_at": "2027-01-01T21:42:41+00:00"
      }
     ],
     "places": [
      {
       "name": "תבנית, לבנון",
       "lat": 33.1933,
       "lon": 35.4118
      }
     ]
    },
    {
     "id": "NORTH-01020714-02",
     "title": "עימותים ופציעת אנשי ביטחון בהפגנות תומכי חיזבאללה בביירות",
     "summary": "עשרים וארבעה חיילים ואנשי כוחות ביטחון לבנוניים נפצעו, שניים מהם באורח קשה, במהלך הפגנות של תומכי חיזבאללה בביירות וסביבתה, שכללו חסימת צירים, הבערת צמיגים ושימוש בנשק וברימון יד.",
     "axis": "לבנון - פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T12:46:27+00:00",
     "last_update_at": "2027-01-01T15:51:19+00:00",
     "what_is_not_verified": "זהות כלל המעורבים בתקיפת החיילים מעבר לשני העצורים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/lebanon-says-24-security-personnel-were-wounded-new-years-eve-protests",
       "published_at": "2027-01-01T15:51:19+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2027/01/lebanon-says-24-security-personnel-were-wounded-new-years-eve-protests",
       "published_at": "2027-01-01T12:46:27+00:00"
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
     "id": "NORTH-01020714-03",
     "title": "הפגנות חיזבאללה בדרום לבנון נגד החלטות הממשלה",
     "summary": "תומכי חיזבאללה ומשלחת הנהגת הארגון באזור ג'בל עאמל ערכו עצרות מחאה תחת הכותרת יום שישי של זעם מול מסגדים בעיירות בדרום לבנון במחאה על צעדי הממשלה נגד פעילות הארגון.",
     "axis": "לבנון - פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T17:49:07+00:00",
     "last_update_at": "2027-01-01T17:49:07+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/170777/",
       "published_at": "2027-01-01T17:49:07+00:00"
      }
     ],
     "places": [
      {
       "name": "זיבקין, לבנון",
       "lat": 33.1644,
       "lon": 35.2665
      }
     ]
    },
    {
     "id": "NORTH-01020714-04",
     "title": "תגבור כוחות צה\"ל בגבול הצפון",
     "summary": "צה\"ל עיבה את פריסת כוחותיו בגבול לבנון באמצעות תגבור מפקדת אוגדה ושני צוותי קרב חטיבתיים, לצד עשרות אלפי חיילי מילואים שגויסו במסגרת ההיערכות למערכה רב-זירתית.",
     "axis": "ישראל - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-02T01:07:02+00:00",
     "last_update_at": "2027-01-02T03:54:34+00:00",
     "what_is_not_verified": "המספר המדויק של חיילי המילואים שגויסו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/syuwxjlmmg",
       "published_at": "2027-01-02T03:54:34+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383969044",
       "published_at": "2027-01-02T01:07:02+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-01020714-05",
     "title": "תחילת נסיגה מדורגת של כוח יוניפי\"ל מדרום לבנון",
     "summary": "כוח שמירת השלום של האו\"ם בדרום לבנון פתח בתהליך צמצום כוחות ונסיגה הדרגתית של שבעת אלפים וחמש מאות חייליו, שיימשך לאורך שנת 2027 עד לסיומו הרשמי של המנדט.",
     "axis": "ישראל - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T09:28:48+00:00",
     "last_update_at": "2027-01-01T15:47:41+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/un-peacekeeping-force-in-southern-lebanon-begins-troop-drawdown-withdrawal-/4178175",
       "published_at": "2027-01-01T15:47:41+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/unifil-begins-final-year-in-lebanon",
       "published_at": "2027-01-01T09:28:48+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-01020714-06",
     "title": "הפלת כלי טיס בלתי מאויש בדרום סוריה",
     "summary": "מערכות ההגנה האווירית של ישראל יירטו כלי טיס בלתי מאויש שזהותו אינה ידועה במרחב מחוז דרעא בדרום סוריה, שם דווח גם על פיצוץ רב עוצמה.",
     "axis": "ישראל - סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T21:09:38+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T21:09:38+00:00",
     "last_update_at": "2027-01-01T21:53:02+00:00",
     "what_is_not_verified": "שיוך כלי הטיס הבלתי מאויש והסיבה המדויקת לפיצוץ בנווה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136308",
       "published_at": "2027-01-01T21:53:02+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50931",
       "published_at": "2027-01-01T21:17:45+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95592",
       "published_at": "2027-01-01T21:09:38+00:00"
      }
     ],
     "places": [
      {
       "name": "דרעא, סוריה",
       "lat": 32.6228,
       "lon": 36.1068
      },
      {
       "name": "נווה, סוריה",
       "lat": 32.8909,
       "lon": 36.0397
      }
     ]
    },
    {
     "id": "NORTH-01020714-07",
     "title": "מבצע ביטחוני וסיכול חוליה במחוז טרטוס בסוריה",
     "summary": "כוחות הביטחון בסוריה הודיעו כי סיכלו מזימת פיגוע לכבוד השנה החדשה מצד חוליה המקושרת לשרידי משטר אסד, תוך הריגת שני חשודים ומעצר שניים נוספים במערב מחוז טרטוס.",
     "axis": "סוריה - פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T19:39:20+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T19:39:20+00:00",
     "last_update_at": "2027-01-01T19:39:20+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syria-says-it-foiled-new-year-attack-plot-by-cell-linked-to-assad-regime-remnants/4178294",
       "published_at": "2027-01-01T19:39:20+00:00"
      }
     ],
     "places": [
      {
       "name": "טרטוס, סוריה",
       "lat": 34.8936,
       "lon": 35.8852
      }
     ]
    },
    {
     "id": "NORTH-01020714-08",
     "title": "הנפת דגל בעל מאפיינים ישראליים במחוז א-סווידא בסוריה",
     "summary": "בא-סווידא הונף דגל בעל פסים כחולים וכוכבים על ידי ארגון המשמר הלאומי הדרוזי, מהלך שעורר גינוי חריף מצד מושל המחוז בממשל הסורי וקריאה של הדרוזים לישראל לעמוד בהתחייבויותיה.",
     "axis": "סוריה - פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T19:26:10+00:00",
     "last_update_at": "2027-01-01T19:26:10+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/r13ivdhg7l",
       "published_at": "2027-01-01T19:26:10+00:00"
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
     "id": "NORTH-01020714-09",
     "title": "סגירת המרחב האווירי בסוריה",
     "summary": "סוריה סגרה את המרחב האווירי שלה בעקבות חידוש התקיפות הנרחבות באזור וחילופי האש בין ישראל, ארצות הברית ואיראן.",
     "axis": "ישראל - סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T22:04:51+00:00",
     "last_update_at": "2027-01-01T22:04:51+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/iran-vows-crushing-response-us-israel-strike-cities",
       "published_at": "2027-01-01T22:04:51+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "אמיתות תיעוד הטילים שנצפו כביכול מעל דיר א-זור בסוריה בדרכם לאיראן",
    "זהות המפעיל של כלי הטיס הבלתי מאויש שיורט במחוז דרעא שבדרום סוריה",
    "היקף הנפגעים בתקיפות חיל האוויר הישראלי בדרום לבנון"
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
     "value": 3.378,
     "unit": "ILS",
     "change_pct": 1.66,
     "source_id": "src_ecb",
     "as_of": "2026-12-31T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "פגיעה ביכולות ההתעצמות וההצטיידות של חיזבאללה ומניעת איומים על כוחות צה\"ל תוך מחויבות להסכמים",
      "שלילת נסיגת כוחות מגבול סוריה והבהרה שהמלחמה טרם הסתיימה ומטרותיה טרם הושגו"
     ],
     "inferred": [
      "הרתעת חיזבאללה מהצטרפות לתגובה האיראנית על מבצע ברית אמת",
      "שימור חופש פעולה התקפי בלבנון ובסוריה לצד מוכנות להתרחבות המערכה ללחימה רב-זירתית"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות של יעדי חיזבאללה בדרום לבנון והגברת הכוננות לאורך הגבולות לקראת אפשרות לירי תגובה"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "המשך קמפיין ההפגנות נגד החלטות ממשלת לבנון הפוגעות בנשק ההתנגדות ובפעיליה",
      "מחאה על התעלמות הרשויות בלבנון מפעולות צה\"ל והפרות הריבונות"
     ],
     "inferred": [
      "הפעלת לחץ אזרחי וצבאי על ממשלת לבנון כדי למנוע את פירוקו מנשק והעמדת אנשיו לדין",
      "שמירה על עמימות בנוגע לאופן ולאופי המעורבות בתגובה על תקיפת איראן"
     ],
     "forecast": [
      "החרפת הפעולות האזרחיות והעימותים עם כוחות הביטחון בלבנון, לצד שקילת חידוש האש לעבר ישראל בהתאם להנחיות מאיראן"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "קריאה לחיזבאללה שלא להיגרר לפעולה צבאית נגד ישראל",
      "איסור על פעילותו הצבאית של חיזבאללה, העמדה לדין של מבריחי אמל\"ח והפגנת אפס סובלנות לפגיעה בכוחות הביטחון"
     ],
     "inferred": [
      "ניסיון למנוע גרירת לבנון להרס נוסף במלחמה אזורית ולבסס ריבונות ומונופול ממלכתי על הנשק",
      "הישענות על דיפלומטיה להרגעת המצב הביטחוני והסתמכות על תמיכה בין-לאומית"
     ],
     "forecast": [
      "המשך ניסיונות בלימת ההפגנות של חיזבאללה בביירות תוך הימנעות מהידרדרות למלחמת אזרחים כוללת"
     ]
    },
    {
     "actor": "השלטון החדש בסוריה",
     "declared": [
      "סיכול פעילות טרור של נאמני משטר אסד וקביעה כי לא ניתן להקים מדינות בלתי תלויות בתפירת דגלים בא-סווידא",
      "אכיפת השימוש במטבע המקומי וסגירת מוסדות רפואיים שאינם מורשים"
     ],
     "inferred": [
      "ביסוס משילות ומרכזיות שלטונית במחוזות השונים ומניעת מגמות בדלניות דרוזיות",
      "מניעת שימוש בשטח המדינה לצורכי עימות אזורי ושמירה על יציבות פנימית"
     ],
     "forecast": [
      "המשך פעולות ביטחוניות נגד תאים חמושים וניסיון להכיל את הדרישות לאוטונומיה בדרום המדינה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/170777/",
     "accessed_at": "2027-01-02T07:14:26+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2027/01/lebanon-says-24-security-personnel-were-wounded-new-years-eve-protests",
     "accessed_at": "2027-01-02T07:14:26+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/syria-says-it-foiled-new-year-attack-plot-by-cell-linked-to-assad-regime-remnants/4178294",
     "accessed_at": "2027-01-02T07:14:26+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/unifil-begins-final-year-in-lebanon",
     "accessed_at": "2027-01-02T07:14:26+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/iran-vows-crushing-response-us-israel-strike-cities",
     "accessed_at": "2027-01-02T07:14:26+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136308",
     "accessed_at": "2027-01-02T07:14:26+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50931",
     "accessed_at": "2027-01-02T07:14:26+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25947",
     "accessed_at": "2027-01-02T07:14:26+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95592",
     "accessed_at": "2027-01-02T07:14:26+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383969044",
     "accessed_at": "2027-01-02T07:14:26+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/r13ivdhg7l",
     "accessed_at": "2027-01-02T07:14:26+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2027-01-01T18:42:31+00:00",
  "changes": {
   "NORTH-01020714-01": {
    "kind": "new"
   },
   "NORTH-01020714-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "עימותים אלימים בביירות בין תומכי חיזבאללה לצבא ולכוחות הביטחון הלבנוניים",
    "score": 1.0
   },
   "NORTH-01020714-03": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "הפגנות מחאה של חיזבאללה בדרום לבנון נגד ממשלת לבנון",
    "score": 1.0
   },
   "NORTH-01020714-04": {
    "kind": "new"
   },
   "NORTH-01020714-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תחילת צמצום ונסיגת כוח יוניפי\"ל מדרום לבנון",
    "score": 1.0
   },
   "NORTH-01020714-06": {
    "kind": "possible",
    "prev": "התקדמות טנקים וירי צה\"ל בדרום סוריה",
    "score": 0.467
   },
   "NORTH-01020714-07": {
    "kind": "new"
   },
   "NORTH-01020714-08": {
    "kind": "new"
   },
   "NORTH-01020714-09": {
    "kind": "new"
   }
  }
 }
};
