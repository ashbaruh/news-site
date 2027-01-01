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
  "draft": "drafts/iran/2027-01-01T1828__iran-202701011828.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2027-01-01T18:28:24+00:00",
   "window": {
    "from": "2026-12-31T18:28:24+00:00",
    "to": "2027-01-01T18:28:24+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202701011828"
   },
   "summary": "העימות בין איראן לבין ארה\"ב וישראל מתאפיין ברמת דריכות שיא, על רקע מצור ימי אמריקני על יצוא הנפט של טהרן ואיומים לפעולה צבאית נוספת במצר הורמוז. במקביל להכנות והצהרות תקיפות מצד ישראל ומשמרות המהפכה, טוענת ארה\"ב כי אין פעולה מיידית על הפרק ואיראן מנסה לקדם מגעים דיפלומטיים מול מדינות האזור. המתיחות מתבטאת בפינוי דיפלומטים מערביים מטהרן ובטענות לפגיעה בכלי שיט בנתיבי השיט המרכזיים.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ הפרסי",
     "status": "מתיחות גבוהה עקב מצור ימי אמריקני ודיווחים על פגיעה במכליות נפט"
    },
    {
     "name": "הזירה המדינית-ביטחונית מול ישראל וארה\"ב",
     "status": "כוננות שיא לתקיפה לצד חילופי איומים והכחשות הדדיות על מהלכים מיידיים"
    }
   ],
   "events": [
    {
     "id": "IRAN-01011828-01",
     "title": "פינוי סגל השגרירות הבריטית מטהרן עקב המצב הביטחוני",
     "summary": "בריטניה החליטה על פינוי זמני של עובדי הנציגות שלה מטהרן בעקבות החמרת הנסיבות הביטחוניות, והודיעה כי הפעילות נמשכת במתכונת מרוחקת.",
     "axis": "ישראל-ארה\"ב מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T17:28:55+00:00",
     "last_update_at": "2027-01-01T17:50:21+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22191732",
       "published_at": "2027-01-01T17:50:21+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95578",
       "published_at": "2027-01-01T17:38:03+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/ry3gmdbzxe",
       "published_at": "2027-01-01T17:36:00+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136293",
       "published_at": "2027-01-01T17:28:55+00:00"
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
     "id": "IRAN-01011828-02",
     "title": "שיחות והיערכות בישראל ובארה\"ב לאפשרות של חידוש פעולות צבאיות מול איראן",
     "summary": "הנשיא טראמפ קיים שיחה עם ראש הממשלה איזנקוט ודן עם יועציו באפשרות לתקיפה; בישראל נשמרת רמת כוננות גבוהה תוך הבהרה כי לא תפעל באופן עצמאי.",
     "axis": "ישראל-ארה\"ב מול איראן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T03:57:59+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T03:57:59+00:00",
     "last_update_at": "2027-01-01T18:09:10+00:00",
     "what_is_not_verified": "האם התקבלה החלטה סופית על פעולה בארה\"ב",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95579",
       "published_at": "2027-01-01T18:09:10+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22191732",
       "published_at": "2027-01-01T17:50:21+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/ry3gmdbzxe",
       "published_at": "2027-01-01T17:36:00+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/bkxkb7rmme",
       "published_at": "2027-01-01T13:00:40+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/politics/article/22190522",
       "published_at": "2027-01-01T12:58:47+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383968948",
       "published_at": "2027-01-01T03:57:59+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-01011828-03",
     "title": "התרסקות מסוק צבאי איראני במחוז יאזד",
     "summary": "כלי טיס צבאי מסוג מסוק התרסק באזור יאזד שבאיראן.",
     "axis": "ישראל-ארה\"ב מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T17:41:04+00:00",
     "last_update_at": "2027-01-01T17:41:04+00:00",
     "what_is_not_verified": "סיבת ההתרסקות ומספר הנפגעים אינם מפורטים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50921",
       "published_at": "2027-01-01T17:41:04+00:00"
      }
     ],
     "places": [
      {
       "name": "יאזד, איראן",
       "lat": 31.9052,
       "lon": 54.3701
      }
     ]
    },
    {
     "id": "IRAN-01011828-04",
     "title": "הצהרות טראמפ על היעדר תקיפה מיידית לצד גינוי התנהלות איראן",
     "summary": "נשיא ארצות הברית טען בפני עיתונאים כי שום פעולה צבאית אינה מיידית, אך ביקר את פעולותיה של איראן באזור.",
     "axis": "ישראל-ארה\"ב מול איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T02:05:53+00:00",
     "last_update_at": "2027-01-01T17:26:05+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-says-nothing-imminent-iran-strikes-tehran-seeks-regional-talks",
       "published_at": "2027-01-01T17:26:05+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136258",
       "published_at": "2027-01-01T07:21:46+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/trump-says-nothing-imminent-iran-strikes-tehran-seeks-regional-talks",
       "published_at": "2027-01-01T03:46:33+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95571",
       "published_at": "2027-01-01T02:05:53+00:00"
      }
     ],
     "places": [
      {
       "name": "פאלם ביץ', פלורידה, ארצות הברית",
       "lat": 26.628,
       "lon": -80.4494
      }
     ]
    },
    {
     "id": "IRAN-01011828-05",
     "title": "אזהרות הדדיות בין בכירי ממשל איראניים לארצות הברית",
     "summary": "שר החוץ האיראני ובכירי משמרות המהפכה הכריזו על מוכנות מוחלטת למלחמה, טענו לכישלון צבאי של היריב והזהירו מפני מהלכים אמריקניים.",
     "axis": "ישראל-ארה\"ב מול איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T07:31:23+00:00",
     "last_update_at": "2027-01-01T17:26:05+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-says-nothing-imminent-iran-strikes-tehran-seeks-regional-talks",
       "published_at": "2027-01-01T17:26:05+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86365336/IRGC-chief-Enemy-counting-on-undermining-social-economic-resilience",
       "published_at": "2027-01-01T14:27:27+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irgc-chief-says-enemy-counting-irans-economic-collapse-after-military",
       "published_at": "2027-01-01T14:03:42+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22190135",
       "published_at": "2027-01-01T11:10:42+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136259",
       "published_at": "2027-01-01T07:31:23+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-01011828-06",
     "title": "דיווחים על פגיעה במכליות נפט במצר הורמוז ומצור ימי אמריקני",
     "summary": "משמרות המהפכה טענו ששתי מכליות נפגעו ממוקשים ימיים באזור מצר הורמוז, על רקע סגר ימי אמריקני הפוגע ביצוא הנפט של איראן.",
     "axis": "ישראל-ארה\"ב מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T17:05:15+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T17:05:15+00:00",
     "last_update_at": "2027-01-01T14:54:22+00:00",
     "what_is_not_verified": "עצם הפגיעה במכליות ממוקשים מבוסס על טענת משמרות המהפכה בלבד ולא אומת באופן עצמאי",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202701017142",
       "published_at": "2027-01-01T14:54:22+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/iranian-press-review-tehran-sanctions-oil-exports-gulf",
       "published_at": "2027-01-01T11:21:45+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22190135",
       "published_at": "2027-01-01T11:10:42+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/business/2026/dec/31/oil-price-donald-trump-weighing-up-fresh-strikes-iran",
       "published_at": "2026-12-31T17:05:15+00:00"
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
     "id": "IRAN-01011828-07",
     "title": "איראן מקדמת כינוס אזורי דיפלומטי בטהרן",
     "summary": "משרד החוץ של איראן הודיע על כוונה לארח ועידה אזורית בטהרן בהשתתפות שרי חוץ של מדינות האזור ובהן מצרים וסעודיה.",
     "axis": "ישראל-ארה\"ב מול איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T23:29:15+00:00",
     "last_update_at": "2027-01-01T13:52:07+00:00",
     "what_is_not_verified": "קיומה בפועל של הוועידה והגעת כלל הנציגים טרם התממשו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86365314/Egyptian-FM-to-visit-Tehran-to-discuss-bilateral-ties-regional",
       "published_at": "2027-01-01T13:52:07+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2027/1/1/iran-to-host-meeting-with-five-regional-countries-why-it-matters?traffic_source=rss",
       "published_at": "2027-01-01T13:20:02+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-host-regional-summit-egypt-saudi-arabia-among-expected-attendees",
       "published_at": "2026-12-31T23:29:15+00:00"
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
     "id": "IRAN-01011828-08",
     "title": "הכחשות הדדיות של ארה\"ב ואיראן בדבר תקיפות בדרום המדינה",
     "summary": "הצדדים האמריקני והאיראני הכחישו טענות שהועלו בערוצים זרים על אודות תקיפות שהתרחשו בדרום איראן.",
     "axis": "ישראל-ארה\"ב מול איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T00:34:07+00:00",
     "last_update_at": "2027-01-01T00:34:07+00:00",
     "what_is_not_verified": "האם התרחשו תקיפות כלשהן בפועל בדרום איראן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50911",
       "published_at": "2027-01-01T00:34:07+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת משמרות המהפכה בדבר פגיעת מוקשים ימיים בשתי מכליות במצר הורמוז",
    "דיווחים על תקיפות שאירעו לכאורה בדרום איראן, אשר הוכחשו בידי שני הצדדים",
    "אותנטיות הסרטון המציג פגיעת כטב\"ם במטוס בקרה אמריקני בסעודיה במרץ 2026",
    "קבלת החלטה סופית על ידי נשיא ארה\"ב בדבר חידוש המתקפות הצבאיות"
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
     "actor": "ארה\"ב",
     "declared": [
      "אין תוכנית לפעולה צבאית מיידית נגד איראן",
      "גינוי המשך הפעולות האיראניות הבלתי הולמות באזור"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי ומצור ימי שיאלץ את איראן להתפשר בנושא הגרעין",
      "שימור חופש הפעולה הצבאי בטרם חילופי הרוב בקונגרס"
     ],
     "forecast": [
      "המשך ריכוז כוחות ימיים במפרץ הפרסי לשמירה על אפשרות תקיפה",
      "הימנעות ממתקפה רחבה אם איראן תפגין גמישות במגעים מדיניים"
     ]
    },
    {
     "actor": "איראן",
     "declared": [
      "מוכנות מלאה למלחמה והתרעה כי ליריב לא תהיה המילה האחרונה",
      "כינוס פסגה דיפלומטית עם מדינות אזוריות",
      "הסטת יצוא הנפט למוצרי דלק מזוקקים ומציאת שווקים חלופיים"
     ],
     "inferred": [
      "יצירת איום על תנועת המכליות במצר הורמוז כדי לשבור את המצור הימי",
      "שימוש בערוצים מדיניים אזוריים לעקיפת הבידוד והסנקציות"
     ],
     "forecast": [
      "המשך פעולות עקיפות לשיבוש השיט במידה והסנקציות יימשכו",
      "ניסיון לתמרן מול מדינות שכנות כדי להקל על הלחץ הכלכלי"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "קבלת החלטות המבוססות על האינטרס הלאומי ארוך הטווח",
      "הכרה בכך שמטרות המלחמה טרם הושגו בזירות השונות"
     ],
     "inferred": [
      "הימנעות מפעולה צבאית עצמאית נגד איראן ללא גיבוי והובלה אמריקנית",
      "היערכות להצטרפות או לתגובה במקרה של עימות ישיר בין ארה\"ב לאיראן"
     ],
     "forecast": [
      "שמירה על כוננות ודריכות מבצעית גבוהה בתיאום צמוד עם וושינגטון"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2027/1/1/iran-to-host-meeting-with-five-regional-countries-why-it-matters?traffic_source=rss",
     "accessed_at": "2027-01-01T18:28:24+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/trump-says-nothing-imminent-iran-strikes-tehran-seeks-regional-talks",
     "accessed_at": "2027-01-01T18:28:24+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/business/2026/dec/31/oil-price-donald-trump-weighing-up-fresh-strikes-iran",
     "accessed_at": "2027-01-01T18:28:24+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202701017142",
     "accessed_at": "2027-01-01T18:28:24+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86365314/Egyptian-FM-to-visit-Tehran-to-discuss-bilateral-ties-regional",
     "accessed_at": "2027-01-01T18:28:24+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22190135",
     "accessed_at": "2027-01-01T18:28:24+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-host-regional-summit-egypt-saudi-arabia-among-expected-attendees",
     "accessed_at": "2027-01-01T18:28:24+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136259",
     "accessed_at": "2027-01-01T18:28:24+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50911",
     "accessed_at": "2027-01-01T18:28:24+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95571",
     "accessed_at": "2027-01-01T18:28:24+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383968948",
     "accessed_at": "2027-01-01T18:28:24+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/bkxkb7rmme",
     "accessed_at": "2027-01-01T18:28:24+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2027-01-01T00:40:46+00:00",
  "changes": {
   "IRAN-01011828-01": {
    "kind": "new"
   },
   "IRAN-01011828-02": {
    "kind": "new"
   },
   "IRAN-01011828-03": {
    "kind": "new"
   },
   "IRAN-01011828-04": {
    "kind": "new"
   },
   "IRAN-01011828-05": {
    "kind": "possible",
    "prev": "דיונים בארצות הברית על תקיפה באיראן",
    "score": 0.467
   },
   "IRAN-01011828-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעות במכליות נפט במצר הורמוז ומול חופי עומאן",
    "score": 1.0
   },
   "IRAN-01011828-07": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "איראן יוזמת כינוס אזורי בטהרן",
    "score": 1.0
   },
   "IRAN-01011828-08": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "דיווחים על פיצוצים בדרום איראן והכחשות הדדיות",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2027-01-01T1835__ukraine-202701011835.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2027-01-01T18:35:07+00:00",
   "window": {
    "from": "2026-12-31T18:35:07+00:00",
    "to": "2027-01-01T18:35:07+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202701011835"
   },
   "summary": "הפסקת האש הזמנית לציון השנה החדשה מתאפיינת בדיווחים על אלפי הפרות הדדיות, תקיפות כטב\"מים ופגיעות באזרחים לאורך קווי המגע. למרות מאמצי תיווך נקודתיים סביב חילופי שבויים, קווי החזית נותרו סטטיים ברובם והצדדים אינם צפויים להיכנס למשא ומתן מדיני כולל בטווח הקרוב. במקביל, אוקראינה ממשיכה לגייס תמיכה ביטחונית וכלכלית מאירופה ופועלת להרחבת הסנקציות על אספקת האנרגיה הרוסית.",
   "fronts": [
    {
     "name": "חזית מחוז דונצק",
     "status": "לחימה פעילה, תקיפות רחפנים ופגיעות באזרחים במקביל להפרות הפסקת האש"
    },
    {
     "name": "גבול מחוזות בלגורוד, קורסק ובריאנסק",
     "status": "יירוטי רחפנים ותקיפות ארטילריות מוגבלות מעבר לגבול"
    },
    {
     "name": "מרחב קו המגע הכללי",
     "status": "קיפאון טריטוריאלי כמעט מלא לאורך שנת 2026 לצד חילופי אש והסתערויות מקומיות"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-01011835-01",
     "title": "הפרות הדדיות ופגיעות באזרחים במהלך הפסקת האש של השנה החדשה",
     "summary": "הפסקת אש זמנית של יומיים סביב השנה החדשה לוותה בהאשמות הדדיות על אלפי הפרות, כאשר אוקראינה דיווחה על לפחות שישה אזרחים הרוגים ועשרות פצועים מתקיפות רחפנים והפגזות, בעוד רוסיה דיווחה על יירוט כטב\"מים ופגיעות בשטחה.",
     "axis": "חזית המגע וגבול רוסיה-אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T20:15:31+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T20:15:31+00:00",
     "last_update_at": "2027-01-01T16:07:02+00:00",
     "what_is_not_verified": "היקף ההפרות המדויק שכל צד מייחס ליריבו, ונסיבות הפגיעה המלאות בשני הצדדים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2027/01/01/the-u-s-military-has-recorded-no-long-range-strikes-during-russia-and-ukraine-s-new-year-s-truce-but-kyiv-says-russian-attacks-have-still-killed-six-civilians",
       "published_at": "2027-01-01T16:07:02+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2027/jan/01/russia-violated-new-year-ceasefire-killing-six-people-says-ukraine",
       "published_at": "2027-01-01T13:26:36+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/moscow-violates-new-year-ceasefire-over-5-000-times-as-russian-attacks-kill-at-least-6-injure-15-across-ukraine-over-past-day/",
       "published_at": "2027-01-01T09:48:54+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2027/jan/01/ukraine-war-briefing-russia-made-almost-no-battlefield-advances-in-2026-isw-analysis",
       "published_at": "2027-01-01T01:10:10+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50908",
       "published_at": "2026-12-31T21:30:06+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/ckz66dxqwvqyo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-31T20:15:31+00:00"
      }
     ],
     "places": [
      {
       "name": "בלגורוד, רוסיה",
       "lat": 50.5956,
       "lon": 36.5873
      },
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      }
     ]
    },
    {
     "id": "UKRAINE-01011835-02",
     "title": "תקיפת רחפן קטלנית על רכב בסלוביאנסק",
     "summary": "רחפן קרב פגע ברכב אזרחי בסלוביאנסק שבמחוז דונצק, פגיעה שגרמה למותו של אדם אחד ולפציעתן של שתי נשים.",
     "axis": "מחוז דונצק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T08:10:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T17:15:00+00:00",
     "last_update_at": "2027-01-01T17:15:00+00:00",
     "what_is_not_verified": "אין אימות עצמאי מעבר להודעת משרד התובע המחוזי האוקראיני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2027/01/01/8070379/",
       "published_at": "2027-01-01T17:15:00+00:00"
      }
     ],
     "places": [
      {
       "name": "סלוביאנסק, אוקראינה",
       "lat": 48.8523,
       "lon": 37.6058
      }
     ]
    },
    {
     "id": "UKRAINE-01011835-03",
     "title": "התחייבות נורווגית לסיוע ביטחוני נרחב לאוקראינה לשנת 2027",
     "summary": "נורווגיה תעביר סיוע צבאי וביטחוני בסך 7 מיליארד אירו לאוקראינה במהלך שנת 2027, בעת שהיא נוטלת את ראשות הארגון לביטחון ולשיתוף פעולה באירופה.",
     "axis": "סיוע צבאי ודיפלומטיה בינלאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T17:58:00+00:00",
     "last_update_at": "2027-01-01T18:10:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4201032-norway-to-allocate-eur-7b-for-ukraines-defense-this-year-zelensky.html",
       "published_at": "2027-01-01T18:10:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2027/01/01/8070388/",
       "published_at": "2027-01-01T17:58:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-01011835-04",
     "title": "פולין הגישה מחאה רשמית לרוסיה בעקבות חדירת כטב\"ם לשטחה",
     "summary": "משרד החוץ הפולני העביר למוסקבה איגרת מחאה בליווי תצלומים, המאששים לטענתו כי כלי הטיס שחדר למרחב האווירי הפולני והתרסק בסוף דצמבר היה כטב\"ם תקיפה רוסי.",
     "axis": "זירה דיפלומטית וביטחון אזורי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T15:57:00+00:00",
     "last_update_at": "2027-01-01T15:57:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2027/01/01/8070371/",
       "published_at": "2027-01-01T15:57:00+00:00"
      }
     ],
     "places": [
      {
       "name": "הרובישוב, פולין",
       "lat": 50.8068,
       "lon": 23.8863
      }
     ]
    },
    {
     "id": "UKRAINE-01011835-05",
     "title": "כניסת איסור האיחוד האירופי על גז טבעי נוזלי מרוסיה לתוקף",
     "summary": "האיחוד האירופי החל ביישום איסור רשמי על יבוא גז טבעי נוזלי מרוסיה, במטרה לצמצם את התלות האנרגטית ולבלום לחץ כלכלי רוסי.",
     "axis": "סנקציות וכלכלה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T08:47:27+00:00",
     "last_update_at": "2027-01-01T08:47:27+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russia-loses-largest-lng-market-as-eu-ban-takes-effect/",
       "published_at": "2027-01-01T08:47:27+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-01011835-06",
     "title": "הערכות להמשך הלחימה והיעדר סיכוי למו\"מ משמעותי בחודשים הקרובים",
     "summary": "הערכות מודיעין ומנהיגים אירופים גורסות כי הלחימה תימשך ללא פריצת דרך מדינית עד לאביב 2027 לפחות, כשקווי החזית נותרו כמעט ללא תזוזה טריטוריאלית משמעותית במהלך שנת 2026.",
     "axis": "משא ומתן והערכת המערכה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T01:10:10+00:00",
     "last_update_at": "2027-01-01T15:37:00+00:00",
     "what_is_not_verified": "כוונותיו המבצעיות והאסטרטגיות המדויקות של פוטין להמשך עונת החורף",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4201002-stubb-sees-no-prospect-of-russiaukraine-war-ending-soon.html",
       "published_at": "2027-01-01T15:37:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4200990-putin-unlikely-to-enter-talks-to-end-ukraine-war-before-spring-2027-isw.html",
       "published_at": "2027-01-01T14:30:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2027/01/01/8070366/",
       "published_at": "2027-01-01T14:13:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2027/jan/01/ukraine-war-briefing-russia-made-almost-no-battlefield-advances-in-2026-isw-analysis",
       "published_at": "2027-01-01T01:10:10+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-01011835-07",
     "title": "שיחות בתיווך ארצות הברית בנוגע לחילופי שבויים",
     "summary": "שליח נשיאותי מיוחד מארצות הברית ציין כי מתנהלים מגעים מול רוסיה ואוקראינה להוצאה לפועל של סבבי חילופי שבויים נוספים ולמציאת מכנה משותף דיפלומטי.",
     "axis": "משא ומתן וסוגיות הומניטריות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T20:15:31+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T20:15:31+00:00",
     "last_update_at": "2027-01-01T04:34:01+00:00",
     "what_is_not_verified": "פרטי המתווה ומספר השבויים המיועדים לשחרור",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2244011",
       "published_at": "2027-01-01T04:34:01+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/ckz66dxqwvqyo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-31T20:15:31+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-01011835-08",
     "title": "מעצר עובדת בית קפה בחשד לניסיון הרעלת חיילים אוקראינים",
     "summary": "שירות הביטחון של אוקראינה עצר בריסטה שעל פי החשד גויסה על ידי גורמים רוסיים במטרה להחדיר חומר רעיל למשקאות של לובשי מדים.",
     "axis": "ביטחון פנים וסיכול ריגול באוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T13:47:52+00:00",
     "last_update_at": "2027-01-01T13:47:52+00:00",
     "what_is_not_verified": "אימות ראיות המשפט מעבר להודעת הרשת של שירות הביטחון האוקראיני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_sbu",
       "url": "https://kyivindependent.com/sbu-arrests-barista-allegedly-recruited-by-russia-to-poison-ukrainian-soldiers-coffee/",
       "published_at": "2027-01-01T13:47:52+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-01011835-09",
     "title": "שיחות אוקראיניות מול ליטא ודנמרק לקידום הצטרפות לאיחוד האירופי ופיתוח הגנה אווירית",
     "summary": "קייב פתחה במגעים רשמיים מול ליטא עם כניסתה לנשיאות מועצת האיחוד האירופי במטרה להאיץ את תהליך ההצטרפות, ותיאמה עם דנמרק פיתוח מערכת הגנה מטילים.",
     "axis": "זירה מדינית וסיוע צבאי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T15:22:00+00:00",
     "last_update_at": "2027-01-01T17:23:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4201027-ukraine-to-be-among-lithuanias-priorities-during-its-eu-presidency-zelensky.html",
       "published_at": "2027-01-01T17:23:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2027/01/01/8070376/",
       "published_at": "2027-01-01T17:03:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4201021-zelensky-discusses-development-of-freyja-antiballistic-missile-system-with-frederiksen.html",
       "published_at": "2027-01-01T16:56:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2027/01/01/8070369/",
       "published_at": "2027-01-01T15:22:00+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספרי הנפגעים וההפרות המדויקים שנמסרו על ידי המטות הצבאיים של רוסיה ואוקראינה",
    "טענות תחקיר עיתונאי על מעורבות כוחות מודיעין אוקראיניים בלחימה או פגיעה באזרחים בסודאן",
    "טענות השלטונות המקומיים בדונצק בנוגע להיקף הילדים שנפגעו",
    "קיומו של קשר ישיר בין פיצוץ רימון או שריפות דירה בקייב לבין הלחימה בחזית"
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
      "התקדמות מואצת בתהליך ההצטרפות לאיחוד האירופי וסגירת פרקי משא ומתן",
      "הידוק הסנקציות המערביות נגד המערכת הכלכלית המממנת את המלחמה של רוסיה",
      "השגת סיוע צבאי, מטוסי קרב ומערכות הגנה אווירית מתקדמות"
     ],
     "inferred": [
      "הישענות מלאה על מדינות המערב כדי לפצות על פערי חימוש ושחיקה בחזית",
      "שימור קווי ההגנה הקיימים ומניעת הישגים טריטוריאליים מרוסיה במהלך החורף"
     ],
     "forecast": [
      "המשך בלימת מתקפות רוסיות תוך לחץ דיפלומטי מתמיד להזרמת תקציבים ונשק מאירופה"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "המשך ביצוע משימות המבצע הצבאי המיוחד עד להשגת יעדיו",
      "שמירה על ביטחון המדינה והגנה על עמדותיה מול כוחות אוקראינה"
     ],
     "inferred": [
      "שחיקת ההתנגדות והחוסן האזרחי-צבאי של אוקראינה באמצעות מתקפות כטב\"מים והפגזות בחורף",
      "דחיית כל משא ומתן מדיני מהותי עד לשיפור העמדות בשטח לקראת האביב"
     ],
     "forecast": [
      "המשך הפעלת לחץ צבאי מקומי לאורך קווי המגע ושימוש נרחב בכטב\"מים תוקפים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/ckz66dxqwvqyo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2027-01-01T18:35:07+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2027/jan/01/ukraine-war-briefing-russia-made-almost-no-battlefield-advances-in-2026-isw-analysis",
     "accessed_at": "2027-01-01T18:35:07+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/sbu-arrests-barista-allegedly-recruited-by-russia-to-poison-ukrainian-soldiers-coffee/",
     "accessed_at": "2027-01-01T18:35:07+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/feature/2027/01/01/the-u-s-military-has-recorded-no-long-range-strikes-during-russia-and-ukraine-s-new-year-s-truce-but-kyiv-says-russian-attacks-have-still-killed-six-civilians",
     "accessed_at": "2027-01-01T18:35:07+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2027/01/01/8070369/",
     "accessed_at": "2027-01-01T18:35:07+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2244011",
     "accessed_at": "2027-01-01T18:35:07+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50908",
     "accessed_at": "2027-01-01T18:35:07+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4201021-zelensky-discusses-development-of-freyja-antiballistic-missile-system-with-frederiksen.html",
     "accessed_at": "2027-01-01T18:35:07+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2027-01-01T00:45:44+00:00",
  "changes": {
   "UKRAINE-01011835-01": {
    "kind": "new"
   },
   "UKRAINE-01011835-02": {
    "kind": "new"
   },
   "UKRAINE-01011835-03": {
    "kind": "new"
   },
   "UKRAINE-01011835-04": {
    "kind": "new"
   },
   "UKRAINE-01011835-05": {
    "kind": "new"
   },
   "UKRAINE-01011835-06": {
    "kind": "new"
   },
   "UKRAINE-01011835-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפסקת אש בת יומיים לשנה החדשה נכנסה לתוקף לצד חילופי האשמות על הפרות",
    "score": 1.0
   },
   "UKRAINE-01011835-08": {
    "kind": "new"
   },
   "UKRAINE-01011835-09": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2027-01-01T1842__north-202701011842.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2027-01-01T18:42:31+00:00",
   "window": {
    "from": "2026-12-31T18:42:31+00:00",
    "to": "2027-01-01T18:42:31+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202701011842"
   },
   "summary": "הגזרה הצפונית מתאפיינת בפעילות קרקעית ישראלית מתחדשת בדרום סוריה לצד תקיפות אוויריות וארטילריות נמשכות בדרום לבנון, במקביל לתחילת פינויו המדורג של כוח יוניפי\"ל. במקביל, המתיחות הפנים-לבנונית מגיעה לנקודת רתיחה עם עימותים אלימים והשלכת רימונים בביירות בין תומכי חיזבאללה לכוחות הביטחון המקומיים על רקע ניסיונות הממשלה להגביל את פעילות הארגון ולהעמיד לדין את פעיליו. תמונת המצב משקפת לחץ צבאי ישראלי מקביל בסוריה ובלבנון אל מול משבר שלטוני חמור המערער את היציבות בתוך לבנון.",
   "fronts": [
    {
     "name": "דרום סוריה (קוניטרה ודרעא)",
     "status": "כניסת טנקים וירי צה\"ל לאזורי חיץ חקלאיים לצד הצהרות ישראליות השוללות נסיגה"
    },
    {
     "name": "דרום לבנון",
     "status": "תקיפות אוויריות, ארטילריה ופיצוץ רחפנים ישראליים במקביל לתחילת נסיגת כוח יוניפי\"ל"
    },
    {
     "name": "החזית הפנים-לבנונית (ביירות)",
     "status": "עימותים חמושים ופצועים רבים בין פעילי חיזבאללה לצבא ולכוחות הביטחון סביב איסור פעילות הנשק"
    }
   ],
   "events": [
    {
     "id": "NORTH-01011842-01",
     "title": "התקדמות טנקים וירי צה\"ל בדרום סוריה",
     "summary": "טנקים של צה\"ל נכנסו לאזור ואדי אל-רקאד במחוז דרעא ולסביבת סכר אל-מנטרה בקוניטרה, וכוחות ישראליים ביצעו ירי לעבר שטחים חקלאיים ופאתי הכפר אל-מושייריפה.",
     "axis": "דרום סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T14:58:25+00:00",
     "last_update_at": "2027-01-01T16:47:45+00:00",
     "what_is_not_verified": "היקף ההתקדמות המדויק ומידת השהייה של הכוחות בשטח אינם מאומתים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2027/1/1/israeli-tanks-advance-in-southern-syria-on-first-day-of-2027?traffic_source=rss",
       "published_at": "2027-01-01T16:47:45+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-forces-open-fire-southern-syrias-quneitra",
       "published_at": "2027-01-01T15:59:06+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-forces-fire-toward-farmland-advance-with-tanks-in-southeastern-syria/4178143",
       "published_at": "2027-01-01T14:58:25+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-01011842-02",
     "title": "הצהרת ראש הממשלה על המשך הלחימה והכחשת נסיגה מסוריה",
     "summary": "ראש ממשלת ישראל גדי איזנקוט הצהיר כי יעדי המלחמה טרם הושגו בחזיתות השונות והכחיש דיווחים על הסכמות לנסיגת כוחות מגבול סוריה.",
     "axis": "ישראל - סוריה ולבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T12:30:20+00:00",
     "last_update_at": "2027-01-01T16:17:44+00:00",
     "what_is_not_verified": "קיומם של מגעים מדיניים חשאיים או הסכמות לנסיגה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-premier-says-war-remains-unfinished-objectives-unmet-on-multiple-fronts/4178196",
       "published_at": "2027-01-01T16:17:44+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-forces-open-fire-southern-syrias-quneitra",
       "published_at": "2027-01-01T15:59:06+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2027/01/eisenkot-keeps-military-pressure-gaza-lebanon-eye-diplomacy",
       "published_at": "2027-01-01T12:30:20+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-01011842-03",
     "title": "תקיפות אוויריות, ארטילריה ופיצוץ רחפנים ישראליים בדרום לבנון",
     "summary": "כוחות צה\"ל תקפו מהאוויר וביצעו ירי ארטילרי לעבר שורת כפרים ואזורים פתוחים בדרום לבנון, לצד פיצוץ מספר רחפני נפץ על גבי מבנים בעיירות קבריח'א ומיפדון.",
     "axis": "דרום לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T13:59:05+00:00",
     "last_update_at": "2027-01-01T15:55:15+00:00",
     "what_is_not_verified": "מספר הנפגעים והיקף הנזק המלא במבנים שהותקפו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_d9ca6dd70321b9df",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-airstrikes-shelling-hit-southern-lebanon-on-new-year-s-day/4178182",
       "published_at": "2027-01-01T15:55:15+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_d9ca6dd70321b9df",
       "url": "https://english.almanar.com.lb/article/170717/",
       "published_at": "2027-01-01T15:54:11+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_d468442eaac005aa",
       "url": "https://english.almanar.com.lb/article/170642/",
       "published_at": "2027-01-01T15:36:22+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_d9ca6dd70321b9df",
       "url": "https://t.me/abualiexpress/136286",
       "published_at": "2027-01-01T14:14:55+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_2f7441de537f3068",
       "url": "https://english.almanar.com.lb/article/170607/",
       "published_at": "2027-01-01T13:59:05+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-מנצורי, לבנון",
       "lat": 33.1737,
       "lon": 35.2111
      },
      {
       "name": "מיפדון, לבנון",
       "lat": 33.3485,
       "lon": 35.4772
      },
      {
       "name": "קבריח'א, לבנון",
       "lat": 33.2524,
       "lon": 35.4663
      }
     ]
    },
    {
     "id": "NORTH-01011842-04",
     "title": "עימותים אלימים בביירות בין תומכי חיזבאללה לצבא ולכוחות הביטחון הלבנוניים",
     "summary": "הפגנות וחסימות צירים שיזם חיזבאללה בביירות ובסביבת נמל התעופה הידרדרו לעימותים חמושים והשלכת רימון יד לעבר כוחות הביטחון, שהביאו לפציעת עשרות אנשי ביטחון ומפגינים ולמותו של פעיל הארגון.",
     "axis": "הזירה הפנים-לבנונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T19:36:43+00:00",
     "last_update_at": "2027-01-01T15:51:19+00:00",
     "what_is_not_verified": "מספר הנפגעים הכולל בקרב המפגינים מעבר למספר אנשי הביטחון הפצועים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/lebanon-says-24-security-personnel-were-wounded-new-years-eve-protests",
       "published_at": "2027-01-01T15:51:19+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2027/1/1/lebanon-says-24-soldiers-security-personnel-wounded-by-protesters?traffic_source=rss",
       "published_at": "2027-01-01T14:47:35+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2027/01/lebanon-says-24-security-personnel-were-wounded-new-years-eve-protests",
       "published_at": "2027-01-01T12:46:27+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/lebanese-army-says-24-security-personnel-injured-during-protests-in-beirut/4178020",
       "published_at": "2027-01-01T12:24:49+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136270",
       "published_at": "2027-01-01T09:54:09+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50905",
       "published_at": "2026-12-31T19:39:12+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136245",
       "published_at": "2026-12-31T19:36:43+00:00"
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
     "id": "NORTH-01011842-05",
     "title": "הפגנות מחאה של חיזבאללה בדרום לבנון נגד ממשלת לבנון",
     "summary": "הנהגת אזור ג'בל עאמל בחיזבאללה ארגנה עצרות מחאה תחת הכותרת יום שישי של זעם מול מסגדים במספר עיירות בדרום לבנון, במחאה על החלטות הממשלה והתעלמותה מהפעולות הישראליות.",
     "axis": "דרום לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2027-01-01T17:49:07+00:00",
     "last_update_at": "2027-01-01T17:49:07+00:00",
     "what_is_not_verified": "היקף המשתתפים המדויק בהפגנות בעיירות השונות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_49b308a30411a340",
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
     "id": "NORTH-01011842-06",
     "title": "תחילת צמצום ונסיגת כוח יוניפי\"ל מדרום לבנון",
     "summary": "כוח שמירת השלום של האו\"ם יוניפי\"ל הודיע על פתיחת תהליך מדורג להפחתת כוחותיו ויציאה מדרום לבנון בעקבות סיום המנדט שלו, תהליך שצפוי להסתיים עד סוף שנת 2027.",
     "axis": "דרום לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2027-01-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2027-01-01T09:28:48+00:00",
     "last_update_at": "2027-01-01T16:07:28+00:00",
     "what_is_not_verified": "אופן העברת השליטה הביטחונית בפועל לצבא לבנון לאורך כל שלבי הנסיגה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/170727/",
       "published_at": "2027-01-01T16:07:28+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/un-peacekeeping-force-in-southern-lebanon-begins-troop-drawdown-withdrawal-/4178175",
       "published_at": "2027-01-01T15:47:41+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/un-peacekeepers-begin-withdrawing-southern-lebanon-after-nearly-50-years",
       "published_at": "2027-01-01T15:04:43+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/unifil-begins-final-year-in-lebanon",
       "published_at": "2027-01-01T09:28:48+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספר ההרוגים והפצועים המלא מקרב פעילי חיזבאללה בעימותים בביירות",
    "מידת עומק התקדמות הטנקים הישראליים בתוך שטח סוריה והקמת עמדות קבועות",
    "פרטי המנגנון המעשי לפירוק נשק של ארגונים חמושים והטמעתם בצבא"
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
      "המשך הלחימה עד להשגת היעדים המלאים בחזיתות השונות",
      "שלילת כל הסכמה על נסיגת כוחות צה\"ל מגבול סוריה"
     ],
     "inferred": [
      "שמירה על אזור חיץ ביטחוני בדרום לבנון ובדרום סוריה ומניעת התבססות מחודשת של גורמי אויב",
      "הפעלת לחץ צבאי רציף לשם יצירת מנוף לפתרונות מדיניים עתידיים"
     ],
     "forecast": [
      "המשך פעילות הסיכול והתקיפות הממוקדות מהאוויר והיבשה בדרום לבנון ובדרום סוריה"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "המשך מאבק והפגנות נגד החלטות ממשלת לבנון הפוגעות בארגון ובהתנגדות",
      "גינוי שתיקת הרשויות הלבנוניות מול התקיפות וההפרות של צה\"ל בדרום"
     ],
     "inferred": [
      "בלימת הניסיונות של ממשלת לבנון להגביל את ארסנל הנשק והפעילות הצבאית של הארגון",
      "הפגנת כוח ברחובות ביירות ובדרום כדי להרתיע את מנגנוני הביטחון של המדינה"
     ],
     "forecast": [
      "החרפת החיכוך הישיר מול צבא לבנון ומחאות אלימות סביב מוקדי שלטון ותחבורה"
     ]
    },
    {
     "actor": "ממשלת לבנון וצבא לבנון",
     "declared": [
      "החלת מונופול של המדינה על החזקת נשק וקבלת החלטות ביטחוניות",
      "מניעת תקיפות על אנשי ביטחון והעמדה לדין של פעילי הברחת חומרי נפץ"
     ],
     "inferred": [
      "חיזוק המשילות המדינתית וסמכות הצבא בדרום לבנון עם תחילת עזיבת כוחות האו\"ם",
      "מניעת גרירת לבנון להמשך הלחימה האזורית באמצעות הגבלת פעילות חיזבאללה"
     ],
     "forecast": [
      "התגברות האתגר הביטחוני באכיפת החוק מול התנגדות עממית וחמושה של תומכי חיזבאללה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2027/1/1/lebanon-says-24-soldiers-security-personnel-wounded-by-protesters?traffic_source=rss",
     "accessed_at": "2027-01-01T18:42:31+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/170727/",
     "accessed_at": "2027-01-01T18:42:31+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2027/01/lebanon-says-24-security-personnel-were-wounded-new-years-eve-protests",
     "accessed_at": "2027-01-01T18:42:31+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/un-peacekeeping-force-in-southern-lebanon-begins-troop-drawdown-withdrawal-/4178175",
     "accessed_at": "2027-01-01T18:42:31+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/unifil-begins-final-year-in-lebanon",
     "accessed_at": "2027-01-01T18:42:31+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/un-peacekeepers-begin-withdrawing-southern-lebanon-after-nearly-50-years",
     "accessed_at": "2027-01-01T18:42:31+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/lebanon-says-24-security-personnel-were-wounded-new-years-eve-protests",
     "accessed_at": "2027-01-01T18:42:31+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136245",
     "accessed_at": "2027-01-01T18:42:31+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50905",
     "accessed_at": "2027-01-01T18:42:31+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2027-01-01T00:51:33+00:00",
  "changes": {
   "NORTH-01011842-01": {
    "kind": "new"
   },
   "NORTH-01011842-02": {
    "kind": "new"
   },
   "NORTH-01011842-03": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "פשיטה צבאית ותקיפות של כוחות ישראליים במחוז דרעא בדרום-מערב סוריה",
    "score": 0.65
   },
   "NORTH-01011842-04": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "הפגנות חסימות כבישים והשלכת רימון לעבר חיילי צבא לבנון בביירות",
    "score": 1.0
   },
   "NORTH-01011842-05": {
    "kind": "new"
   },
   "NORTH-01011842-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פקיעת מנדט כוח יוניפי\"ל בדרום לבנון ותחילת נסיגתו",
    "score": 0.65
   }
  }
 }
};
