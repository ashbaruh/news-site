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
  "draft": "drafts/iran/2026-11-30T0040__iran-202611300040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-11-30T00:40:38+00:00",
   "window": {
    "from": "2026-11-29T00:40:38+00:00",
    "to": "2026-11-30T00:40:38+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202611300040"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל נמשך בצל מתיחות ביטחונית גבוהה בנתיבי השיט במצרי הורמוז, שם נרשמו פגיעות מוקשים במכליות ואיומים הדדיים על חופש השיט. במקביל נמשך הלחץ הישראלי לפעולה צבאית נגד מתקני הגרעין, בעוד איראן מתמודדת עם משבר כלכלי חריף, קריסת המטבע, ושינויים פנימיים בצמרת המודיעין בעקבות פגיעות עבר. במרחב האזורי שלוחותיה החות'יות של איראן ממשיכות לשגר תקיפות לעבר מתקנים ותשתיות בסעודיה, המובילות לצעדי תגבור צבאיים מצד בעלות בריתה.",
   "fronts": [
    {
     "name": "מצרי הורמוז והמפרץ הפרסי",
     "status": "מתיחות צבאית גבוהה הכוללת פגיעת מוקשים במכליות, אזהרות שיט והצעות איראניות לפתיחת המצר בתנאים מוגדרים"
    },
    {
     "name": "החזית הישראלית-אמריקנית מול איראן",
     "status": "היערכות ודיונים לפעולה צבאית, התנגדות איראנית לפיקוח גרעיני ללא גינוי תקיפות, ושינויי היערכות מודיעיניים בטהראן"
    },
    {
     "name": "חזית תימן - סעודיה (שלוחות איראן)",
     "status": "התקפות טילים וכטב\"מים מתמשכות של החות'ים על יעדים בסעודיה לצד שיגור כוחות צבא מפקיסטן לסיוע בהגנה"
    }
   ],
   "events": [
    {
     "id": "IRAN-11300040-01",
     "title": "הכחשת חברת ספייס-אקס לגבי שימוש איראני בסטארלינק",
     "summary": "חברת ספייס-אקס הכחישה בתוקף דיווח של עיתון וושינגטון פוסט, שלפיו איראן השתמשה בשירותי לוויין סטארלינק כדי לתקוף כוחות של ארצות הברית לאחר תקיפות ישראליות ואמריקניות.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T00:46:26+00:00",
     "last_update_at": "2026-11-30T00:26:49+00:00",
     "what_is_not_verified": "האם איראן אכן השתמשה ברשת הלוויינים לצורך פגיעה בכוחות אמריקניים, כפי שפורסם בעיתונות הזרה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202611303129",
       "published_at": "2026-11-30T00:26:49+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/11/29/patently-false-spacex-denies-claims-that-iran-used-starlink-to-attack-us?traffic_source=rss",
       "published_at": "2026-11-29T21:14:23+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/spacex-says-wapo-report-iran-using-starlink-attack-us-false",
       "published_at": "2026-11-29T17:22:18+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/spacex-says-washington-post-reporting-iran-used-starlink-attack-us-forces",
       "published_at": "2026-11-29T00:46:26+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11300040-02",
     "title": "פגיעת מוקשים ימיים במכליות נפט במצרי הורמוז",
     "summary": "חיל הים של משמרות המהפכה הודיע כי שתי מכליות נפט עלו על מוקשים ימיים במצרי הורמוז, אחת מהן מצפון לנמל ח'סב שבעומאן והשנייה במזרח המצר, ואחת המכליות עלתה באש.",
     "axis": "איראן - המפרץ / מצרי הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T07:53:08+00:00",
     "last_update_at": "2026-11-29T10:07:51+00:00",
     "what_is_not_verified": "מי הניח את המוקשים הימיים ומידת הנזק המדויקת למכליות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-two-tankers-hit-naval-mines-strait-hormuz",
       "published_at": "2026-11-29T10:07:51+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-684",
       "published_at": "2026-11-29T07:53:08+00:00"
      }
     ],
     "places": [
      {
       "name": "ח'סב, עומאן",
       "lat": 26.1841,
       "lon": 56.247
      }
     ]
    },
    {
     "id": "IRAN-11300040-03",
     "title": "אזהרת חיל הים האיראני לכלי שיט במצרי הורמוז",
     "summary": "חיל הים האיראני הזהיר ספינות משיט בנתיבים לא מורשים במצרי הורמוז וציין כי הבטחות אמריקניות אינן מבטיחות מעבר בטוח מפני מוקשים ימיים.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T12:24:12+00:00",
     "last_update_at": "2026-11-29T12:24:12+00:00",
     "what_is_not_verified": "אין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-warns-ships-against-using-unauthorised-routes-strait-hormuz",
       "published_at": "2026-11-29T12:24:12+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11300040-04",
     "title": "הצעת איראן לפתיחת מצרי הורמוז והיעדר התקדמות בשיחות",
     "summary": "שר החוץ של איראן הצהיר כי הצעתה לפתוח את מצרי הורמוז תוך יומיים עומדת בעינה אם ימולאו תנאיה, וציין כי אין התקדמות בשיחות העקיפות מול ארצות הברית.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T17:38:08+00:00",
     "last_update_at": "2026-11-30T00:00:00+00:00",
     "what_is_not_verified": "פרטי התנאים האיראניים המלאים לפתיחת המצר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/11/30/iran-war-live-tehran-says-no-progress-in-us-talks-yemens-ras-isa-hit?traffic_source=rss",
       "published_at": "2026-11-30T00:00:00+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86336069/Iran-s-two-day-proposal-remains-on-table-Araghchi",
       "published_at": "2026-11-29T17:38:08+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11300040-05",
     "title": "דרישת איראן לגינוי תקיפות נגד מתקניה הגרעיניים",
     "summary": "ראש סוכנות האנרגיה האטומית של איראן הודיע כי פקחי הסוכנות הבינלאומית לא יוכלו לדרוש בדיקות במתקנים הנתונים לאיום מבלי לגנות תקיפות צבאיות, וציין כי מתקנים תת-קרקעיים הוקמו עקב איומי ארצות הברית וישראל.",
     "axis": "איראן - ישראל / ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T12:55:12+00:00",
     "last_update_at": "2026-11-29T12:55:12+00:00",
     "what_is_not_verified": "אין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-says-un-nuclear-watchdog-must-condemn-strikes-inspections-state",
       "published_at": "2026-11-29T12:55:12+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11300040-06",
     "title": "הנחיית מנהיג איראן לשינויים במערך המודיעין",
     "summary": "המנהיג העליון מוג'תבא חמינאי הורה על שינויים נרחבים במערך המודיעין של איראן בעקבות כשלים ביטחוניים וחדירות שיוחסו לישראל, לצד אי-מינוי שר מודיעין קבוע מאז חיסול קודמו.",
     "axis": "איראן - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T12:46:28+00:00",
     "last_update_at": "2026-11-29T15:06:28+00:00",
     "what_is_not_verified": "אופי השינויים המבניים המדויקים במערך המודיעין.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21958446",
       "published_at": "2026-11-29T15:06:28+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/11/irans-supreme-leader-orders-intelligence-ministry-overhaul",
       "published_at": "2026-11-29T12:46:28+00:00"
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
     "id": "IRAN-11300040-07",
     "title": "דיונים בישראל על פעולה צבאית נגד איראן",
     "summary": "ראש ממשלת ישראל מקדם פעולה צבאית נגד איראן, במשותף עם האמריקנים או באופן עצמאי בכפוף לאישור אמריקני, בעוד בישראל ממתינים להחלטת נשיא ארצות הברית.",
     "axis": "איראן - ישראל / ארה\"ב",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T20:41:30+00:00",
     "last_update_at": "2026-11-29T20:41:30+00:00",
     "what_is_not_verified": "האם תתקבל הסכמה אמריקנית לתקיפה ומועד יציאתה לפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_ynet",
       "url": "https://www.ynet.co.il/news/article/hjv0heqyxx",
       "published_at": "2026-11-29T20:41:30+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11300040-08",
     "title": "האשמות משמרות המהפכה בדבר כוונת ארצות הברית להצית מחאות",
     "summary": "דובר משמרות המהפכה טען כי ארצות הברית ומתנגדי משטר מתכננים להפעיל קבוצות חמושות כדי להצית מחדש מהומות באיראן סביב יום השנה לאירועי ינואר.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T10:52:46+00:00",
     "last_update_at": "2026-11-29T10:52:46+00:00",
     "what_is_not_verified": "קיומן של קבוצות חמושות שמאומנות בידי ארצות הברית כפי שנטען.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/49999",
       "published_at": "2026-11-29T10:52:46+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-11300040-09",
     "title": "התקפות החות'ים על סעודיה ושליחת כוחות מפקיסטן",
     "summary": "החות'ים בתימן הודיעו כי תקפו את נמל ג'דה ומתקני גז במזרח סעודיה וכן יעדים בריאד ובג'זאן, בעוד פקיסטן הודיעה על שיגור חיילים לתגבור ההגנה בסעודיה על רקע התקפות אלו.",
     "axis": "שלוחות איראן - המפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T07:53:08+00:00",
     "last_update_at": "2026-11-29T19:25:41+00:00",
     "what_is_not_verified": "אישור רשמי של סעודיה על הפגיעות בנמל ג'דה ובמתקני הגז.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-they-attacked-saudi-arabias-jeddah-port",
       "published_at": "2026-11-29T19:25:41+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/pakistan-will-send-troops-to-saudi-arabia-to-strengthen-defenses",
       "published_at": "2026-11-29T17:34:13+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/pakistan-sends-troops-saudi-arabia-houthi-attacks-test-new-defence-pact",
       "published_at": "2026-11-29T14:02:32+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-684",
       "published_at": "2026-11-29T07:53:08+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'דה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      },
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "IRAN-11300040-10",
     "title": "קריסת שער המטבע האיראני לשפל היסטורי",
     "summary": "המטבע האיראני הגיע לשפל היסטורי וחצה את רף שלושת מיליוני הריאל לדולר אמריקאי אחד בשוק החופשי, לצד נתוני אינפלציה חדים ומצוקה כלכלית כבדה.",
     "axis": "איראן - פנים וכלכלה תחת סנקציות",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T08:44:33+00:00",
     "last_update_at": "2026-11-29T16:17:15+00:00",
     "what_is_not_verified": "אין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50008",
       "published_at": "2026-11-29T16:17:15+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202611292625",
       "published_at": "2026-11-29T10:20:39+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134425",
       "published_at": "2026-11-29T08:44:33+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת הדיווח בוושינגטון פוסט בדבר שימוש איראני בתשתית סטארלינק לפגיעה בכוחות ארצות הברית",
    "אישור סעודי רשמי על הצלחת פגיעות החות'ים בנמל ג'דה ובמתקני הגז במחוז המזרחי",
    "ההאשמה האיראנית כי ארצות הברית מפעילה ומאמנת קבוצות חמושות להצתת מהומות בתוך איראן"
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
      "התניית בדיקות פקחי הגרעין בגינוי התקיפות הצבאיות נגד מתקניה",
      "נכונות לפתיחת מצרי הורמוז בתוך יומיים בכפוף לקבלת תנאיה"
     ],
     "inferred": [
      "מינוף הלוחמה הימית במצרי הורמוז כדי לאלץ את המערב להסיר לחצים כלכליים",
      "הידוק ההגנה הפנימית והמודיעינית למניעת חדירות ישראליות ולבלימת מרי אזרחי על רקע קריסת המטבע"
     ],
     "forecast": [
      "המשך הגבלות על נתיבי שיט במפרץ ודחיית שיתוף פעולה מלא עם סבא\"א",
      "הגברת האבטחה והפיקוח על גופי הביטחון הפנימיים"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "קידום מוכנות לפעולה צבאית נגד תשתיות ומתקנים באיראן"
     ],
     "inferred": [
      "שאיפה לגייס אור ירוק או שיתוף פעולה מבצעי מצד הממשל האמריקני לפגיעה באיראן",
      "ניצול המצוקה הכלכלית וחולשת מערכי המודיעין בטהראן לשיבוש תוכניותיה"
     ],
     "forecast": [
      "המשך לחץ מדיני וביטחוני על וושינגטון לאישור פעולה צבאית ישירה"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "הבטחת מעבר ימי בטוח בנתיבי המפרץ באמצעות פיקוד המרכז"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי מרבי על המשטר האיראני ללא גלישה למלחמה אזורית כוללת",
      "שמירה על נכסים צבאיים והגנה על שותפות אזוריות מפני פגיעת שלוחות איראן"
     ],
     "forecast": [
      "בחינת אפשרויות הפעולה מול איראן תוך שמירה על ערוצי שיחות עקיפים בלתי מתקדמים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/11/30/iran-war-live-tehran-says-no-progress-in-us-talks-yemens-ras-isa-hit?traffic_source=rss",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/11/irans-supreme-leader-orders-intelligence-ministry-overhaul",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/pakistan-will-send-troops-to-saudi-arabia-to-strengthen-defenses",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202611292625",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86336069/Iran-s-two-day-proposal-remains-on-table-Araghchi",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21958446",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-update-684",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134425",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50008",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hjv0heqyxx",
     "accessed_at": "2026-11-30T00:40:38+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-29T07:53:35+00:00",
  "changes": {
   "IRAN-11300040-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "דיווח על שימוש איראני במערכת סטארלינק נגד כוחות אמריקניים",
    "score": 0.65
   },
   "IRAN-11300040-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעת מוקש ימי במכלית נפט במצר הורמוז והפלת כטב\"ם",
    "score": 1.0
   },
   "IRAN-11300040-03": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "תקיפת כלי שיט איראני על ידי פיקוד המרכז של ארה\"ב",
    "score": 0.65
   },
   "IRAN-11300040-04": {
    "kind": "new"
   },
   "IRAN-11300040-05": {
    "kind": "new"
   },
   "IRAN-11300040-06": {
    "kind": "new"
   },
   "IRAN-11300040-07": {
    "kind": "new"
   },
   "IRAN-11300040-08": {
    "kind": "new"
   },
   "IRAN-11300040-09": {
    "kind": "possible",
    "prev": "פגיעת כטב\"ם בסירת דיג בדרום איראן",
    "score": 0.4
   },
   "IRAN-11300040-10": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "קריסת המטבע האיראני והחרפת המשבר הכלכלי",
    "score": 0.65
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
  "draft": "drafts/north/2026-11-30T0054__north-202611300054.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-11-30T00:54:34+00:00",
   "window": {
    "from": "2026-11-29T00:54:34+00:00",
    "to": "2026-11-30T00:54:34+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202611300054"
   },
   "summary": "בגזרה הדרומית של לבנון נמשכות תקיפות צה\"ל בארטילריה, מהאוויר ובהריסת מבנים, בעוד התושבים המקומיים וצבא לבנון מנסים לקדם חזרה לכפרים המפונים. במקביל, השלטונות בביירות בוחנים צעדים להגבלת גורמים חות'יים שפעלו בשיתוף חיזבאללה. בסוריה נתקל הממשל הזמני בהתנגדות מצד פלגים זרים חמושים לניסיונות פירוקם ושילובם בצבא סדיר.",
   "fronts": [
    {
     "name": "דרום לבנון - גבול ישראל",
     "status": "לחימה בעצימות מוגבלת, תקיפות צה\"ל ומאמצי שיבת תושבים לבנונים"
    },
    {
     "name": "פנים סוריה (אידליב והמרכז)",
     "status": "מתיחות פנימית ועימותים סביב פירוק פלגים ומיזוגם בצבא המעבר"
    },
    {
     "name": "עורף צפון ישראל",
     "status": "שיבת תושבים ליישובים ודרישה לביטחון ולשקיפות מול השלטון"
    }
   ],
   "events": [
    {
     "id": "NORTH-11300054-01",
     "title": "פעילות צבאית ותקיפות של צה\"ל בדרום לבנון",
     "summary": "כוחות צה\"ל ביצעו ירי ארטילרי, תקיפות מהאוויר, פיצוץ כטב\"ם בפאתי נבטיה אל-פוקא, פעולת הריסה בכפר תבנית והטלת פצצות עשן ותאורה באזורים שונים בדרום לבנון.",
     "axis": "ישראל - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T12:55:49+00:00",
     "last_update_at": "2026-11-29T22:48:02+00:00",
     "what_is_not_verified": "היקף הנזק או הנפגעים בפעולות צה\"ל לא פורט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "fh_c346551d645e2baf",
       "url": "https://www.maariv.co.il/breaking-news/article-1393621",
       "published_at": "2026-11-29T22:48:02+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_c346551d645e2baf",
       "url": "https://english.almanar.com.lb/article/156932/",
       "published_at": "2026-11-29T14:23:26+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_c346551d645e2baf",
       "url": "https://english.almanar.com.lb/article/156872/",
       "published_at": "2026-11-29T12:58:07+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_e7fd5b1515fff722",
       "url": "https://english.almanar.com.lb/article/156862/",
       "published_at": "2026-11-29T12:56:41+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_38e0ee345765a250",
       "url": "https://english.almanar.com.lb/article/156852/",
       "published_at": "2026-11-29T12:55:49+00:00"
      }
     ],
     "places": [
      {
       "name": "נבטיה אל-פוקא, לבנון",
       "lat": 33.3619,
       "lon": 35.4987
      },
      {
       "name": "כפר תבנית, לבנון",
       "lat": 33.3519,
       "lon": 35.5186
      }
     ]
    },
    {
     "id": "NORTH-11300054-02",
     "title": "התכנסויות תושבים וסיור צבאי לבנוני בדרום לבנון",
     "summary": "עשרות אזרחים התכנסו בנבטיה אל-פוקא ובכניסה לחדאת'א בדרישה להסיר הגבלות ולשוב לבתיהם, בעוד מפקד צבא לבנון ערך סיור לבחינת סידורי האבטחה להקלת שיבת התושבים.",
     "axis": "דרום לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-11-29T11:02:37+00:00",
     "last_update_at": "2026-11-29T14:23:26+00:00",
     "what_is_not_verified": "מועד החזרה הקבועה של התושבים לאזור.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/156932/",
       "published_at": "2026-11-29T14:23:26+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/970156/lebanese-army-chief-inspects-security-measures-in-nabatieh-al-fawqa-to/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970156",
       "published_at": "2026-11-29T11:02:37+00:00"
      }
     ],
     "places": [
      {
       "name": "נבטיה אל-פוקא, לבנון",
       "lat": 33.3619,
       "lon": 35.4987
      },
      {
       "name": "חדאת'א, לבנון",
       "lat": 33.165,
       "lon": 35.3916
      }
     ]
    },
    {
     "id": "NORTH-11300054-03",
     "title": "בחינת צעדים בלבנון נגד פעילות גורמים חות'יים",
     "summary": "הרשויות בלבנון בוחנות הטלת חובת אשרות כניסה לאזרחים תימנים והפסקת פעילות משרדי ערוץ אל-מסירה של החות'ים בדרום ביירות, ברקע בדיקת קשרי האימונים והלוגיסטיקה מול חיזבאללה.",
     "axis": "לבנון פנים וחוץ",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T17:22:01+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T17:22:01+00:00",
     "last_update_at": "2026-11-29T17:22:01+00:00",
     "what_is_not_verified": "האם הצעדים אושרו ויושמו בפועל על ידי הממשלה בלבנון.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/lebanon-weighs-yemeni-visa-curbs-al-masirah-tv-closure-report",
       "published_at": "2026-11-29T17:22:01+00:00"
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
     "id": "NORTH-11300054-04",
     "title": "קשיים באיחוד הפלגים החמושים לצבא סדיר בסוריה",
     "summary": "ממשלת המעבר בסוריה בראשות אחמד א-שרע פועלת לפרק פלגים חמושים ולמזגם בצבא לאומי, אך נתקלת בהתנגדות ופיצול בקרב יחידות ג'יהאדיסטיות של יוצאי אוזבקיסטן.",
     "axis": "סוריה פנים",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T14:03:39+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T14:03:39+00:00",
     "last_update_at": "2026-11-29T14:03:39+00:00",
     "what_is_not_verified": "מספרם המדויק של הלוחמים הזרים שנותרו בסוריה שנוי במחלוקת בין מקורות שונים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50004",
       "published_at": "2026-11-29T14:03:39+00:00"
      }
     ],
     "places": [
      {
       "name": "אידליב, סוריה",
       "lat": 35.9302,
       "lon": 36.6353
      }
     ]
    },
    {
     "id": "NORTH-11300054-05",
     "title": "דרישת תושבי גבול הצפון בישראל להסכם חדש מול המדינה",
     "summary": "מרבית תושבי גבול הצפון ששבו לבתיהם לאחר הלחימה דורשים שינוי מהותי במערכת היחסים מול מוסדות המדינה ושקיפות מלאה לגבי המצב הביטחוני.",
     "axis": "ישראל - עורף הצפון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-11-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-29T22:03:00+00:00",
     "last_update_at": "2026-11-29T22:03:00+00:00",
     "what_is_not_verified": "שיעור התושבים המדויק שחזר לבתיו לא צוין במספרים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/yokra14973903",
       "published_at": "2026-11-29T22:03:00+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספרם האמיתי של לוחמי הג'יהאד הזרים בסוריה (קיים פער בין הערכות שונות)",
    "מימוש בפועל של סגירת משרדי ערוץ אל-מסירה והטלת האשרות בלבנון",
    "היקף הנפגעים או הנזקים בפעולות צה\"ל בדרום לבנון"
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
     "declared": [],
     "inferred": [
      "הפעלת לחץ צבאי ושיבוש התבססות של גורמים עוינים סמוך לגבול לבנון",
      "אכיפת אזורי חיץ ומניעת איומים ישירים על תושבי הצפון"
     ],
     "forecast": [
      "המשך פעולות ממוקדות בדרום לבנון למניעת התקרבות תשתיות חמושות לגבול"
     ]
    },
    {
     "actor": "הנהגת המעבר בסוריה",
     "declared": [
      "פירוק כל הפלגים החמושים העצמאיים והקמת צבא לאומי מאוחד"
     ],
     "inferred": [
      "השגת ריבונות וסמכות ביטחונית בלעדית ברחבי המדינה",
      "ריסון או סילוק קבוצות ג'יהאדיסטיות זרות המאיימות על יציבות המשטר"
     ],
     "forecast": [
      "חיכוך מתמשך ועימותים מוגבלים מול פלגים שמסרבים להתפרק מנשקם"
     ]
    },
    {
     "actor": "ממשלת לבנון וצבאה",
     "declared": [
      "הקלת השיבה הבטוחה של התושבים לכפרי דרום לבנון",
      "מניעת שימוש בשטח לבנון כבמה לפגיעה במדינות זרות"
     ],
     "inferred": [
      "הפחתת המתיחות האזורית וצמצום פעילות גורמי ציר זרים בביירות"
     ],
     "forecast": [
      "המשך הגברת נוכחות צבא לבנון בדרום תוך ניסיון להימנע מעימות ישיר עם צה\"ל"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/156932/",
     "accessed_at": "2026-11-30T00:54:34+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/lebanon-news/970156/lebanese-army-chief-inspects-security-measures-in-nabatieh-al-fawqa-to/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970156",
     "accessed_at": "2026-11-30T00:54:34+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1393621",
     "accessed_at": "2026-11-30T00:54:34+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/lebanon-weighs-yemeni-visa-curbs-al-masirah-tv-closure-report",
     "accessed_at": "2026-11-30T00:54:34+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50004",
     "accessed_at": "2026-11-30T00:54:34+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/yokra14973903",
     "accessed_at": "2026-11-30T00:54:34+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-11-29T07:58:47+00:00",
  "changes": {
   "NORTH-11300054-01": {
    "kind": "up",
    "from": "initial",
    "to": "verified",
    "prev": "תקיפות והפגזות ישראליות בדרום לבנון",
    "score": 0.65
   },
   "NORTH-11300054-02": {
    "kind": "new"
   },
   "NORTH-11300054-03": {
    "kind": "new"
   },
   "NORTH-11300054-04": {
    "kind": "new"
   },
   "NORTH-11300054-05": {
    "kind": "new"
   }
  }
 }
};
