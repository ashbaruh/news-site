/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-11-29T1855__yemen-202611291855.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-11-29T18:55:49+00:00",
   "window": {
    "from": "2026-11-28T18:55:49+00:00",
    "to": "2026-11-29T18:55:49+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202611291855"
   },
   "summary": "הלחימה בתימן מסלימה כאשר החות'ים מגבירים את שיגורי הטילים לעבר ערי סעודיה ומתקני האנרגיה שלה, ומאיימים ישירות על נמלי ים סוף בעקבות תקיפות והתרעות פינוי בנמל ראס עיסא. במקביל, כוחות ממשלת תימן והקואליציה מרכזים מאמץ בלימה מול התקדמות חות'ית לעבר העיר עדן ופועלים להסרת המצור מעל תעז. בתגובה להתרחבות האיומים פרסה פקיסטן כוחות צבאיים בתוך שטח סעודיה כדי לסייע בהגנת הממלכה במסגרת בריתות הגנה אזוריות.",
   "fronts": [
    {
     "name": "חזית תימן–סעודיה",
     "status": "הסלמה חריפה הכוללת ירי טילים לעבר יעדים בעומק הממלכה ותקיפות הדדיות על נמלים ותשתיות"
    },
    {
     "name": "חזית מחוז עדן ודרום תימן",
     "status": "התקדמות כוחות חות'יים לעבר בירת הממשלה הזמנית, תוך הצבת קו אדום צבאי מצד הקואליציה"
    },
    {
     "name": "חזית תעז",
     "status": "מצור חות'י מתמשך וחילופי אש שמובילים לנפגעים בקרב אזרחים"
    },
    {
     "name": "חזית ים סוף ומצר באב אל-מנדב",
     "status": "מתיחות ואיומים חות'יים לפגיעה בנמלי החוף הסעודיים לצד איומים על נתיבי השיט לאחר נסיגת כוחות ממשלתיים"
    }
   ],
   "events": [
    {
     "id": "YEMEN-11291855-01",
     "title": "התרעת פינוי ותקיפת נמל ראס עיסא לצד איומי חות'ים על נמלי סעודיה",
     "summary": "הקואליציה בהובלת סעודיה קראה לאזרחים להתפנות מנמל ראס עיסא ולאחר מכן דווח על תקיפתו. בתגובה איימו החות'ים לתקוף נמלים סעודיים לאורך ים סוף ובראשם נמל ג'דה.",
     "axis": "העימות בין החות'ים לקואליציה הסעודית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T09:42:08+00:00",
     "last_update_at": "2026-11-29T15:08:11+00:00",
     "what_is_not_verified": "היקף הנזק או תוצאות התקיפה בנמל ראס עיסא טרם פורטו באופן מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_gcaptain",
       "source_root_id": "or_unknown_origin",
       "url": "https://gcaptain.com/houthis-threaten-saudi-red-sea-ports-as-coalition-mounts-military-response/",
       "published_at": "2026-11-29T15:08:11+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-coalition-issues-yemen-evacuation-warning",
       "published_at": "2026-11-29T12:58:54+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134427",
       "published_at": "2026-11-29T09:42:08+00:00"
      }
     ],
     "places": [
      {
       "name": "ראס עיסא, תימן",
       "lat": 15.1885,
       "lon": 42.6625
      },
      {
       "name": "ג'דה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      }
     ]
    },
    {
     "id": "YEMEN-11291855-02",
     "title": "שיגורי טילים לעבר סעודיה ויירוטים מעל ריאד ואזורי החוף",
     "summary": "מערכות ההגנה של סעודיה יירטו טילים בליסטיים וטילי שיוט ששוגרו לעבר ריאד, המחוז המזרחי ואל-שוקאיק, לאחר שהחות'ים טענו לתקיפת נמל התעופה הבינלאומי בריאד ומתקני אנרגיה בג'אזאן.",
     "axis": "תקיפות החות'ים נגד סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T22:32:40+00:00",
     "last_update_at": "2026-11-29T12:58:54+00:00",
     "what_is_not_verified": "מידת הפגיעה המדויקת במתקנים הסעודיים מעבר לדיווח על נפגעים בבית הזיקוק בג'אזאן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-coalition-issues-yemen-evacuation-warning",
       "published_at": "2026-11-29T12:58:54+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-684",
       "published_at": "2026-11-29T07:53:08+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/saudi-arabia-intercepts-missiles-houthis-claim-attacks",
       "published_at": "2026-11-28T22:32:40+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      },
      {
       "name": "ג'אזאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      },
      {
       "name": "אל-שוקאיק, סעודיה",
       "lat": 17.7218,
       "lon": 42.026
      }
     ]
    },
    {
     "id": "YEMEN-11291855-03",
     "title": "הצבת כוחות צבא פקיסטניים בשטחי ערב הסעודית",
     "summary": "פקיסטן הודיעה רשמית על שליחת כוחות צבאיים לשטח ערב הסעודית כדי לסייע בחיזוק מערכי ההגנה של הממלכה מול התקפות המורדים החות'ים, בהתאם להסכמי הגנה הדדיים.",
     "axis": "הקואליציה להגנת סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T09:27:12+00:00",
     "last_update_at": "2026-11-29T17:34:13+00:00",
     "what_is_not_verified": "היקף הכוחות הפקיסטניים ומיקומם המדויק בתוך סעודיה לא פורטו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/pakistan-will-send-troops-to-saudi-arabia-to-strengthen-defenses",
       "published_at": "2026-11-29T17:34:13+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/pakistan-sends-troops-saudi-arabia-houthi-attacks-test-new-defence-pact",
       "published_at": "2026-11-29T16:23:21+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261129-live-pakistan-sends-troops-to-saudi-arabia-as-yemen-s-houthis-threaten-red-sea-ports",
       "published_at": "2026-11-29T10:27:14+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/pakistan-will-send-troops-saudi-arabia-bolster-defences",
       "published_at": "2026-11-29T09:27:12+00:00"
      }
     ],
     "places": [
      {
       "name": "רוואלפינדי, פקיסטן",
       "lat": 33.5915,
       "lon": 73.0537
      }
     ]
    },
    {
     "id": "YEMEN-11291855-04",
     "title": "הצהרת הקואליציה על קו אדום בעדן ותנאי לסיום הלחימה",
     "summary": "דובר הקואליציה הצהיר כי המלחמה תוכל להסתיים אם החות'ים יקבלו את מתווה האו\"ם, אך הדגיש כי סעודיה הציבה קו אדום להגנה על בירת הממשלה הזמנית בעדן מול התקדמות החות'ים.",
     "axis": "המאמץ המדיני והצבאי סביב עדן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T10:46:26+00:00",
     "last_update_at": "2026-11-29T13:40:35+00:00",
     "what_is_not_verified": "עמדת החות'ים הרשמית העדכנית ביחס לתנאי מתווה האו\"ם שצוין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/11/29/war-can-end-tomorrow-saudi-led-coalition-urges-houthis-to-join-un-plan?traffic_source=rss",
       "published_at": "2026-11-29T13:40:35+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/11/29/as-houthis-advance-on-aden-another-aid-lifeline-for-yemen-is-at-risk?traffic_source=rss",
       "published_at": "2026-11-29T13:12:25+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemen-war-can-end-tomorrow-if-houthis-come-table",
       "published_at": "2026-11-29T12:30:06+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemen-war-can-end-tomorrow-if-houthis-come-table-saudi-led-coalition",
       "published_at": "2026-11-29T10:47:11+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/yemen-war-can-end-tomorrow-if-houthis-come-table-saudi-led-coalition-official",
       "published_at": "2026-11-29T10:46:26+00:00"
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
     "id": "YEMEN-11291855-05",
     "title": "מתקפה נרחבת של צבא תימן נגד יעדים חות'יים",
     "summary": "דובר כוחות הממשלה בתימן הודיע על ביצוע מאות תקיפות נגד עמדות, ביצורים וכוחות תגבורת של החות'ים, וטען לעשרות נפגעים ופגיעה בכלים מבצעיים.",
     "axis": "הלחימה הפנימית בתימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T15:48:43+00:00",
     "last_update_at": "2026-11-29T17:09:55+00:00",
     "what_is_not_verified": "מספר הנפגעים והאבדות בקרב החות'ים מבוסס על הודעת צד אחד בלבד ולא אומת על ידי מקור עצמאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-government-forces-say-killed-123-houthis",
       "published_at": "2026-11-29T17:09:55+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156731",
       "published_at": "2026-11-29T15:48:43+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-11291855-06",
     "title": "טענות לתקיפות אוויריות במחוזות אל-בידא ואל-ג'וף",
     "summary": "החות'ים טענו כי מטוסי הקואליציה ביצעו תקיפות אוויריות באזורים הרריים במחוזות אל-בידא ואל-ג'וף, ללא אישור רשמי של הקואליציה לדיווחים אלה.",
     "axis": "הלחימה הפנימית בתימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T12:16:59+00:00",
     "last_update_at": "2026-11-29T12:16:59+00:00",
     "what_is_not_verified": "קיום התקיפות בפועל והיקפן לא אושרו בידי הקואליציה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-air-strikes-struck-multiple-areas-yemen",
       "published_at": "2026-11-29T12:16:59+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-11291855-07",
     "title": "פגיעה באזרחים בהפגזה וצליפה בעיר תעז",
     "summary": "סוכנות הידיעות המזוהה עם ממשלת תימן דיווחה על פציעתם של מספר אזרחים, מרביתם ילדים, כתוצאה מפעילות ירי והפגזות של חות'ים בעיר תעז הנמצאת תחת מצור.",
     "axis": "הלחימה הפנימית בתימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T12:30:06+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T12:30:06+00:00",
     "last_update_at": "2026-11-29T18:47:14+00:00",
     "what_is_not_verified": "פרטי הנפגעים והאירוע המדויקים לא אומתו באופן בלתי תלוי מעבר לכותרת סוכנות הידיעות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156750",
       "published_at": "2026-11-29T18:47:14+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemen-war-can-end-tomorrow-if-houthis-come-table",
       "published_at": "2026-11-29T12:30:06+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    }
   ],
   "not_verified": [
    "טענת צבא תימן על הריגת 123 מפקדים ולוחמים חות'יים והשמדת 72 כלים מבצעיים",
    "טענות החות'ים על תקיפות אוויריות של הקואליציה במחוזות אל-בידא ואל-ג'וף שלא קיבלו אישור מהקואליציה",
    "מידת הנזק המדויקת שנגרמה בנמל ראס עיסא כתוצאה מתקיפת הקואליציה",
    "גודל והרכב הכוח הצבאי שפקיסטן שלחה לתוך שטח ערב הסעודית"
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
     "value": 3.3094,
     "unit": "ILS",
     "change_pct": -0.54,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ערב הסעודית והקואליציה",
     "declared": [
      "הגנה על הבירה הזמנית עדן ומניעת נפילתה לידי המורדים",
      "הפעלת לחץ צבאי שיוביל את החות'ים לשולחן המשא ומתן במסגרת מתווה האו\"ם",
      "שלילת איומים על חופש השיט בדרום ים סוף ובמצר באב אל-מנדב"
     ],
     "inferred": [
      "מניעת פגיעה במעמדה הכלכלי ובמיזמי הפיתוח והאירועים הבינלאומיים המתוכננים בה עקב ירי טילים שבועי",
      "גיוס בריתות צבאיות אזוריות עם מדינות כפקיסטן לעיבוי ההגנה בשטחה מבלי לשקוע בלחימה יבשתית נרחבת"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות בתשתיות ובנמלים שבשליטת החות'ים לצד תגבור מערכי היירוט האוויריים",
      "היערכות להמשך הלחימה אל תוך השנה הבאה תוך התמקדות בבלימת התקדמות החות'ים לדרום תימן"
     ]
    },
    {
     "actor": "התנועה החות'ית",
     "declared": [
      "תקיפת כלל הנמלים הסעודיים בים סוף, כולל ג'דה, בתגובה לפגיעה במתקנים בשליטתם",
      "המשך פגיעה בשדות תעופה, בתי זיקוק ותחנות כוח בעומק סעודיה"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי ישיר על ריאד כדי לכפות עליה הפסקת תקיפות אוויר וויתורים פוליטיים",
      "מינוף היתרון הטריטוריאלי בתימן לכיבוש מוקדי שלטון מרכזיים בדרום ובראשם עדן"
     ],
     "forecast": [
      "המשך ניסיונות שיגור של טילים וכטב\"מים לעבר מתקני אנרגיה ונמלים בעומק שטח סעודיה",
      "החרפת הלחץ הצבאי על פאתי עדן וסביב העיר תעז תוך התעלמות מיוזמות מדיניות של האו\"ם"
     ]
    },
    {
     "actor": "ממשלת תימן המוכרת בינלאומית",
     "declared": [
      "הגנה על הבירה הזמנית עדן והסרת המצור מעל העיר תעז",
      "פגיעה בריכוזי כוחות, ביצורים וציוד לחימה של החות'ים"
     ],
     "inferred": [
      "בלימת קריסה טוטאלית בדרום המדינה לאחר נסיגות קודמות בסמוך למצר באב אל-מנדב",
      "תלות מוחלטת בסיוע אווירי וצבאי של סעודיה ובעלות בריתה לשמירה על נכסיה המעטים שנותרו"
     ],
     "forecast": [
      "התמקדות בלחימת מגננה סביב עדן ותעז תוך קושי ממשי להשיב שטחים שאבדו בצפון המדינה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/11/29/as-houthis-advance-on-aden-another-aid-lifeline-for-yemen-is-at-risk?traffic_source=rss",
     "accessed_at": "2026-11-29T18:55:49+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/11/yemen-war-can-end-tomorrow-if-houthis-come-table-saudi-led-coalition-official",
     "accessed_at": "2026-11-29T18:55:49+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261129-live-pakistan-sends-troops-to-saudi-arabia-as-yemen-s-houthis-threaten-red-sea-ports",
     "accessed_at": "2026-11-29T18:55:49+00:00"
    },
    {
     "source_id": "src_gcaptain",
     "url": "https://gcaptain.com/houthis-threaten-saudi-red-sea-ports-as-coalition-mounts-military-response/",
     "accessed_at": "2026-11-29T18:55:49+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-air-strikes-struck-multiple-areas-yemen",
     "accessed_at": "2026-11-29T18:55:49+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/yemen-war-can-end-tomorrow-if-houthis-come-table",
     "accessed_at": "2026-11-29T18:55:49+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/156750",
     "accessed_at": "2026-11-29T18:55:49+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134427",
     "accessed_at": "2026-11-29T18:55:49+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-29T00:49:42+00:00",
  "changes": {
   "YEMEN-11291855-01": {
    "kind": "possible",
    "prev": "טענות החות'ים לתקיפות נרחבות נגד תשתיות אנרגיה ושדות תעופה בסעודיה",
    "score": 0.467
   },
   "YEMEN-11291855-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "יירוט טיל בליסטי לעבר מתקני התפלה וכוח באל-שוקייק",
    "score": 1.0
   },
   "YEMEN-11291855-03": {
    "kind": "new"
   },
   "YEMEN-11291855-04": {
    "kind": "new"
   },
   "YEMEN-11291855-05": {
    "kind": "new"
   },
   "YEMEN-11291855-06": {
    "kind": "possible",
    "prev": "מבצע תקיפות אוויריות נרחב של הקואליציה בתימן",
    "score": 0.467
   },
   "YEMEN-11291855-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פציעת אזרחים בהפגזות בתעז",
    "score": 0.817
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-11-29T0753__iran-202611290753.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-11-29T07:53:35+00:00",
   "window": {
    "from": "2026-11-28T07:53:35+00:00",
    "to": "2026-11-29T07:53:35+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "iran-202611290753"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל מתמקד בלחץ צבאי וכלכלי גובר הכולל מצור ימי אמריקני ותקריות כטב\"מים ומוקשים בנתיבי השיט. טהרן מתמודדת עם קריסה חסרת תקדים של ערך המטבע והחרפת המשבר הפנימי, לצד ניסיונות לחסום את צעדי עיראק להגבלת הברחות בגבולות. במקביל, ישראל וארצות הברית מהדקות את התיאום הביטחוני ומערכי ההגנה האווירית לקראת אפשרות להסלמה נוספת.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ הפרסי",
     "status": "מתיחות צבאית גבוהה עקב מצור ימי אמריקני, תקריות מוקשים ושיגורי טילי חוף-ים"
    },
    {
     "name": "הזירה הכלכלית-עיצומי המערב",
     "status": "לחץ כבד וצניחת הריאל לשפל חסר תקדים המובילים למשבר אספקה ואינפלציה חריפה"
    },
    {
     "name": "הגבול האיראני-עיראקי",
     "status": "מתיחות פוליטית סביב אכיפת מעברי גבול וסגירת נתיבי הברחת נפט בלחץ אמריקני"
    },
    {
     "name": "חזית המודיעין והכטב\"מים",
     "status": "יירוט כטב\"מים חשודים בקרבת בסיסים מערביים ושימוש בטכנולוגיות לווייניות לצרכים צבאיים"
    }
   ],
   "events": [
    {
     "id": "IRAN-11290753-01",
     "title": "פגיעת כטב\"ם בסירת דיג בדרום איראן",
     "summary": "כטב\"ם פגע בסירת דיג ועליה שלושה אנשים מול חופי סיריק במחוז הורמוזגאן. אדם אחד נעדר ושניים פונו לבית חולים; צבא איראן ייחס את התקיפה לארצות הברית.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T00:00:47+00:00",
     "last_update_at": "2026-11-29T07:53:08+00:00",
     "what_is_not_verified": "זהות משגר הכטב\"ם ומידת הדיוק של הטענה כי מדובר בכלי טיס אמריקני.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-684",
       "published_at": "2026-11-29T07:53:08+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86335318/One-missing-after-US-drone-strike-on-fishing-boat-in-southern",
       "published_at": "2026-11-29T06:36:35+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iranian-army-says-hostile-drone-strikes-fishing-boat-sirik-owner-missing",
       "published_at": "2026-11-29T05:59:51+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/11/29/iran-war-live-tanker-on-fire-in-hormuz-as-fighting-in-yemen-continues?traffic_source=rss",
       "published_at": "2026-11-29T00:00:47+00:00"
      }
     ],
     "places": [
      {
       "name": "סיריק, איראן",
       "lat": 26.5177,
       "lon": 57.1018
      }
     ]
    },
    {
     "id": "IRAN-11290753-02",
     "title": "פגיעת מוקש ימי במכלית נפט במצר הורמוז והפלת כטב\"ם",
     "summary": "צבא איראן טען כי מכלית נפט שחדרה לאזור אסור ממזרח למצר הורמוז עלתה באש עקב פגיעת מוקש ימי. כמו כן נטען כי הופל כטב\"ם ריגול עוין במרחב המצר.",
     "axis": "מצר הורמוז והמפרץ הפרסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T03:00:46+00:00",
     "last_update_at": "2026-11-29T07:53:08+00:00",
     "what_is_not_verified": "נסיבות פיצוץ המכלית, שיוך המוקש הימי וזהות כלי הטיס שלכאורה הופל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_press_tv",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-684",
       "published_at": "2026-11-29T07:53:08+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_press_tv",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-tanker-catches-fire-after-hitting-mine-enemy-drone-downed",
       "published_at": "2026-11-29T03:00:46+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11290753-03",
     "title": "דיווח על שימוש איראני במערכת סטארלינק נגד כוחות אמריקניים",
     "summary": "תחקיר עיתונאי בארצות הברית חשף כי גורמים איראניים עשו שימוש ברשת הלוויינים סטארלינק לצורך תקיפות נגד כוחות צבא ארצות הברית, דבר שעורר זעם בהנהלת החברה.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T21:19:20+00:00",
     "last_update_at": "2026-11-29T03:16:51+00:00",
     "what_is_not_verified": "היקף השימוש הצבאי בפועל ואופן השגת הגישה לטרמינלים על ידי איראן.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h1zbwwy1qe",
       "published_at": "2026-11-29T03:16:51+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-used-musks-starlink-system-attacks-us-forces-report-says",
       "published_at": "2026-11-29T01:22:26+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/iran-used-starlink-attacks-us-forces-washington-post-reports",
       "published_at": "2026-11-29T00:46:26+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/21952236",
       "published_at": "2026-11-28T21:19:20+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11290753-04",
     "title": "בלימת כטב\"מים בסמוך לבסיס חיל האוויר האמריקני בבריטניה",
     "summary": "הצבא האמריקני הדף כחצי תריסר כטב\"מים שהתקרבו לבסיס לייקנהית' בבריטניה, כאשר נבדק חשד למעורבות איראנית באירוע.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T06:46:25+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T06:46:25+00:00",
     "last_update_at": "2026-11-29T03:16:51+00:00",
     "what_is_not_verified": "שיוך הכטב\"מים לאיראן וסוג הציוד או החימוש שנשאו הכלים שלא אותרו.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h1zbwwy1qe",
       "published_at": "2026-11-29T03:16:51+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134380",
       "published_at": "2026-11-28T15:56:01+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/us-military-repelled-drones-uk-airbase-month-ft-reports",
       "published_at": "2026-11-28T06:46:25+00:00"
      }
     ],
     "places": [
      {
       "name": "רייף לייקנהית', בריטניה",
       "lat": 52.4042,
       "lon": 0.5566
      }
     ]
    },
    {
     "id": "IRAN-11290753-05",
     "title": "קריסת המטבע האיראני והחרפת המשבר הכלכלי",
     "summary": "שער הריאל האיראני צנח לשפל סביב 3 מיליון ריאל לדולר אמריקני, בצל עיצומים אמריקניים כבדים, מצור ימי ואינפלציה דוהרת של מוצרי יסוד.",
     "axis": "סנקציות וכלכלת איראן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T11:46:52+00:00",
     "last_update_at": "2026-11-29T04:55:02+00:00",
     "what_is_not_verified": "רמת היתרות האמיתית של מטבע חוץ שבידי הבנק המרכזי של איראן לעומת טענות המשטר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/yokra14970189",
       "published_at": "2026-11-29T04:55:02+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202611292989",
       "published_at": "2026-11-29T00:32:40+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134408",
       "published_at": "2026-11-28T21:28:43+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-rial-falls-near-3-million-us-dollar-sanctions-blockade-weigh",
       "published_at": "2026-11-28T19:33:37+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21951031",
       "published_at": "2026-11-28T17:18:09+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134369",
       "published_at": "2026-11-28T11:46:52+00:00"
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
     "id": "IRAN-11290753-06",
     "title": "שיגור טילי שיוט וקולות נפץ במצר הורמוז",
     "summary": "דיווחים על פיצוצים עזים במצר הורמוז ושיגור טילי שיוט נגד ספינות על ידי משמרות המהפכה מאזור סיריק והאי קשם.",
     "axis": "מצר הורמוז והמפרץ הפרסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T20:28:13+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T20:28:13+00:00",
     "last_update_at": "2026-11-28T20:28:13+00:00",
     "what_is_not_verified": "אימות רשמי של שיגורי טילי השיוט, זהות המטרות ותוצאות הירי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/49994",
       "published_at": "2026-11-28T20:28:13+00:00"
      }
     ],
     "places": [
      {
       "name": "האי קשם, איראן",
       "lat": 26.7687,
       "lon": 55.8477
      },
      {
       "name": "סיריק, איראן",
       "lat": 26.5177,
       "lon": 57.1018
      }
     ]
    },
    {
     "id": "IRAN-11290753-07",
     "title": "הצהרות מפקד חיל הים האיראני על כוונות לשבירת המצור",
     "summary": "מפקד חיל הים האיראני הודיע על תכנון שורת מבצעים צבאיים במטרה לשבור את המצור הימי שהטילה ארצות הברית על נמלי המדינה.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T15:15:40+00:00",
     "last_update_at": "2026-11-28T15:56:01+00:00",
     "what_is_not_verified": "אופי הפעולות המתוכננות ומועד יציאתן לפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134380",
       "published_at": "2026-11-28T15:56:01+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95151",
       "published_at": "2026-11-28T15:15:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11290753-08",
     "title": "תקיפת כלי שיט איראני על ידי פיקוד המרכז של ארה\"ב",
     "summary": "כוחות פיקוד המרכז של ארה\"ב תקפו כלי שיט מסחרי שניסה לצאת מנמל בנדר עבאס תוך הפרת המצור הימי האמריקני.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T15:15:40+00:00",
     "last_update_at": "2026-11-28T15:15:40+00:00",
     "what_is_not_verified": "אישור רשמי של פיקוד המרכז האמריקני או פרטי הנזק שנגרם לכלי השיט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95151",
       "published_at": "2026-11-28T15:15:40+00:00"
      }
     ],
     "places": [
      {
       "name": "בנדר עבאס, איראן",
       "lat": 27.1842,
       "lon": 56.2893
      }
     ]
    },
    {
     "id": "IRAN-11290753-09",
     "title": "דיווחים על פריסת סוללת ת'אאד אמריקנית נוספת בישראל",
     "summary": "כלי תקשורת איראניים ציטטו מקורות מודיעין גלוי זרים שלפיהם הוצבה סוללת הגנה אווירית אמריקנית נוספת מדגם ת'אאד באזור עפולה.",
     "axis": "ישראל - ארה\"ב - איראן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T16:12:22+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T16:12:22+00:00",
     "last_update_at": "2026-11-28T16:12:22+00:00",
     "what_is_not_verified": "אימות של צבא ארצות הברית או צה\"ל לגבי פריסת הסוללה באזור הנטען.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134381",
       "published_at": "2026-11-28T16:12:22+00:00"
      }
     ],
     "places": [
      {
       "name": "עפולה, ישראל",
       "lat": 32.6076,
       "lon": 35.2891
      }
     ]
    },
    {
     "id": "IRAN-11290753-10",
     "title": "הידוק התיאום המבצעי בין צה\"ל לפיקוד המרכז האמריקני",
     "summary": "ראש אגף המבצעים במטכ\"ל קיים פגישות ושיחות שבועיות שוטפות עם מקבילו בסנטקום, על רקע היערכות צבאית לאפשרות של מתקפת מנע באיראן.",
     "axis": "ישראל - ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T09:51:01+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T09:51:01+00:00",
     "last_update_at": "2026-11-28T09:51:01+00:00",
     "what_is_not_verified": "החלטה קונקרטית על מועד או מתווה מתקפת מנע.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383963430",
       "published_at": "2026-11-28T09:51:01+00:00"
      }
     ],
     "places": [
      {
       "name": "תל אביב, ישראל",
       "lat": 32.0853,
       "lon": 34.7818
      }
     ]
    },
    {
     "id": "IRAN-11290753-11",
     "title": "אזהרות איראן לעיראק מפני כניעה ללחצים אמריקניים בגבול",
     "summary": "בכירים במשטר האיראני קראו לממשלת עיראק שלא לפעול בשירות הממשל האמריקני ולא לסגור מעברי גבול בלתי רשמיים, צעד הפוגע בסחר ובהברחות נפט.",
     "axis": "איראן - עיראק - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T10:45:18+00:00",
     "last_update_at": "2026-11-29T06:39:04+00:00",
     "what_is_not_verified": "מידת ההיענות בפועל של שלטונות עיראק לדרישות האיראניות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86335267/SNSC-secretary-urges-Iran-Iraq-to-guard-ties-from-foreign-interference",
       "published_at": "2026-11-29T06:39:04+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/11/28/iran-warns-iraq-against-becoming-trumps-instrument-amid-border-crackdown?traffic_source=rss",
       "published_at": "2026-11-28T23:57:47+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202611284978",
       "published_at": "2026-11-28T16:21:44+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/syrian-kurds-protest-against-baghdad-leader-s-moves-to-assert-central-control",
       "published_at": "2026-11-28T10:45:18+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת צבא איראן כי כטב\"ם אמריקני הוא שתקף את סירת הדיג בסיריק",
    "ההודעה האיראנית על הפלת כטב\"ם ריגול עוין מעל מצר הורמוז",
    "שיוך ששת הכטב\"מים שהתקרבו לבסיס האווירי לייקנהית' בבריטניה לפעילות איראנית ישירה",
    "דיווחים מבוססי מקורות זרים על פריסת סוללת ת'אאד אמריקנית נוספת בעפולה",
    "טענות ערוצי טלגרם בדבר שיגור טילי שיוט על ידי משמרות המהפכה מאזור סיריק והאי קשם"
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
     "value": 3.3094,
     "unit": "ILS",
     "change_pct": -0.54,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "שבירת המצור הימי שהוטל על ידי ארצות הברית",
      "חיזוק התיאום בין זרועות הצי להבטחת הביטחון במצר הורמוז",
      "מניעת התערבות זרה ביחסי הכלכלה והסחר עם עיראק"
     ],
     "inferred": [
      "הפעלת לחץ צבאי אסימטרי בנתיבי השיט כדי לגבות מחיר על המצור הכלכלי",
      "עקיפת העיצומים באמצעות מעברים בלתי רשמיים והסכמי אספקת אנרגיה ארוכי טווח"
     ],
     "forecast": [
      "המשך פעולות הטרדה ושיבוש ימיות במצר הורמוז במקביל לניסיונות ייצוב המטבע המקומי"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "הטלת מצור ימי ובלימת תנועת אמצעי לחימה וחומרים מוברחים דרך כוח משימה ייעודי",
      "תמיכה בצעדי הממשל העיראקי להגבלת הברחות נפט בגבולות"
     ],
     "inferred": [
      "הידוק החנק הכלכלי על טהרן כדי להביא להגבלת פעילותה הצבאית והאזורית",
      "הרחבת התיאום המבצעי וההגנתי עם בעלות ברית באזור למניעת יוזמות התקפיות איראניות"
     ],
     "forecast": [
      "המשך אכיפה נוקשה של המצור הימי וחיזוק פריסת מערכות ההגנה ברחבי המזרח התיכון"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "מניעת איומים קיומיים והתמודדות עם מהלכים בחסות איראן"
     ],
     "inferred": [
      "היערכות צבאית מתקדמת לאפשרות של מתקפת מנע בתיאום הדוק עם פיקוד המרכז האמריקני",
      "שיפור יכולות ההגנה הרב-שכבתית בשילוב מערכות אמריקניות מתקדמות"
     ],
     "forecast": [
      "שמירה על כוננות גבוהה ותיאום שבועי שוטף עם ארצות הברית לקראת פעולה אפשרית"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/11/28/iran-warns-iraq-against-becoming-trumps-instrument-amid-border-crackdown?traffic_source=rss",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/11/us-military-repelled-drones-uk-airbase-month-ft-reports",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/syrian-kurds-protest-against-baghdad-leader-s-moves-to-assert-central-control",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202611284978",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86335267/SNSC-secretary-urges-Iran-Iraq-to-guard-ties-from-foreign-interference",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21951031",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-rial-falls-near-3-million-us-dollar-sanctions-blockade-weigh",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134381",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/49994",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95151",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383963430",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/yokra14970189",
     "accessed_at": "2026-11-29T07:53:35+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-28T18:24:34+00:00",
  "changes": {
   "IRAN-11290753-01": {
    "kind": "new"
   },
   "IRAN-11290753-02": {
    "kind": "new"
   },
   "IRAN-11290753-03": {
    "kind": "new"
   },
   "IRAN-11290753-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "יירוט רחפנים סמוך לבסיס חיל האוויר בבריטניה בחשד למעורבות איראנית",
    "score": 1.0
   },
   "IRAN-11290753-05": {
    "kind": "new"
   },
   "IRAN-11290753-06": {
    "kind": "possible",
    "prev": "יירוט כלי טיס בלתי מאוישים מעל מצר הורמוז",
    "score": 0.467
   },
   "IRAN-11290753-07": {
    "kind": "new"
   },
   "IRAN-11290753-08": {
    "kind": "possible",
    "prev": "פגיעה אמריקנית בספינת משא שניסתה לחרוג מהמצור הימי על איראן",
    "score": 0.4
   },
   "IRAN-11290753-09": {
    "kind": "same",
    "from": "assessment",
    "to": "assessment",
    "prev": "דיווחים על פריסת סוללת הגנה אווירית אמריקנית בישראל",
    "score": 1.0
   },
   "IRAN-11290753-10": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "הידוק התיאום המבצעי בין צה\"ל לפיקוד המרכז האמריקני",
    "score": 1.0
   },
   "IRAN-11290753-11": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "אזהרה איראנית לעיראק מפני שיתוף פעולה עם הלחץ האמריקני",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-11-29T1851__ukraine-202611291851.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-11-29T18:51:15+00:00",
   "window": {
    "from": "2026-11-28T18:51:15+00:00",
    "to": "2026-11-29T18:51:15+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202611291851"
   },
   "summary": "רוסיה ואוקראינה מנהלות לחימה בעצימות גבוהה הכוללת מתקפות הדדיות נרחבות של כטב\"מים וטילים, לצד שימוש רוסי גובר בכטב\"מים מהירים בעלי מנועי סילון. רוסיה ממשיכה לפגוע בערי העורף, בתשתיות אזרחיות ובמתקני תחבורה ואנרגיה באוקראינה, בעוד קייב מתמודדת עם שחיקה בתשתיות ומטילה צנזורה תקשורתית על נזקי הפגיעות. במקביל, בעולם נרשמת השפעה של המלחמה על מדיניות הייצוא הביטחוני כפי שהתבטא במשאל העם בשווייץ, וכן נשמעות קריאות במדינות שכנות כמו פולין להרחבת חופש הפעולה ליירוט איומים אוויריים.",
   "fronts": [
    {
     "name": "חזית זפוריז'יה",
     "status": "חילופי אש ותקיפות בעומק המערך, כולל פגיעה אוקראינית בבסיס מפעילי כטב\"מים מיוחדים ותקיפות רוסיות על יעדים אזרחיים וצבאיים בעיר ובסביבתה."
    },
    {
     "name": "חזית חרקוב",
     "status": "המשך ירי ארטילרי והפצצות רוסיות על העיר וסביבתה, פגיעה בריכוזי אוכלוסייה ובמרכזים אזרחיים, ופעילות ביטחון פנים נגד עריקים."
    },
    {
     "name": "מערך העורף והתשתיות באוקראינה",
     "status": "מתקפות כטב\"מים וטילים רוסיות נרחבות במחוזות אודסה, רובנה, ויניצה, סומי ופולטבה, שגורמות לפגיעה ברשת החשמל, התחבורה ומצבורי התבואה."
    },
    {
     "name": "זירת הים השחור והאגף המערבי",
     "status": "זליגת פעילות כלי טיס בלתי מאוישים למרחב הים השחור ולמדינות האזור כגון טורקיה, ודריכות ביטחונית גוברת בגבולות נאט\"ו."
    }
   ],
   "events": [
    {
     "id": "UKRAINE-11291851-01",
     "title": "הצהרת הקרמלין על נכונות למגעים להסדר",
     "summary": "דובר הקרמלין דמיטרי פסקוב הצהיר כי רוסיה מעוניינת בשלום והנשיא פוטין פתוח לקיום מגעים במטרה להגיע להסדר, כולל מול מדינות אירופיות.",
     "axis": "משא ומתן ומדיניות בינלאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T18:41:50+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T18:41:50+00:00",
     "last_update_at": "2026-11-29T18:41:50+00:00",
     "what_is_not_verified": "לא פורטו תנאים או ערוצי מגע קונקרטיים מצד רוסיה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50013",
       "published_at": "2026-11-29T18:41:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11291851-02",
     "title": "משאל עם בשווייץ על הקלת הגבלות ייצוא אמצעי לחימה",
     "summary": "אזרחי שווייץ אישרו במשאל עם הקלות בחוקי הניטרליות הנוקשים לייצוא נשק, מה שיאפשר מכירת אמל\"ח לבעלות ברית מערביות ואפשרות העברה לצדדים שלישיים, אם כי לפי אחד המקורות המכירה אינה כוללת ישירות את אוקראינה.",
     "axis": "סיוע צבאי וחימוש",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T11:45:40+00:00",
     "last_update_at": "2026-11-29T18:02:14+00:00",
     "what_is_not_verified": "קיימים פערים בנתוני התוצאות בין הדיווחים (54.3% לעומת 58% בספירה ראשונית) וסוגיית ההעברה הישירה או העקיפה לאוקראינה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/nov/29/switzerland-votes-to-ease-strict-restrictions-on-arms-exports",
       "published_at": "2026-11-29T18:02:14+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/s1g00l3tymx",
       "published_at": "2026-11-29T16:01:02+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50000",
       "published_at": "2026-11-29T11:45:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11291851-03",
     "title": "תקיפה אוקראינית על בסיס יחידת כטב\"מים רוסית בזפוריז'יה",
     "summary": "כוחות אוקראינה פגעו בבסיס של יחידת הרחפנים והכטב\"מים 'רוביקון' של הצבא הרוסי בשטח הכבוש במחוז זפוריז'יה.",
     "axis": "חזית זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T17:56:34+00:00",
     "last_update_at": "2026-11-29T17:56:34+00:00",
     "what_is_not_verified": "היקף הנזק והנפגעים בבסיס הרוסי אינם מפורטים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-ukraine-hits-russias-elite-rubicon-drone-unit-base-in-occupied-zaporizhzhia-oblast/",
       "published_at": "2026-11-29T17:56:34+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז זפוריז'יה, אוקראינה",
       "lat": 46.4609,
       "lon": 34.8643
      }
     ]
    },
    {
     "id": "UKRAINE-11291851-04",
     "title": "צו נשיאותי באוקראינה להגבלת סיקור תקשורתי של פגיעות בתשתיות",
     "summary": "הנשיא ולדימיר זלנסקי הוציא צו המגביל ומטיל צנזורה על כלי התקשורת בפרסום מידע על נזקים, זמני שיקום ומבני מיגון של מתקני תשתית קריטית שהותקפו.",
     "axis": "עורף וכלכלה באוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T01:57:49+00:00",
     "last_update_at": "2026-11-29T17:56:34+00:00",
     "what_is_not_verified": "אופן אכיפת ההגבלות בערוצי רשת עצמאיים אינו מוסדר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-ukraine-hits-russias-elite-rubicon-drone-unit-base-in-occupied-zaporizhzhia-oblast/",
       "published_at": "2026-11-29T17:56:34+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/nov/29/ukraine-war-briefing-kyiv-restricts-media-reporting-of-damage-to-key-infrastructure-from-russian-strikes",
       "published_at": "2026-11-29T01:57:49+00:00"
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
     "id": "UKRAINE-11291851-05",
     "title": "פגיעות רוסיות בתשתיות ובמצבורי תבואה באודסה",
     "summary": "מתקפות רוסיות פגעו בתשתיות, במחסנים ובמבני מגורים באודסה, וגרמו להשמדת תבואה, להרוג אחד ולפציעת אזרחים.",
     "axis": "הגנת העורף וערי הנמל באוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T12:44:26+00:00",
     "last_update_at": "2026-11-29T17:56:34+00:00",
     "what_is_not_verified": "כמות התבואה המדויקת שהושמדה לא פורטה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-ukraine-hits-russias-elite-rubicon-drone-unit-base-in-occupied-zaporizhzhia-oblast/",
       "published_at": "2026-11-29T17:56:34+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-attacks-kill-3-injure-25-over-past-day/",
       "published_at": "2026-11-29T12:44:26+00:00"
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
     "id": "UKRAINE-11291851-06",
     "title": "יירוט כטב\"מים אוקראיניים מעל שטח רוסיה",
     "summary": "משרד ההגנה הרוסי טען כי מערכות ההגנה יירטו והשמידו 19 כטב\"מים אוקראיניים מעל ארבעה מחוזות ברוסיה במהלך היממה.",
     "axis": "העורף הרוסי",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T17:45:27+00:00",
     "last_update_at": "2026-11-29T17:45:27+00:00",
     "what_is_not_verified": "לא פורטו שמות המחוזות המדויקים ונזקים אפשריים בשטח.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2226677",
       "published_at": "2026-11-29T17:45:27+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11291851-07",
     "title": "קריאת בכיר ביטחוני פולני להסרת מגבלות הפלת טילים רוסיים",
     "summary": "ראש המשרד לביטחון לאומי של פולין קרא להסיר מגבלות משפטיות ופרוצדורליות ליירוט טילים וכטב\"מים רוסיים במרחב נאט\"ו ואף ליירטם בשמי אוקראינה.",
     "axis": "מדיניות נאט\"ו ומדינות שכנות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T17:12:00+00:00",
     "last_update_at": "2026-11-29T17:12:00+00:00",
     "what_is_not_verified": "אין החלטה רשמית של ברית נאט\"ו בנושא.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_wirtualna_polska",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/29/8065245/",
       "published_at": "2026-11-29T17:12:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11291851-08",
     "title": "התרסקות כטב\"ם בחופי טורקיה",
     "summary": "כטב\"ם, המוערך כבעל מוצא אוקראיני, התרסק במטע תה בנפת ריזה בטורקיה לחופי הים השחור וגרם לניפוץ חלונות במבנים סמוכים ללא נפגעים.",
     "axis": "זירת הים השחור",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T15:44:50+00:00",
     "last_update_at": "2026-11-29T16:37:00+00:00",
     "what_is_not_verified": "זהות הכטב\"ם והסיבה לנפילתו טרם אומתו סופית מעבר להערכות ראשוניות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/29/8065241/",
       "published_at": "2026-11-29T16:37:00+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2226647",
       "published_at": "2026-11-29T15:44:50+00:00"
      }
     ],
     "places": [
      {
       "name": "צ'אילי, טורקיה",
       "lat": 41.0878,
       "lon": 40.7237
      }
     ]
    },
    {
     "id": "UKRAINE-11291851-09",
     "title": "תקיפות והפגזות רוסיות על מחוז חרקוב",
     "summary": "הפגזות ותקיפות רוסיות על רובעים שונים בעיר חרקוב ובמחוז פגעו במוקדים אזרחיים, כולל מוקד דואר, וגרמו לפציעת לפחות 13 בני אדם, בהם ילדים וקשיש.",
     "axis": "חזית חרקוב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T13:07:00+00:00",
     "last_update_at": "2026-11-29T16:05:13+00:00",
     "what_is_not_verified": "סוגי החימושים המדויקים בחלק מהפגיעות תוארו כחפצים בלתי מזוהים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/13-injured-as-russia-terrorizes-kharkiv-in-daytime-attacks/",
       "published_at": "2026-11-29T16:05:13+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189820-russian-forces-strike-kharkiv-again-casualties-reported.html",
       "published_at": "2026-11-29T15:28:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189807-explosion-of-unidentified-object-injures-elderly-man-in-kharkiv-region.html",
       "published_at": "2026-11-29T13:31:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4189792-russian-strike-on-kharkiv-injures-11-including-two-children.html",
       "published_at": "2026-11-29T13:07:00+00:00"
      }
     ],
     "places": [
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      },
      {
       "name": "צ'והויב, אוקראינה",
       "lat": 49.8366,
       "lon": 36.6899
      }
     ]
    },
    {
     "id": "UKRAINE-11291851-10",
     "title": "מתקפה רוסית ממושכת על מחוז רובנה",
     "summary": "כוחות רוסיים תקפו לאורך שעות היום את מחוז רובנה שבמערב אוקראינה, בעיקר בנפת סארני, ופצעו 13 אזרחים, מתוכם חמישה באורח קשה.",
     "axis": "העורף המערבי של אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T15:34:00+00:00",
     "last_update_at": "2026-11-29T15:34:00+00:00",
     "what_is_not_verified": "היקף הנזק לתשתיות או למבנים באזור לא נמסר במלואו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/29/8065229/",
       "published_at": "2026-11-29T15:34:00+00:00"
      }
     ],
     "places": [
      {
       "name": "סארני, אוקראינה",
       "lat": 51.335,
       "lon": 26.6171
      }
     ]
    },
    {
     "id": "UKRAINE-11291851-11",
     "title": "נתוני יירוט כטב\"מים רוסיים בעלי מנוע סילון",
     "summary": "המטה הכללי של צבא אוקראינה דיווח כי מתוך למעלה מ-1,900 כטב\"מים ששיגרה רוסיה בשבוע האחרון, יורטו או שובשו כ-1,600, בהם מעל 77% מכטב\"מי השאהד בעלי הנעת סילון.",
     "axis": "הגנה אווירית אוקראינית",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T15:19:00+00:00",
     "last_update_at": "2026-11-29T15:19:00+00:00",
     "what_is_not_verified": "הנתונים מתבססים באופן בלעדי על דיווחי צבא אוקראינה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/29/8065226/",
       "published_at": "2026-11-29T15:19:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11291851-12",
     "title": "הרוגים במתקפה רוסית במחוז ויניצה",
     "summary": "מתקפה אווירית רוסית שכללה שימוש בכטב\"ם בעל הנעת סילון על מחוז ויניצה גרמה למותם של גבר ואישה, לפציעת אדם נוסף ולנזק למבני מגורים וכלי רכב.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T14:49:00+00:00",
     "last_update_at": "2026-11-29T14:49:00+00:00",
     "what_is_not_verified": "היעד המדויק של הפגיעה אינו מאומת מלבד פגיעה במבנה מגורים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/11/29/8065224/",
       "published_at": "2026-11-29T14:49:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-11291851-13",
     "title": "פגיעות רוסיות במטרות צבאיות ותעשייתיות במחוזות פולטבה וסומי",
     "summary": "הצבא הרוסי טען כי תקף מאגר כטב\"מים במחוז סומי וסדנאות ייצור במפעל טבק בקרמנצ'וג שבמחוז פולטבה, וכן השמיד שלושה משגרי טילי נפטון בעשרות אזורי פעולה.",
     "axis": "התקיפות הרוסיות בעורף",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T06:28:26+00:00",
     "last_update_at": "2026-11-29T10:19:42+00:00",
     "what_is_not_verified": "הטענות על השמדת משגרי הטילים ומאגרי הכטב\"מים מבוססות על הודעות הצבא הרוסי בלבד ללא אימות עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2226593",
       "published_at": "2026-11-29T10:19:42+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2226545",
       "published_at": "2026-11-29T06:28:26+00:00"
      }
     ],
     "places": [
      {
       "name": "קרמנצ'וג, אוקראינה",
       "lat": 49.0929,
       "lon": 33.4308
      }
     ]
    },
    {
     "id": "UKRAINE-11291851-14",
     "title": "פציעת אזרחים בתקיפה רוסית על זפוריז'יה",
     "summary": "שני בני אדם נפצעו כתוצאה מתקיפה של כוחות הצבא הרוסי ברובע ווזנסניבסקי בעיר זפוריז'יה.",
     "axis": "חזית זפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T16:28:00+00:00",
     "last_update_at": "2026-11-29T16:28:00+00:00",
     "what_is_not_verified": "סוג הנשק שהופעל בתקיפה לא צוין.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_ukrinform",
       "url": "https://www.ukrinform.net/rubric-ato/4189848-russian-attack-on-zaporizhzhia-injures-two.html",
       "published_at": "2026-11-29T16:28:00+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    }
   ],
   "not_verified": [
    "טענת משרד ההגנה הרוסי בדבר השמדת שלושה משגרי טילי נפטון ומספרי אבדות צבא אוקראינה (כ-1,160 חיילים ביממה).",
    "זיהויו הוודאי של הכטב\"ם שהתרסק בטורקיה ככלי טיס אוקראיני.",
    "ההיקף המדויק של אחוזי ההצבעה במשאל העם בשווייץ עקב פערים בדיווחים הראשוניים.",
    "ההשלכות והנזקים הספציפיים לתשתיות קריטיות באוקראינה עקב הטלת הצנזורה הנשיאותית."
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
     "value": 1.0957,
     "unit": "USD",
     "change_pct": -0.16,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "הבעת נכונות פומבית למשא ומתן ולמגעים להסדר שלום, כולל פתיחות לשיח מול מדינות אירופה.",
      "פגיעה בתשתיות צבאיות, מפעלי ייצור אמל\"ח ומאגרי רחפנים של צבא אוקראינה."
     ],
     "inferred": [
      "שחיקת כושר העמידה של העורף האוקראיני לקראת עונת החורף באמצעות פגיעה שיטתית במערכות התחבורה, האנרגיה ושרשראות האספקה.",
      "שימוש מוגבר בכטב\"מים מהירים מונעי סילון לאתגור מערכות ההגנה האווירית האוקראיניות."
     ],
     "forecast": [
      "המשך גלי התקיפה האוויריים על מוקדי אנרגיה ומסילות ברזל בעומק אוקראינה במטרה להכביד על הלוגיסטיקה הצבאית והאזרחית.",
      "שימור הלחץ הצבאי במקביל לשידור מסרים פוליטיים על מוכנות להסדר בתנאי מוסקבה."
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "מניעת זליגת מידע מודיעיני לאויב באמצעות איסור גורף על פרסום נזקים לתשתיות קריטיות.",
      "דרישה לאספקה דחופה של טילי יירוט ומערכות הגנה אווירית ממדינות המערב כדי להתמודד עם גלי הכטב\"מים."
     ],
     "inferred": [
      "ניסיון לפגוע ביכולות האיסוף והתקיפה הרוסיות על ידי תקיפת בסיסי כטב\"מים ייעודיים מעבר לקווי החזית.",
      "שמירה על יציבות המשק באמצעות תמיכה כלכלית בעסקים לרכישת ציוד אנרגיה חלופי והסדרת ענף התחבורה."
     ],
     "forecast": [
      "החרפת הצנזורה הפנימית והקשחת האכיפה סביב תיעוד פגיעות טילים ורחפנים ברשתות החברתיות.",
      "המשך ניסיונות לפגוע בעומק המערך הרוסי כדי לשבש את קצב המתקפות האוויריות."
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/nov/29/ukraine-war-briefing-kyiv-restricts-media-reporting-of-damage-to-key-infrastructure-from-russian-strikes",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/13-injured-as-russia-terrorizes-kharkiv-in-daytime-attacks/",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/11/29/8065224/",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/defense/2226545",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50000",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4189848-russian-attack-on-zaporizhzhia-injures-two.html",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/s1g00l3tymx",
     "accessed_at": "2026-11-29T18:51:15+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-29T03:40:29+00:00",
  "changes": {
   "UKRAINE-11291851-01": {
    "kind": "new"
   },
   "UKRAINE-11291851-02": {
    "kind": "new"
   },
   "UKRAINE-11291851-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "מתקפה אוקראינית על בסיס יחידת הרחפנים רוביקון בברדיאנסק",
    "score": 0.65
   },
   "UKRAINE-11291851-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "צו נשיאותי באוקראינה להגבלת פרסומים על פגיעה בתשתיות",
    "score": 1.0
   },
   "UKRAINE-11291851-05": {
    "kind": "possible",
    "prev": "פגיעה במחסן תבואה במחוז אודסה",
    "score": 0.467
   },
   "UKRAINE-11291851-06": {
    "kind": "up",
    "from": "initial",
    "to": "verified",
    "prev": "יירוט כטב\"מים אוקראיניים מעל שטח רוסיה",
    "score": 0.65
   },
   "UKRAINE-11291851-07": {
    "kind": "new"
   },
   "UKRAINE-11291851-08": {
    "kind": "new"
   },
   "UKRAINE-11291851-09": {
    "kind": "possible",
    "prev": "נפגעים בתקיפות אוקראיניות במחוז קורסק ובלוגנסק",
    "score": 0.467
   },
   "UKRAINE-11291851-10": {
    "kind": "new"
   },
   "UKRAINE-11291851-11": {
    "kind": "possible",
    "prev": "פגיעות כטב\"מים רוסיים בעיר קייב ובסביבתה",
    "score": 0.467
   },
   "UKRAINE-11291851-12": {
    "kind": "new"
   },
   "UKRAINE-11291851-13": {
    "kind": "new"
   },
   "UKRAINE-11291851-14": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "תקיפה רוסית על זפורוז'יה",
    "score": 0.817
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-11-29T0758__north-202611290758.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-11-29T07:58:47+00:00",
   "window": {
    "from": "2026-11-28T07:58:47+00:00",
    "to": "2026-11-29T07:58:47+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "north-202611290758"
   },
   "summary": "הגזרה הצפונית מתאפיינת בפעילות צבאית עצימה לצד מתיחות גבולות ישירה בין ישראל לכוחות מקומיים בלבנון ובסוריה. בדרום לבנון נמשכות תקיפות אוויריות והפגזות של צה\"ל, במקביל למאמצי שיקום ולטענות משפטיות של הממשל הלבנוני בדבר פגיעה בתשתיות ובסביבה. בדרום סוריה צה\"ל מבצע חדירות קרקעיות, מקים חסימות בנתיבים חקלאיים ומגביל גישה למקורות מים ואדמות.",
   "fronts": [
    {
     "name": "דרום לבנון - גבול הצפון",
     "status": "לחימה פעילה, תקיפות אוויריות והפגזות ישראליות"
    },
    {
     "name": "דרום סוריה (קוניטרה ודרעא)",
     "status": "חדירות צה\"ל וחסימת תשתיות חקלאיות"
    },
    {
     "name": "צפון סוריה (מרחב חלב)",
     "status": "אי-יציבות ביטחונית ונפגעים מנפלי מוקשים"
    }
   ],
   "events": [
    {
     "id": "NORTH-11290758-01",
     "title": "חסימת הדרך לסכר אל-מנטרה בקוניטרה בידי צה\"ל",
     "summary": "כוחות צה\"ל חסמו בגדר תיל את הדרך המובילה לסכר אל-מנטרה באזור קוניטרה בסוריה, ובכך מנעו גישה לשטחים חקלאיים ולכפרים באזור.",
     "axis": "דרום סוריה וישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T20:09:06+00:00",
     "last_update_at": "2026-11-28T20:09:06+00:00",
     "what_is_not_verified": "האם החסימה נועדה לאבטחת בסיס סמוך והיקף המעצרים שבוצעו במקום.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/11/israeli-army-closes-road-to-al-mantara-dam-in-quneitra/",
       "published_at": "2026-11-28T20:09:06+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-11290758-02",
     "title": "חדירה צבאית ישראלית באזור ואדי א-רוקאד",
     "summary": "שמונה כלי רכב צבאיים של ישראל ביצעו חדירה בפאתי ואדי א-רוקאד באזור הכפרי המערבי של דרעא בדרום סוריה.",
     "axis": "דרום סוריה וישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-27T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T20:09:06+00:00",
     "last_update_at": "2026-11-28T20:09:06+00:00",
     "what_is_not_verified": "פרטי הפעילות המדויקים וממדי ההפרות המיוחסות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/11/israeli-army-closes-road-to-al-mantara-dam-in-quneitra/",
       "published_at": "2026-11-28T20:09:06+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-11290758-03",
     "title": "תקיפות והפגזות ישראליות בדרום לבנון",
     "summary": "תקיפות אוויריות, הפגזות ארטילריות ופיצוצים ישראליים פגעו בעיירות שונות בדרום לבנון, כולל כפר תבנית, ברעשית, עינאתא ובנת ג'בייל.",
     "axis": "לבנון וישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-28T17:46:57+00:00",
     "last_update_at": "2026-11-28T17:46:57+00:00",
     "what_is_not_verified": "היקף הנפגעים או הנזק המדויק בכל יעד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/156547/",
       "published_at": "2026-11-28T17:46:57+00:00"
      }
     ],
     "places": [
      {
       "name": "בנת ג'בייל, לבנון",
       "lat": 33.1195,
       "lon": 35.4328
      }
     ]
    },
    {
     "id": "NORTH-11290758-04",
     "title": "האשמת ישראל בפינוי הריסות להעלמת ראיות לפשעי מלחמה",
     "summary": "השרה לאיכות הסביבה בלבנון טענה כי פינוי הריסות בדרום המדינה על ידי צה\"ל נועד להעלים ראיות המעידות על פשעי מלחמה ישראליים.",
     "axis": "לבנון וישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T02:31:23+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T02:31:23+00:00",
     "last_update_at": "2026-11-29T02:31:23+00:00",
     "what_is_not_verified": "האם פינוי ההריסות נעשה במכוון להעלמת ראיות משפטיות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/lebanese-minister-says-israel-clearing-rubble-erase-war-crimes-evidence",
       "published_at": "2026-11-29T02:31:23+00:00"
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
     "id": "NORTH-11290758-05",
     "title": "היערכות חטיבת הנח\"ל לאפשרות חזרה ללחימה בצפון",
     "summary": "מפקדים בחטיבת הנח\"ל מסרו על אימונים להתמודדות עם רחפנים וסיורים בבופור כהכנה לאפשרות חידוש הלחימה בצפון לאחר התמרון הקודם בלבנון.",
     "axis": "לבנון וישראל",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T04:13:04+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T04:13:04+00:00",
     "last_update_at": "2026-11-29T04:13:04+00:00",
     "what_is_not_verified": "עיתוי אפשרי לחידוש לחימה בפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/yokra14972272",
       "published_at": "2026-11-29T04:13:04+00:00"
      }
     ],
     "places": [
      {
       "name": "הבופור, לבנון",
       "lat": 33.3243,
       "lon": 35.5321
      }
     ]
    },
    {
     "id": "NORTH-11290758-06",
     "title": "חשיפת אי-אישור פעולה צבאית נגד מוצב חיזבאללה בהר דב ב-2023",
     "summary": "גורמים ששירתו באוגדה 91 דיווחו כי בשנת 2023 זוהתה מבעוד מועד תשתית בטון של רדואן בהר דב, אך הדרג המדיני דחה את הדרישה לסלקה בשל חשש מהסלמה.",
     "axis": "לבנון וישראל",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T04:12:40+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T04:12:40+00:00",
     "last_update_at": "2026-11-29T04:12:40+00:00",
     "what_is_not_verified": "אמיתות השיקולים שיוחסו לדרג המדיני בזמן אמת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/yokra14972692",
       "published_at": "2026-11-29T04:12:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-11290758-07",
     "title": "פיצוץ מוקש שהותיר משטר אסד בצפון סוריה",
     "summary": "מוקש ישן שהותיר משטר אסד התפוצץ ליד חיאן במחוז חלב, וגרם למותו של ילד ולפציעת אביו.",
     "axis": "צפון סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-28T13:55:47+00:00",
     "last_update_at": "2026-11-28T13:55:47+00:00",
     "what_is_not_verified": "פרטי הנפגעים ומיקום מדויק של שדה המוקשים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/child-killed-father-wounded-in-landmine-blast-in-northern-syria/4141446",
       "published_at": "2026-11-28T13:55:47+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "הטענה שישראל מפנה הריסות בדרום לבנון במטרה מפורשת למחוק ראיות לפשעי מלחמה",
    "היקף הנפגעים או הנזקים המדויקים בתקיפות בכפר תבנית ובסביבתה",
    "מספר המעצרים שביצע צה\"ל באזור סכר אל-מנטרה",
    "הפרטים וההיקף של 11 ההפרות שיוחסו לישראל באזור דרעא"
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
     "value": 3.3094,
     "unit": "ILS",
     "change_pct": -0.54,
     "source_id": "src_ecb",
     "as_of": "2026-11-27T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "שמירה על אזורי הביטחון בגבולות והגנה מפני חזרת מחבלים ליישובים"
     ],
     "inferred": [
      "מניעת התבססות של גורמים עוינים ליד מוצבי צה\"ל בדרום סוריה",
      "פגיעה מתמשכת ביכולות חיזבאללה בדרום לבנון לקראת אפשרות להסלמה נוספת"
     ],
     "forecast": [
      "המשך פעולות מנע וחסימות צירים בסוריה במקביל לתקיפות שוטפות בלבנון"
     ]
    },
    {
     "actor": "לבנון (ממשל רשמי)",
     "declared": [
      "אי-שימוש בשטח המדינה כבסיס לפגיעה במדינות אחרות",
      "הגשת תלונות ותיעוד נזקים ופשעי מלחמה למועצת זכויות האדם"
     ],
     "inferred": [
      "ניסיון לייצר לחץ בינלאומי לעצירת פעולות צה\"ל וקבלת פיצויים",
      "ייצוב היחסים הדיפלומטיים עם מדינות ערב"
     ],
     "forecast": [
      "הגברת המאמצים הדיפלומטיים והמשפטיים בזירה הבינלאומית מול פעילות צה\"ל"
     ]
    },
    {
     "actor": "סוריה (השלטון החדש)",
     "declared": [
      "שיקום הצבא בסיוע הסכמים אזוריים",
      "מתן עדיפות לשיקום תשתיות וקליטת פליטים חוזרים"
     ],
     "inferred": [
      "שמירה על מרחק מעימות צבאי ישיר מול צה\"ל בדרום המדינה עקב קשיים פנימיים"
     ],
     "forecast": [
      "התמקדות בביסוס משטר ושיקום אזרחי על אף חיכוכי הגבול עם ישראל"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/156547/",
     "accessed_at": "2026-11-29T07:58:47+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/child-killed-father-wounded-in-landmine-blast-in-northern-syria/4141446",
     "accessed_at": "2026-11-29T07:58:47+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/11/israeli-army-closes-road-to-al-mantara-dam-in-quneitra/",
     "accessed_at": "2026-11-29T07:58:47+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/lebanese-minister-says-israel-clearing-rubble-erase-war-crimes-evidence",
     "accessed_at": "2026-11-29T07:58:47+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/yokra14972692",
     "accessed_at": "2026-11-29T07:58:47+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-28T18:44:08+00:00",
  "changes": {
   "NORTH-11290758-01": {
    "kind": "new"
   },
   "NORTH-11290758-02": {
    "kind": "new"
   },
   "NORTH-11290758-03": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "תקיפות והפגזות של צה\"ל במספר מוקדים בדרום לבנון",
    "score": 1.0
   },
   "NORTH-11290758-04": {
    "kind": "new"
   },
   "NORTH-11290758-05": {
    "kind": "new"
   },
   "NORTH-11290758-06": {
    "kind": "new"
   },
   "NORTH-11290758-07": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "פיצוץ מוקש שהותיר משטר אסד בצפון סוריה",
    "score": 1.0
   }
  }
 }
};
