/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-25T0047__yemen-202612250047.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-25T00:47:19+00:00",
   "window": {
    "from": "2026-12-24T00:47:19+00:00",
    "to": "2026-12-25T00:47:19+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612250047"
   },
   "summary": "הלחימה בתימן מתמקדת בהסלמה משמעותית בעיר תעז ובסביבתה, כאשר כוחות החות'ים רשמו הישג שטח מכריע עם תפיסת נקודת גובה החולשת על העיר הנצורה ומאיימת על מרכזה. במקביל נמשכים חילופי המהלומות בין החות'ים לערב הסעודית באמצעות שיגורי טילים וכלי טיס בלתי מאוישים לעבר מתקנים אסטרטגיים. בקרב בעלי הברית של ממשלת תימן מתגלעים חיכוכים מקצועיים על אופן ניהול המערכה, לצד לחץ אזרחי וציבורי גובר בעדן לעצירת ההתקדמות החות'ית.",
   "fronts": [
    {
     "name": "חזית תעז",
     "status": "הסלמה חריפה בעקבות נפילת פסגת הר אל-ערוס בידי החות'ים והתקרבות הלחימה למרכז העיר"
    },
    {
     "name": "חזית תימן מול סעודיה",
     "status": "שיגורי טילים וכטב\"מים חות'יים לעבר מתקני אנרגיה לצד יירוטים סעודיים"
    },
    {
     "name": "חזית עדן והדרום",
     "status": "דריכות ביטחונית ומחאות אזרחיות נוכח החשש מהתקדמות חות'ית נוספת דרומה"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12250047-01",
     "title": "השתלטות החות'ים על פסגת הר אל-ערוס המשקיפה על תעז",
     "summary": "הכוחות החות'יים כבשו את פסגת הר אל-ערוס ברכס הרי סבר, נקודת השליטה הגבוהה ביותר במחוז תעז, מהלך שמעניק להם עליונות באש ומאפשר התקדמות לכיוון מרכז העיר.",
     "axis": "תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T10:43:59+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-24T10:43:59+00:00",
     "last_update_at": "2026-12-24T16:30:24+00:00",
     "what_is_not_verified": "אין אימות עצמאי של גורם ניטרלי בשטח באשר לקווי השליטה המדויקים בפסגה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-seize-key-peak-overlooking-besieged-city",
       "published_at": "2026-12-24T16:30:24+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-seize-key-peak-overlooking-taiz",
       "published_at": "2026-12-24T10:43:59+00:00"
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
     "id": "YEMEN-12250047-02",
     "title": "פגיעה באזרחים בהפגזות ובירי צלפים בתעז",
     "summary": "שמונה אזרחים, ביניהם נשים וילדים, נפצעו כתוצאה מפעילות ירי צלפים והפגזות ארטילריות של החות'ים באזור תעז.",
     "axis": "תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T20:31:44+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T20:31:44+00:00",
     "last_update_at": "2026-12-24T20:31:44+00:00",
     "what_is_not_verified": "פרטי הפצועים, נסיבות הפגיעה המדויקות ומספרי הנפגעים מבוססים על הודעה ממשלתית אחת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158352",
       "published_at": "2026-12-24T20:31:44+00:00"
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
     "id": "YEMEN-12250047-03",
     "title": "שיגורי טילים וכטב\"מים חות'יים לעבר סעודיה ויירוטם",
     "summary": "סעודיה מסרה כי יירטה טיל וכמה כלי טיס בלתי מאוישים ששוגרו לעברה, במקביל להצהרת החות'ים כי תקפו שלושה אתרי אנרגיה ברחבי הממלכה.",
     "axis": "חזית סעודיה - תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T07:45:04+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T07:45:04+00:00",
     "last_update_at": "2026-12-24T07:45:04+00:00",
     "what_is_not_verified": "מידת הפגיעה באתרים הסעודיים והאם היו פגיעות ישירות כפי שטענו החות'ים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/mixed-christmas-hormuz-tensions-strikes-yemen-and-gaza",
       "published_at": "2026-12-24T07:45:04+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12250047-04",
     "title": "עזיבת יועצים צבאיים סורים מסעודיה עקב חילוקי דעות על ניהול המלחמה בתימן",
     "summary": "קבוצת יועצים צבאיים מסוריה שבה לארצה בעקבות מחלוקות עם הפיקוד הסעודי בנוגע לאופן הפעלת ארטילריה ושימוש בכלי טיס בלתי מאוישים במערכה נגד החות'ים בתימן.",
     "axis": "סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T12:55:02+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T12:55:02+00:00",
     "last_update_at": "2026-12-24T12:55:02+00:00",
     "what_is_not_verified": "מספר היועצים המדויק והעמדה הרשמית של הפיקוד הסעודי ביחס לטענות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50695",
       "published_at": "2026-12-24T12:55:02+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12250047-05",
     "title": "הפגנת מחאה המונית בעדן לתמיכה בתושבי תעז",
     "summary": "אלפי מפגינים יצאו לתהלוכה בעיר עדן במטרה לגנות את התקפות החות'ים ולהביע הזדהות עם האזורים הנצורים בתעז ובאל-סביחה.",
     "axis": "עדן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T20:27:49+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T20:27:49+00:00",
     "last_update_at": "2026-12-24T20:27:49+00:00",
     "what_is_not_verified": "היקף המשתתפים המדויק בעצרת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158351",
       "published_at": "2026-12-24T20:27:49+00:00"
      }
     ],
     "places": [
      {
       "name": "עדן, תימן",
       "lat": 12.7896,
       "lon": 45.0285
      }
     ]
    }
   ],
   "not_verified": [
    "טענת החות'ים על תקיפה מוצלחת של שלושה אתרי אנרגיה בסעודיה מול הדיווח הסעודי על יירוט מלא",
    "הכחשת החות'ים בדבר מניעת כניסת אספקת מזון ותרופות לתושבי תעז",
    "מידת ההשפעה של עזיבת היועצים הסורים על היכולות המבצעיות של הקואליציה הסעודית"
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
     "value": 3.3028,
     "unit": "ILS",
     "change_pct": -0.18,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "התנועה החות'ית (אנסאר אללה)",
     "declared": [
      "השתלטות על פסגת הר אל-ערוס ואבטחת מרחב הרי סבר",
      "פגיעה במתקני אנרגיה בתוך שטח סעודיה"
     ],
     "inferred": [
      "הכרעת המערכה על העיר תעז וביסוס רצף שליטה בדרום-מערב תימן",
      "הפעלת לחץ כלכלי וצבאי על סעודיה כדי להרתיעה מהמשך המעורבות במלחמה"
     ],
     "forecast": [
      "הגברת הלחץ הצבאי הישיר על מרכז תעז בליווי ירי ארטילרי כבד מהפסגות",
      "המשך ניסיונות שיגור כטב\"מים וטילים לעבר יעדים בעומק סעודיה"
     ]
    },
    {
     "actor": "ממשלת תימן והקואליציה בהובלת סעודיה",
     "declared": [
      "הגנה על שטח סעודיה מפני תקיפות אוויריות",
      "תמיכה במוסדות המדינה הלגיטימיים והסרת המצור מעל העיר תעז"
     ],
     "inferred": [
      "בלימת התקדמות החות'ים לכיוון עדן ומניעת נפילת מרכזים עירוניים עיקריים",
      "שימור הפיקוד והשליטה הצבאיים תחת תפיסה סעודית עצמאית"
     ],
     "forecast": [
      "ניסיונות ייצוב קווי הגנה עירוניים בתוך תעז למניעת קריסה מוחלטת של העיר",
      "תגבור מערכות ההגנה האווירית באתרי תשתיות בסעודיה מפני שיגורים נוספים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-seize-key-peak-overlooking-besieged-city",
     "accessed_at": "2026-12-25T00:47:19+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/mixed-christmas-hormuz-tensions-strikes-yemen-and-gaza",
     "accessed_at": "2026-12-25T00:47:19+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158351",
     "accessed_at": "2026-12-25T00:47:19+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50695",
     "accessed_at": "2026-12-25T00:47:19+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-24T06:53:57+00:00",
  "changes": {
   "YEMEN-12250047-01": {
    "kind": "new"
   },
   "YEMEN-12250047-02": {
    "kind": "possible",
    "prev": "נפגעים ואזרחים פצועים כתוצאה מתקיפות בתימן",
    "score": 0.633
   },
   "YEMEN-12250047-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "פגיעות וירי טילים וכטב\"מים בסעודיה ובתימן",
    "score": 0.65
   },
   "YEMEN-12250047-04": {
    "kind": "new"
   },
   "YEMEN-12250047-05": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-25T0040__iran-202612250040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-25T00:40:42+00:00",
   "window": {
    "from": "2026-12-24T00:40:42+00:00",
    "to": "2026-12-25T00:40:42+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612250040"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל מחריף במישור הימי במצר הורמוז ובמפרץ הפרסי לצד פעילות צבאית בעיראק. ארצות הברית מובילה מהלכי סגר ימי ולחץ כלכלי על ייצוא הנפט, בעוד איראן פועלת ליירוט כלי טיס בלתי מאוישים אמריקניים ולשיבוש התנועה הימית. במקביל, ישראל נערכת להשתלב במערכה הימית ופועלת לסיכול ניסיונות ריגול והשפעה איראניים בשטחה.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ הפרסי",
     "status": "הסלמה ימית הכוללת תקריות מיקוש, יירוט כטב\"מים אמריקניים והכנות לסגר ימי"
    },
    {
     "name": "הזירה העיראקית",
     "status": "מתיחות סביב מיליציות פרו-איראניות, פיצוצים ומאמץ לחסימת הברחות נפט"
    },
    {
     "name": "הזירה הפנימית בישראל",
     "status": "פעילות סיכול מול מאמצי ריגול והסתה של איראן ברשתות ובשטח"
    }
   ],
   "events": [
    {
     "id": "IRAN-12250040-01",
     "title": "דיווחים סותרים על פגיעת מכליות נפט במוקשים ימיים במצר הורמוז ומפרץ עומאן",
     "summary": "גורמים רשמיים באיראן טענו כי מכליות נפט נפגעו ממוקשים ימיים באזור מצר הורמוז וכי כלי שיט עלה באש, בעוד ארצות הברית הכחישה את הדיווחים וטענה כי מדובר במידע כוזב. כמו כן דווח על אנשי צוות הודים שנעדרו.",
     "axis": "מצר הורמוז והמפרץ הפרסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-24T16:04:11+00:00",
     "last_update_at": "2026-12-25T00:00:00+00:00",
     "what_is_not_verified": "קיומן של הפגיעות במכליות מוכחש על ידי ארצות הברית ומספר כלי השיט שנפגעו אינו מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/25/iran-war-live-us-says-iran-lying-about-tankers-hitting-mines-in-hormuz?traffic_source=rss",
       "published_at": "2026-12-25T00:00:00+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86358422/Iranian-Navy-Another-tanker-ablaze-after-striking-naval-mine",
       "published_at": "2026-12-24T21:59:59+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/24/two-indian-crew-missing-after-tankers-struck-off-oman-coast?traffic_source=rss",
       "published_at": "2026-12-24T16:04:11+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12250040-02",
     "title": "יירוט כטב\"ם אמריקני מעל החלק המערבי של מצר הורמוז",
     "summary": "כוחות ההגנה האווירית של צבא איראן הודיעו כי יירטו כלי טיס בלתי מאויש אמריקני מדגם MQM-170 באמצעות מערכות נשק מייצור מקומי.",
     "axis": "מצר הורמוז והמפרץ הפרסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T23:07:14+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T23:07:14+00:00",
     "last_update_at": "2026-12-24T23:07:14+00:00",
     "what_is_not_verified": "אין אימות או תגובה מצד ארצות הברית על הפלת כלי הטיס.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86358441/Iran-Army-shoots-down-US-MQM-170-drone-over-Strait-of-Hormuz",
       "published_at": "2026-12-24T23:07:14+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12250040-03",
     "title": "הנחתת כטב\"ם אמריקני מסוג MQ-9 במפרץ הפרסי בידי משמרות המהפכה",
     "summary": "משמרות המהפכה הודיעו כי צוותי לוחמה אלקטרונית אילצו כלי טיס בלתי מאויש אמריקני לנחות במפרץ הפרסי, וכי לאחר מכן כלי טיס אמריקניים השמידו אותו בטילי הלפייר.",
     "axis": "מצר הורמוז והמפרץ הפרסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T20:07:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T20:07:00+00:00",
     "last_update_at": "2026-12-24T20:07:00+00:00",
     "what_is_not_verified": "ההשמדה העצמית והשתלטות הלוחמה האלקטרונית נסמכות על דיווח איראני בלבד ללא אישור אמריקני.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86358378/Iran-brings-down-US-MQ-9-Drone-over-Persian-Gulf",
       "published_at": "2026-12-24T20:07:00+00:00"
      }
     ],
     "places": [
      {
       "name": "המפרץ הפרסי",
       "lat": 36.3237,
       "lon": 50.012
      }
     ]
    },
    {
     "id": "IRAN-12250040-04",
     "title": "דיווחים סותרים על פיצוץ או תקיפה של כלי רכב של כתאיב חזבאללה בעיראק",
     "summary": "דיווחים ראשוניים ייחסו תקיפה אווירית אמריקנית נגד כלי רכב של המיליציה הפרו-איראנית כתאיב חזבאללה בג'ורף א-סחר וטענו למספר הרוגים, אך גורמי ביטחון עיראקיים הכחישו תקיפה וטענו כי המכוניות עלו באש או התפוצצו בסמוך לצינור נפט ללא מעורבות צבאית זרה.",
     "axis": "עיראק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T19:06:01+00:00",
     "last_update_at": "2026-12-24T21:45:59+00:00",
     "what_is_not_verified": "סיבת הפיצוץ אינה מאומתת: קיימת מחלוקת האם מדובר בתקיפה אווירית או בהתלקחות ליד תשתית נפט, וכן מספר הנפגעים המדויק אינו ברור.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iraq-security-source-denies-reported-strike-kataeb-hezbollah-groups-stronghold",
       "published_at": "2026-12-24T21:45:59+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hyz11hyowme",
       "published_at": "2026-12-24T20:11:22+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22137852",
       "published_at": "2026-12-24T19:12:31+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135847",
       "published_at": "2026-12-24T19:06:01+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'ורף א-סחר, עיראק",
       "lat": 32.8733,
       "lon": 44.2191
      }
     ]
    },
    {
     "id": "IRAN-12250040-05",
     "title": "היערכות ישראלית לסיוע בסגר הימי האמריקני נגד איראן",
     "summary": "ראש ממשלת ישראל עדכן את הקבינט המדיני-ביטחוני על הכנות למערכה צבאית שנועדה לתמוך בהטלת סגר ימי של ארצות הברית על איראן, בעקבות התייעצויות במטה המוסד.",
     "axis": "ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-24T21:41:01+00:00",
     "last_update_at": "2026-12-24T21:41:01+00:00",
     "what_is_not_verified": "פרטי המערכה הצבאית ומועד הפעלתה לא נמסרו רשמית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612244290",
       "published_at": "2026-12-24T21:41:01+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12250040-06",
     "title": "מאמצי סיכול של ריגול והסתה איראנית בתוך ישראל",
     "summary": "שירות הביטחון הכללי פרסם אזהרה מפני ניסיונות של גורמים איראניים להתסיס מחאות ולפנות לאזרחים כדי להעמיק את השסע הפנימי, ובמקביל הורשעו בני זוג ישראלים בריגול ובאיסוף מידע על מתקנים אסטרטגיים עבור איראן.",
     "axis": "הזירה הפנימית בישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-24T11:07:42+00:00",
     "last_update_at": "2026-12-24T19:50:47+00:00",
     "what_is_not_verified": "הקשר הישיר של איראן לארגון הקריאות להפגנה בטייבה מצוי בבדיקה ואינו מאומת סופית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hj8vreozme",
       "published_at": "2026-12-24T19:50:47+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h1iw00yi11xe",
       "published_at": "2026-12-24T19:21:27+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383967667",
       "published_at": "2026-12-24T14:58:04+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95451",
       "published_at": "2026-12-24T11:07:42+00:00"
      }
     ],
     "places": [
      {
       "name": "טייבה",
       "lat": 32.2671,
       "lon": 35.0089
      },
      {
       "name": "לוד",
       "lat": 31.9489,
       "lon": 34.8885
      }
     ]
    },
    {
     "id": "IRAN-12250040-07",
     "title": "הצטיידות יחידות צבא איראן ברחפני תקיפה",
     "summary": "באיראן פורסם תיעוד של קווי ייצור תת-קרקעיים ונטען כי כלל יחידות היבשה והים של הצבא הסדיר צוידו ברחפני תקיפה מסוג FPV.",
     "axis": "איראן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T12:53:53+00:00",
     "last_update_at": "2026-12-24T20:00:00+00:00",
     "what_is_not_verified": "היקף ההצטיידות בפועל וחלוקת הרחפנים לארגוני שלוחה נסמכים על פרסומי תקשורת איראנית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612247007",
       "published_at": "2026-12-24T20:00:00+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135825",
       "published_at": "2026-12-24T12:53:53+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12250040-08",
     "title": "קידום חקיקה אמריקנית לפיקוח על שבבים בעקבות רכיבים שנמצאו בכטב\"מים איראניים",
     "summary": "הנשיא טראמפ הודיע כי יחתום על חוק להידוק הפיקוח על יצוא שבבים מתקדמים לאחר שבמודיעין האמריקני אותרו רכיבים בכטב\"מים איראניים שלא התפוצצו, שהועברו דרך אסיה.",
     "axis": "ארצות הברית - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T23:54:07+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-24T23:54:07+00:00",
     "last_update_at": "2026-12-24T23:54:07+00:00",
     "what_is_not_verified": "אופן העברת הרכיבים והגורמים המעורבים בשרשרת האספקה נסמכים על דיווח עיתונאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22138702",
       "published_at": "2026-12-24T23:54:07+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12250040-09",
     "title": "לחץ אמריקני על ממשלת עיראק לעצירת הברחות נפט איראני",
     "summary": "הממשל האמריקני מפעיל לחץ על בגדאד להדק את הפיקוח בגבול עם איראן ולבלום הברחות נפט, במטרה לפגוע במקורות ההכנסה של טהראן.",
     "axis": "עיראק - ארצות הברית - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T09:51:14+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-24T09:51:14+00:00",
     "last_update_at": "2026-12-24T09:51:14+00:00",
     "what_is_not_verified": "צעדי האכיפה המעשיים שנקטה עיראק לא פורטו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612242569",
       "published_at": "2026-12-24T09:51:14+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת איראן בדבר 14 מכליות שנפגעו ממוקשים ימיים במצר הורמוז מוכחשת בידי ארצות הברית",
    "הסיבה לפיצוץ כלי הרכב של כתאיב חזבאללה בג'ורף א-סחר ומספר ההרוגים המדויק שנויים במחלוקת",
    "טענות משמרות המהפכה על השתלטות אלקטרונית על כטב\"ם אמריקני לא אומתו בידי גורם רשמי בארצות הברית",
    "מידת המעורבות האיראנית הישירה בקריאות להתססה ולהפגנות בטייבה נתונה בחקירה"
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
     "value": 3.3028,
     "unit": "ILS",
     "change_pct": -0.18,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "הגנה על מרחב מצר הורמוז והמפרץ הפרסי ויירוט כלי טיס עוינים",
      "הטלת אחריות על ארצות הברית וישראל על פגיעה באזרחים ודרישת פיצויים"
     ],
     "inferred": [
      "שיבוש חופש השיט והפעלת לחץ נגדי לאיומי הסגר הימי",
      "הרחבת יכולות לוחמה אסימטרית באמצעות רחפנים ומיליציות אזוריות"
     ],
     "forecast": [
      "המשך ניסיונות פגיעה בכלי שיט ובכלי טיס אמריקניים במפרץ",
      "הגברת מאמצי הלוחמה הפסיכולוגית והפעלת שלוחים ברחבי האזור"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "אזהרה כלפי טהראן לחדול מפעולות תוקפניות והידוק הפיקוח על ייצוא שבבים",
      "בלימת הברחות הנפט האיראני דרך עיראק"
     ],
     "inferred": [
      "חניקת מקורות המימון וההתעצמות הטכנולוגית של איראן",
      "הטלת סגר ימי צבאי בשיתוף בעלות ברית לנטרול האיום האיראני"
     ],
     "forecast": [
      "העמקת הסנקציות והאכיפה הימית נגד מכליות איראניות",
      "תגובות נקודתיות להפלת כלי טיס בלתי מאוישים"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "היערכות להחלטות גורליות מול האיום הלא קונבנציונלי של איראן",
      "סיכול מוחלט של רשתות ריגול והסתה המופעלות בידי טהראן"
     ],
     "inferred": [
      "השתלבות פעילה במערכה הימית וסיוע למצור הימי האמריקני",
      "דחיקת התבססות שלוחות איראן בעיראק ובסוריה"
     ],
     "forecast": [
      "תיאום מבצעי מוגבר מול ארצות הברית בזירה הימית והאזורית",
      "החרפת צעדי הסיכול הפנימיים נגד מנגנוני המודיעין האיראניים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/24/two-indian-crew-missing-after-tankers-struck-off-oman-coast?traffic_source=rss",
     "accessed_at": "2026-12-25T00:40:42+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612242569",
     "accessed_at": "2026-12-25T00:40:42+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86358378/Iran-brings-down-US-MQ-9-Drone-over-Persian-Gulf",
     "accessed_at": "2026-12-25T00:40:42+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22138702",
     "accessed_at": "2026-12-25T00:40:42+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iraq-security-source-denies-reported-strike-kataeb-hezbollah-groups-stronghold",
     "accessed_at": "2026-12-25T00:40:42+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135825",
     "accessed_at": "2026-12-25T00:40:42+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95451",
     "accessed_at": "2026-12-25T00:40:42+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383967667",
     "accessed_at": "2026-12-25T00:40:42+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/h1iw00yi11xe",
     "accessed_at": "2026-12-25T00:40:42+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-24T06:38:29+00:00",
  "changes": {
   "IRAN-12250040-01": {
    "kind": "new"
   },
   "IRAN-12250040-02": {
    "kind": "new"
   },
   "IRAN-12250040-03": {
    "kind": "new"
   },
   "IRAN-12250040-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפת כלי רכב ומותם של אזרחים איראנים בעיראק",
    "score": 0.65
   },
   "IRAN-12250040-05": {
    "kind": "possible",
    "prev": "טענות לחיסול מדען בתחום הנשק הכימי והגרעין באיראן",
    "score": 0.467
   },
   "IRAN-12250040-06": {
    "kind": "new"
   },
   "IRAN-12250040-07": {
    "kind": "new"
   },
   "IRAN-12250040-08": {
    "kind": "new"
   },
   "IRAN-12250040-09": {
    "kind": "possible",
    "prev": "פגיעות במכליות נפט במיצר הורמוז ובמימי עיראק",
    "score": 0.467
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-25T0042__ukraine-202612250042.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-25T00:42:23+00:00",
   "window": {
    "from": "2026-12-24T00:42:23+00:00",
    "to": "2026-12-25T00:42:23+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612250042"
   },
   "summary": "רוסיה ואוקראינה נכנסו להפוגת אש זמנית ומוגבלת בת ארבעים ושמונה שעות לרגל חג המולד, בהמשך למתווה בתיווך אמריקאי הכולל שלוש הפוגות נפרדות. לצד החזקת ההפוגה במרבית הגזרות, נרשמו האשמות הדדיות על תקריות ירי מקומיות ופגיעה בתשתיות אזרחיות. במקביל דחה הקרמלין את הצעת קייב ומנהיגי אירופה להאריך את הנצור הרציף של האש לפרק זמן של שבועיים תמימים.",
   "fronts": [
    {
     "name": "ציר גורלובקה / דונצק",
     "status": "לחימה בעצימות נמוכה וטענות על הפרת הפסקת האש המקומית"
    },
    {
     "name": "ציר קרמטורסק",
     "status": "הפגזות לעבר מתקני אנרגיה ופגיעה באספקת החשמל"
    },
    {
     "name": "ציר סומי",
     "status": "שקט מתוח בעקבות כניסת הפסקת האש לתוקף"
    },
    {
     "name": "עורף אוקראינה וקייב",
     "status": "פגיעות קשות בתשתיות אנרגיה ובמבנים מתקיפות טילים וכטב\"מים שהתרחשו לפני הפסקת האש"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12250042-01",
     "title": "כניסת הפסקת אש זמנית לתוקף והאשמות הדדיות על הפרות",
     "summary": "הפסקת אש בת ארבעים ושמונה שעות נכנסה לתוקף לקראת חג המולד, אך שני הצדדים דיווחו על הפרות מקומיות בירי ארטילרי ופגיעה בתשתיות.",
     "axis": "הפסקת אש חגיגית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T21:01:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-24T02:24:07+00:00",
     "last_update_at": "2026-12-24T19:34:56+00:00",
     "what_is_not_verified": "היקף ההפרות המדויק ומידת השמירה הכוללת על השקט בשטח.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/24/if-russia-and-ukraine-can-stop-fighting-for-three-holidays-why-not-for-good-a-viral-war-outage-schedule-mocks-their-on-again-off-again-truces",
       "published_at": "2026-12-24T19:34:56+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/24/8069344/",
       "published_at": "2026-12-24T17:02:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/live/2026/dec/24/europe-ukraine-russia-christmas-ceasefire-zelenskyy-putin-latest-news-updates",
       "published_at": "2026-12-24T14:06:53+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/trumps-christmas-ceasefire-faces-1st-day-violations-as-ukraine-reports-russian-attacks/",
       "published_at": "2026-12-24T13:59:03+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/24/zelenskyy-calls-for-two-week-christmas-ceasfire-between-ukraine-and-russia",
       "published_at": "2026-12-24T13:52:43+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/24/ukraine-war-briefing-russian-strikes-condemned-as-christmas-truce-takes-effect",
       "published_at": "2026-12-24T02:24:07+00:00"
      }
     ],
     "places": [
      {
       "name": "קרמטורסק, אוקראינה",
       "lat": 48.7389,
       "lon": 37.5844
      },
      {
       "name": "גורלובקה, אוקראינה",
       "lat": 48.3059,
       "lon": 38.0028
      }
     ]
    },
    {
     "id": "UKRAINE-12250042-02",
     "title": "דחיית הקרמלין את ההצעה להארכת הפסקת האש לשבועיים",
     "summary": "נשיא אוקראינה ומנהיגים באירופה הציעו להאריך את הפסקת האש ברציפות עד ינואר, אך ממשלת רוסיה הודיעה כי היא דבקה רק בשלושת המועדים שהוסכמו מראש.",
     "axis": "משא ומתן ומגעים מדיניים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T12:31:05+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T12:31:05+00:00",
     "last_update_at": "2026-12-24T14:15:54+00:00",
     "what_is_not_verified": "האם יתקיימו מגעים נוספים לשינוי ההסכם לקראת החגים הבאים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/videos/c9e88dn0m567o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-24T14:15:54+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50694",
       "published_at": "2026-12-24T12:31:05+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12250042-03",
     "title": "מגבלות חברת ספייס-אקס על שירותי סטארלינק באוקראינה",
     "summary": "חברת ספייס-אקס מסרה כי הגבילה את מהירות החיבור של שירות הלוויינים באוקראינה בשל שימוש לא מורשה שנעשה בו לצורכי הפעלת כטב\"מים צבאיים.",
     "axis": "סיוע טכנולוגי וצבאי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T05:02:56+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-24T05:02:56+00:00",
     "last_update_at": "2026-12-24T23:45:35+00:00",
     "what_is_not_verified": "מידת ההשפעה המדויקת של האטת הרשת על הפעילות הצבאית בשטח.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_90ba3f0604fc41b8",
       "url": "https://tass.com/world/2240937",
       "published_at": "2026-12-24T23:45:35+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_90ba3f0604fc41b8",
       "url": "https://www.bbc.co.uk/news/articles/cxyvv777r1rdo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-24T12:52:12+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_90ba3f0604fc41b8",
       "url": "https://www.theguardian.com/science/2026/dec/23/spacex-starlink-ukraine-drone-use",
       "published_at": "2026-12-24T05:02:56+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12250042-04",
     "title": "החזרת גופות חללים בעסקה בין רוסיה לאוקראינה",
     "summary": "התבצעה החלפת גופות של אנשי צבא שנהרגו בקרבות, במסגרתה הוחזרו מאות גופות לוחמים לאוקראינה ועשרות גופות הועברו לרוסיה.",
     "axis": "נושאים הומניטריים וחילופי נפגעים",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T14:06:53+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T14:06:53+00:00",
     "last_update_at": "2026-12-24T14:06:53+00:00",
     "what_is_not_verified": "זהות החללים ונסיבות נפילתם המדויקות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/live/2026/dec/24/europe-ukraine-russia-christmas-ceasefire-zelenskyy-putin-latest-news-updates",
       "published_at": "2026-12-24T14:06:53+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12250042-05",
     "title": "אספקת קטרים משופצים למערך הרכבות באוקראינה",
     "summary": "חברת הרכבות הממשלתית של אוקראינה קיבלה שני קטרים ששופצו במימון קרן התמיכה בתחבורה למדינה.",
     "axis": "סיוע אזרחי ותשתיות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T23:31:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T23:31:00+00:00",
     "last_update_at": "2026-12-24T23:31:00+00:00",
     "what_is_not_verified": "מועד הכנסת הקטרים לפעילות מבצעית מלאה ברשת המסילות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-vidbudova/4198491-ukraine-receives-first-locomotives-bought-through-transport-support-fund.html",
       "published_at": "2026-12-24T23:31:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12250042-06",
     "title": "מטחי תקיפה נרחבים של רוסיה על תשתיות אנרגיה טרם תחילת הפוגת האש",
     "summary": "ערב כניסת הפסקת האש לתוקף תקף צבא רוסיה מטרות שונות ברחבי אוקראינה באמצעות טילים וכטב\"מים, דבר שגרם לעשרות נפגעים ולניתוקי חשמל נרחבים.",
     "axis": "תקיפות ופגיעה בעורף",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T02:24:07+00:00",
     "last_update_at": "2026-12-24T19:34:56+00:00",
     "what_is_not_verified": "המספר הסופי והמדויק של האבדות והיקף הנזק המלא לרשת החשמל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/24/if-russia-and-ukraine-can-stop-fighting-for-three-holidays-why-not-for-good-a-viral-war-outage-schedule-mocks-their-on-again-off-again-truces",
       "published_at": "2026-12-24T19:34:56+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-attacks-kill-14-injure-93-across-ukraine-over-past-day-leaving-thousands-without-power-on-christmas-eve/",
       "published_at": "2026-12-24T11:33:36+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/24/ukraine-war-briefing-russian-strikes-condemned-as-christmas-truce-takes-effect",
       "published_at": "2026-12-24T02:24:07+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      }
     ]
    }
   ],
   "not_verified": [
    "מספר ההפרות המדויק של הפסקת האש שיוחס לכל צד",
    "הטענה בדבר חדירת חוליית חבלה אוקראינית לוולגוגרד",
    "מספר הנפגעים הכולל בתקיפות האוויריות שנערכו ערב הפסקת האש"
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
     "value": 1.0695,
     "unit": "USD",
     "change_pct": 0.16,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "קיום הפסקות האש רק במועדים המוגדרים שנקבעו מראש ללא הארכות נוספות",
      "תגובה לכל הפרה צבאית מן הצד השני"
     ],
     "inferred": [
      "המשך הפעלת לחץ כבד על רשת האנרגיה האוקראינית לערעור העורף",
      "שימור חופש הפעולה ההתקפי בין מועדי ההפוגות"
     ],
     "forecast": [
      "חידוש התקיפות הנרחבות עם תום ארבעים ושמונה השעות של ההפוגה הנוכחית"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "הארכת הפסקת האש באופן רציף למשך שבועיים שלמים עד לאחר החגים",
      "הגנה על התשתיות האזרחיות והשבת גופות החללים"
     ],
     "inferred": [
      "ניצול הפוגת האש לצורך התארגנות מחדש ושיקום מתקני אספקת האנרגיה",
      "הפעלת לחץ בינלאומי על מוסקבה לקבלת הפסקת אש ארוכה יותר"
     ],
     "forecast": [
      "המשך תלונות על הפרות רוסיות והיערכות לבלימת תקיפות נוספות בתום החג"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cxyvv777r1rdo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-25T00:42:23+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/24/ukraine-war-briefing-russian-strikes-condemned-as-christmas-truce-takes-effect",
     "accessed_at": "2026-12-25T00:42:23+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/russian-attacks-kill-14-injure-93-across-ukraine-over-past-day-leaving-thousands-without-power-on-christmas-eve/",
     "accessed_at": "2026-12-25T00:42:23+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/feature/2026/12/24/if-russia-and-ukraine-can-stop-fighting-for-three-holidays-why-not-for-good-a-viral-war-outage-schedule-mocks-their-on-again-off-again-truces",
     "accessed_at": "2026-12-25T00:42:23+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/24/8069344/",
     "accessed_at": "2026-12-25T00:42:23+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2240937",
     "accessed_at": "2026-12-25T00:42:23+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50694",
     "accessed_at": "2026-12-25T00:42:23+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-vidbudova/4198491-ukraine-receives-first-locomotives-bought-through-transport-support-fund.html",
     "accessed_at": "2026-12-25T00:42:23+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-24T06:52:41+00:00",
  "changes": {
   "UKRAINE-12250042-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "כניסת הפסקת האש לתוקף",
    "score": 0.65
   },
   "UKRAINE-12250042-02": {
    "kind": "new"
   },
   "UKRAINE-12250042-03": {
    "kind": "new"
   },
   "UKRAINE-12250042-04": {
    "kind": "new"
   },
   "UKRAINE-12250042-05": {
    "kind": "new"
   },
   "UKRAINE-12250042-06": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפות נרחבות של רוסיה טרם הפסקת האש",
    "score": 1.0
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-25T0048__north-202612250048.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-25T00:48:31+00:00",
   "window": {
    "from": "2026-12-24T00:48:31+00:00",
    "to": "2026-12-25T00:48:31+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612250048"
   },
   "summary": "הגזרה הצפונית מאופיינת במתיחות פנימית גוברת בלבנון לצד פעילות ביטחונית ישראלית ממוקדת ותסיסה ביטחונית בסוריה. בלבנון מתמודדת הממשלה עם לחץ ומחאות רחוב של ארגון חיזבאללה, במקביל לחילופי מהלומות ותקיפות אוויריות בדרום המדינה. בסוריה, הממשל החדש של אחמד א-שרע מנסה לייצב את סמכותו המדינתית תוך התמודדות עם פיגועי תופת בדמשק, שיקום צבאי והברחות נשק לעבר הגבול הישראלי.",
   "fronts": [
    {
     "name": "דרום לבנון",
     "status": "תקיפות אוויריות ישראליות ופיצוצי מטענים בסמוך לכפרים כגון נבטיה, כפר תבנית וזיבקין."
    },
    {
     "name": "פנים לבנון",
     "status": "משבר שלטוני והפגנות חסימת צירים מצד חיזבאללה נגד איסור פעילותו הצבאית, שהושעו זמנית לחג המולד."
    },
    {
     "name": "דמשק וסוריה הפנימית",
     "status": "אי-יציבות ביטחונית הכוללת פיגועי תופת כדוגמת פיצוץ המונית במזה שמונים ושש, לצד צעדים משפטיים ומשפטי מעבר."
    },
    {
     "name": "גבול ישראל - סוריה",
     "status": "ניסיונות הברחת אמצעי לחימה וחשש בישראל מבניית כוח צבאי סורי סדיר מחודש."
    }
   ],
   "events": [
    {
     "id": "NORTH-12250048-01",
     "title": "פיצוץ מונית באמצעות מטען חבלה בשכונת מזה בדמשק",
     "summary": "פיצוץ מכונית תופת במונית בשכונת מזה שמונהים ושש בבירת סוריה גרם למותם של שלושה בני אדם ולפציעת שבעה נוספים.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T15:45:33+00:00",
     "last_update_at": "2026-12-24T19:28:18+00:00",
     "what_is_not_verified": "זהות המבצעים או הגורם האחראי להפעלת המטען לא אומתו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/24/three-killed-several-injured-in-damascus-taxi-explosion?traffic_source=rss",
       "published_at": "2026-12-24T19:28:18+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-arabia-condemns-deadly-explosion-damascus",
       "published_at": "2026-12-24T19:10:36+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50700",
       "published_at": "2026-12-24T17:05:35+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/three-killed-after-car-explodes-syrian-capital-damascus",
       "published_at": "2026-12-24T16:31:50+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/167152/",
       "published_at": "2026-12-24T15:45:33+00:00"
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
     "id": "NORTH-12250048-02",
     "title": "השעיה זמנית של הפגנות חיזבאללה בלבנון לרגל חג המולד",
     "summary": "ארגון חיזבאללה השעה את פעולות המחאה וחסימות הכבישים שניהל נגד החלטות ממשלת לבנון למשך יומיים לרגל חג המולד, תוך כוונה לחדשן בהמשך.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T09:46:27+00:00",
     "last_update_at": "2026-12-24T18:38:02+00:00",
     "what_is_not_verified": "האחראים להצתת עץ חג המולד במרכז ביירות אינם מאומתים וחיזבאללה הכחיש מעורבות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/24/hezbollah-pauses-protests-for-christmas-as-lebanons-pm-condemns-rioters?traffic_source=rss",
       "published_at": "2026-12-24T18:38:02+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/hezbollah-suspends-lebanon-protests-christmas-holiday",
       "published_at": "2026-12-24T15:35:33+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-suspends-lebanon-protests-christmas-holiday",
       "published_at": "2026-12-24T09:46:27+00:00"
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
     "id": "NORTH-12250048-03",
     "title": "תקיפות אוויריות ישראליות באזור נבטיה בדרום לבנון",
     "summary": "מטוסי קרב ישראליים ביצעו סדרת גיחות תקיפה באזורי נבטיה אל-פוקא וכפר תבנית שבדרום לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T08:31:23+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T08:31:23+00:00",
     "last_update_at": "2026-12-24T08:31:23+00:00",
     "what_is_not_verified": "תוצאות התקיפות ונפגעים לא צוינו ולא אומתו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135816",
       "published_at": "2026-12-24T08:31:23+00:00"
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
       "lat": 33.35,
       "lon": 35.5111
      }
     ]
    },
    {
     "id": "NORTH-12250048-04",
     "title": "פיצוץ מטען חבלה בפאתי זיבקין בדרום לבנון",
     "summary": "מטען נפץ יוחס לישראל והתפוצץ בפאתי העיירה זיבקין שבדרום לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T12:58:41+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T12:58:41+00:00",
     "last_update_at": "2026-12-24T12:58:41+00:00",
     "what_is_not_verified": "השתייכות המטען לצד הישראלי ונסיבות הנחתו לא אומתו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_5c40bd4c6e33d35c",
       "url": "https://english.almanar.com.lb/article/167047/",
       "published_at": "2026-12-24T12:58:41+00:00"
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
     "id": "NORTH-12250048-05",
     "title": "סיום העברת שישים וארבעה אסירים מלבנון לסוריה",
     "summary": "סוריה השלימה את הליכי קבלתם של שישים וארבעה אסירים שהועברו משטח לבנון בתיאום בין הרשויות בשתי המדינות.",
     "axis": "סוריה - לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T22:05:39+00:00",
     "last_update_at": "2026-12-24T22:05:39+00:00",
     "what_is_not_verified": "זהות האסירים והעבירות שבגינן הוחזקו אינן מפורטות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/syria-completes-transfer-procedures-for-64-prisoners-from-lebanon/4170502",
       "published_at": "2026-12-24T22:05:39+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12250048-06",
     "title": "הגשת כתב אישום בגין הברחת נשק מסוריה לישראל",
     "summary": "פרקליטות מחוז חיפה הגישה כתב אישום נגד אזרח סורי מהכפר חדר המואשם בהברחת אמצעי לחימה מסוריה לישראל באמצעות איש קבע בצהל.",
     "axis": "ישראל - סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T10:11:33+00:00",
     "last_update_at": "2026-12-24T10:11:33+00:00",
     "what_is_not_verified": "פרטי רשת ההברחה המלאה והיקף הנשק המדויק אינם מפורטים במלואם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383967594",
       "published_at": "2026-12-24T10:11:33+00:00"
      }
     ],
     "places": [
      {
       "name": "חדר, סוריה",
       "lat": 35.9644,
       "lon": 37.0424
      },
      {
       "name": "חיפה, ישראל",
       "lat": 32.8191,
       "lon": 34.9984
      }
     ]
    },
    {
     "id": "NORTH-12250048-07",
     "title": "גזר דין מוות למפקד לשעבר של כלא צידנאיא בסוריה",
     "summary": "בית דין פלילי בדמשק גזר עונש מוות על אכרם סלום אל-עבדאללה, גנרל ומפקד המשטרה הצבאית לשעבר, בעוון עינויים והוצאות להורג של עצורים.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-24T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T14:59:02+00:00",
     "last_update_at": "2026-12-24T14:59:02+00:00",
     "what_is_not_verified": "מועד ביצוע גזר הדין",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/syrian-court-sentences-general-who-ran-sednaya-prison-death",
       "published_at": "2026-12-24T14:59:02+00:00"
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
     "id": "NORTH-12250048-08",
     "title": "פגישה מדינית בין שרי החוץ של סוריה ורוסיה במוסקבה",
     "summary": "שר החוץ הסורי קיים דיונים עם מקבילו הרוסי לחיזוק שיתוף הפעולה הכלכלי, המדיני והביטחוני בין המדינות.",
     "axis": "סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-23T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-24T18:20:48+00:00",
     "last_update_at": "2026-12-24T18:20:48+00:00",
     "what_is_not_verified": "פרטי ההסכמים המעשיים שגובשו בין הצדדים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50705",
       "published_at": "2026-12-24T18:20:48+00:00"
      }
     ],
     "places": [
      {
       "name": "מוסקבה, רוסיה",
       "lat": 55.7505,
       "lon": 37.6175
      }
     ]
    }
   ],
   "not_verified": [
    "זהות האחראים לפיצוץ מונית התופת בשכונת מזה שמונים ושש בדמשק.",
    "הגורמים שהציתו את עץ חג המולד במרכז ביירות.",
    "השתייכות מטען הנפץ שהתפוצץ סמוך לזיבקין שבדרום לבנון לישראל.",
    "הסיבה המדויקת לסטיית הפגז הישראלי שפגע בכוחות אונדוף בחרמון בשישה עשר בדצמבר.",
    "מידת המעורבות של הנהגת סוריה החדשה ברשתות הברחת אמל\"ח לדרום סוריה ולישראל."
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
     "value": 3.3028,
     "unit": "ILS",
     "change_pct": -0.18,
     "source_id": "src_ecb",
     "as_of": "2026-12-24T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חיזבאללה",
     "declared": [
      "להשעות את פעולות המחאה וההפגנות בלבנון למשך יומיים מתוך התחשבות בחג המולד של האזרחים.",
      "לדרוש מממשלת לבנון לבטל את ההחלטות האוסרות על פעילותו הצבאית ועל העמדה לדין של מבריחי נשק עבורו."
     ],
     "inferred": [
      "שימור חופש הפעולה הצבאי והברחות אמצעי לחימה תוך הפעלת לחץ אזרחי ועדתי על השלטון בביירות.",
      "מניעת הידרדרות מיידית למלחמת אזרחים כוללת מול הנוצרים והסונים על ידי מחוות טקטיות."
     ],
     "forecast": [
      "הארגון יחדש את חסימות הכבישים וההפגנות האלימות בביירות ומחוצה לה מיד עם תום חג המולד.",
      "המשך החיכוך הצבאי מול כוחות ישראליים במרחב דרום לבנון."
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "אכיפת מונופול המדינה על הנשק ואמצעי הלחימה.",
      "נקיטת יד קשה וצעדים משפטיים מחמירים נגד מפגינים אלימים ומבריחי נשק."
     ],
     "inferred": [
      "החלשת האחיזה הצבאית והפוליטית של חיזבאללה במדינה בסיוע גיבוי נוצרי וסוני.",
      "מניעת גרירת המדינה למלחמת אזרחים נוספת."
     ],
     "forecast": [
      "החרפת העימות הפוליטי והביטחוני מול חיזבאללה ככל שיימשכו ניסיונות האכיפה והמעצרים."
     ]
    },
    {
     "actor": "השלטון החדש בסוריה (אחמד א-שרע)",
     "declared": [
      "שיקום מוסדות המדינה והענקת סיוע כלכלי למשפחות הרוגי ופצועי המהפכה.",
      "קידום צדק מעברי והעמדה לדין של פושעי משטר אסד הקודם.",
      "הידוק הקשרים המדיניים והכלכליים עם הפדרציה הרוסית."
     ],
     "inferred": [
      "בנייה מחדש של צבא סדיר ומערכי הגנה שחוקים כדי לבסס ריבונות ולהתמודד עם איומים עתידיים.",
      "בלימת קבוצות אופוזיציה קיצוניות ונאמני משטר אסד המבצעים פיגועים בדמשק."
     ],
     "forecast": [
      "המשך התמודדות עם פיגועי טרור במרחב הבירה לצד מתיחות גוברת מול ישראל בנוגע לגבול הדרומי."
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הפגיעה בכוחות יוניפי\"ל ואונדו\"ף בחרמון נבעה משגיאה צבאית לא מכוונת של ירי ארטילרי."
     ],
     "inferred": [
      "סיכול התבססות של גורמי טרור ואיסוף מודיעין על בניית כוח סורי חדש מעבר לגבול.",
      "פגיעה בתשתיות תת-קרקעיות וביכולות צבאיות של חיזבאללה בדרום לבנון.",
      "מאבק ומניעת הברחות נשק מסוריה דרך הגבול הצפוני."
     ],
     "forecast": [
      "הגברת הדריכות בגבול סוריה מחשש לתרחישי פשיטה והמשך תקיפות מנע ממוקדות בדרום לבנון."
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/24/hezbollah-pauses-protests-for-christmas-as-lebanons-pm-condemns-rioters?traffic_source=rss",
     "accessed_at": "2026-12-25T00:48:31+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/167047/",
     "accessed_at": "2026-12-25T00:48:31+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-suspends-lebanon-protests-christmas-holiday",
     "accessed_at": "2026-12-25T00:48:31+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/syria-completes-transfer-procedures-for-64-prisoners-from-lebanon/4170502",
     "accessed_at": "2026-12-25T00:48:31+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-arabia-condemns-deadly-explosion-damascus",
     "accessed_at": "2026-12-25T00:48:31+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/syrian-court-sentences-general-who-ran-sednaya-prison-death",
     "accessed_at": "2026-12-25T00:48:31+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135816",
     "accessed_at": "2026-12-25T00:48:31+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50705",
     "accessed_at": "2026-12-25T00:48:31+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383967594",
     "accessed_at": "2026-12-25T00:48:31+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-24T06:54:35+00:00",
  "changes": {
   "NORTH-12250048-01": {
    "kind": "new"
   },
   "NORTH-12250048-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הסלמת מחאות חיזבאללה בלבנון",
    "score": 0.817
   },
   "NORTH-12250048-03": {
    "kind": "new"
   },
   "NORTH-12250048-04": {
    "kind": "new"
   },
   "NORTH-12250048-05": {
    "kind": "new"
   },
   "NORTH-12250048-06": {
    "kind": "new"
   },
   "NORTH-12250048-07": {
    "kind": "new"
   },
   "NORTH-12250048-08": {
    "kind": "new"
   }
  }
 }
};
