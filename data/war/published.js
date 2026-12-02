/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-02T1902__yemen-202612021902.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-02T19:02:52+00:00",
   "window": {
    "from": "2026-12-01T19:02:52+00:00",
    "to": "2026-12-02T19:02:52+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612021902"
   },
   "summary": "הלחימה בתימן מחריפה עם עימותים קרקעיים בין כוחות הממשלה לחות'ים במאריב, לצד תקיפות אוויריות ושיגורי טילים וכטב\"מים מצד החות'ים לעבר דרום סעודיה ופעילות צבאית במרחב האווירי של סעדה. במקביל, נשמרת מתיחות חמורה סביב השליטה במצר באב אל-מנדב ונתיבי השיט, תוך פגיעה מתמשכת בכלי שיט באזור.",
   "fronts": [
    {
     "name": "חזית מאריב ופנים תימן",
     "status": "פעיל ומתחדש"
    },
    {
     "name": "חזית דרום סעודיה",
     "status": "פעיל עם יירוטי טילים וכטב\"מים"
    },
    {
     "name": "מרחב הים האדום ובאב אל-מנדב",
     "status": "פעיל ומאוים"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12021902-01",
     "title": "השמדת נכסים צבאיים של החות'ים במאריב",
     "summary": "כוחות ממשלת תימן דיווחו על השמדת נכסים צבאיים מרכזיים של החות'ים בחלק הצפוני של מחוז מאריב.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T07:31:12+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T07:31:12+00:00",
     "last_update_at": "2026-12-02T18:22:28+00:00",
     "what_is_not_verified": "היקף הנזק והתוצאות המדויקות לא מאומתים ממקור בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_government_forces",
       "url": "https://www.newarab.com/news/tankers-attacked-gulf-us-iran-talks-uncertain",
       "published_at": "2026-12-02T18:22:28+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_government_forces",
       "url": "https://www.newarab.com/news/us-iran-talks-uncertain-yemen-war-intensifies",
       "published_at": "2026-12-02T07:31:12+00:00"
      }
     ],
     "places": [
      {
       "name": "מאריב, תימן",
       "lat": 15.4579,
       "lon": 45.323
      }
     ]
    },
    {
     "id": "YEMEN-12021902-02",
     "title": "הפלת כטב\"ם ישראלי מעל סעדה",
     "summary": "החות'ים טענו שהפילו כטב\"ם סיור ישראלי מסוג אורביטר מעל מחוז סעדה בתימן באמצעות נשק מתאים.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T07:31:12+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T07:31:12+00:00",
     "last_update_at": "2026-12-02T18:22:28+00:00",
     "what_is_not_verified": "זהות הכלי והפעלתו אינם מאומתים ממקור ראשוני ישראלי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_houthis",
       "url": "https://www.newarab.com/news/tankers-attacked-gulf-us-iran-talks-uncertain",
       "published_at": "2026-12-02T18:22:28+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_houthis",
       "url": "https://t.me/alexmehacarmel/50099",
       "published_at": "2026-12-02T17:39:47+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_houthis",
       "url": "https://t.me/abualiexpress/134642",
       "published_at": "2026-12-02T15:40:50+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_houthis",
       "url": "https://www.newarab.com/news/us-iran-talks-uncertain-yemen-war-intensifies",
       "published_at": "2026-12-02T07:31:12+00:00"
      }
     ],
     "places": [
      {
       "name": "סעדה, תימן",
       "lat": 16.9409,
       "lon": 43.763
      }
     ]
    },
    {
     "id": "YEMEN-12021902-03",
     "title": "יירוט טילים וכטב\"מים לעבר ג'זאן ודרום סעודיה",
     "summary": "הקואליציה בהובלת סעודיה הודיעה על יירוט והשמדת טילים בלסטיסטיים וכטב\"מים שכוונו לעבר מחוז ג'זאן ואזורים בדרום סעודיה.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T15:42:29+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T15:42:29+00:00",
     "last_update_at": "2026-12-02T16:17:58+00:00",
     "what_is_not_verified": "פרטים מלאים על מספר הנפגעים או הנזק הקרקעי לא צוינו במלואם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/156976",
       "published_at": "2026-12-02T16:17:58+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-houthi-missile-targeting-jazan",
       "published_at": "2026-12-02T15:54:43+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/sirens-sound-southern-saudi-arabia",
       "published_at": "2026-12-02T15:42:29+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'זאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      },
      {
       "name": "ח'מיס מושאיט, סעודיה",
       "lat": 18.3,
       "lon": 42.7333
      }
     ]
    },
    {
     "id": "YEMEN-12021902-04",
     "title": "תקיפת מכליות במפרץ",
     "summary": "הצג הפיקוח הימי של בריטניה דיווח על פגיעה במכלית גז טבעי נוזלי על ידי קליע לא ידוע.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T18:22:28+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T18:22:28+00:00",
     "last_update_at": "2026-12-02T18:22:28+00:00",
     "what_is_not_verified": "זהות הגורם ששיגר את הקליע אינה מאומתת בטקסט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_uk_s_maritime_monitor",
       "url": "https://www.newarab.com/news/tankers-attacked-gulf-us-iran-talks-uncertain",
       "published_at": "2026-12-02T18:22:28+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "{'string': 'זהות הקליע שפגע במכלית הגז במפרץ'}",
    "{'string': 'טענת החות\\'ים בדבר הפלת כטב\"ם ישראלי מסוג אורביטר'}"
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
     "value": 3.2645,
     "unit": "ILS",
     "change_pct": 0.65,
     "source_id": "src_ecb",
     "as_of": "2026-12-02T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "הפלת כלי טיס ישראליים המבצעים פעילות עוינת",
      "תקיפת יעדים בסעודיה"
     ],
     "inferred": [
      "הרחבת השליטה הטריטוריאלית בתימן על חשבון הממשלה",
      "שיבוש התנועה הימית בנתיבי השיט באזור באב אל-מנדב"
     ],
     "forecast": [
      "המשך שיגורים לעבר סעודיה ויעדים ימיים",
      "התנגדות עזה לכל הסדר מדיני שאינו לטובתם"
     ]
    },
    {
     "actor": "ממשלת תימן והקואליציה בהובלת סעודיה",
     "declared": [
      "הגנה על שטחי הממלכה ויירוט איומים אוויריים",
      "קריאה לקהילה הבינלאומית לסווג את החות'ים כארגון טרור"
     ],
     "inferred": [
      "ניסיון לבלום את התקדמות החות'ים בקרקע ובמרחבים האסטרטגיים",
      "חיזוק קשרים ביטחוניים עם שותפים בינלאומיים כמו בריטניה"
     ],
     "forecast": [
      "המשך פעולות צבאיות לבלימת החות'ים במאריב ובאזורים נוספים",
      "חיפוש בריתות אזוריות חלופיות לאבטחת נתיבי המסחר"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/sirens-sound-southern-saudi-arabia",
     "accessed_at": "2026-12-02T19:02:52+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/tankers-attacked-gulf-us-iran-talks-uncertain",
     "accessed_at": "2026-12-02T19:02:52+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/156976",
     "accessed_at": "2026-12-02T19:02:52+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134642",
     "accessed_at": "2026-12-02T19:02:52+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50099",
     "accessed_at": "2026-12-02T19:02:52+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-02T00:48:57+00:00",
  "changes": {
   "YEMEN-12021902-01": {
    "kind": "new"
   },
   "YEMEN-12021902-02": {
    "kind": "new"
   },
   "YEMEN-12021902-03": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "יירוט טילים בגאזאן",
    "score": 0.817
   },
   "YEMEN-12021902-04": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-02T0040__iran-202612020040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-02T00:40:27+00:00",
   "window": {
    "from": "2026-12-01T00:40:27+00:00",
    "to": "2026-12-02T00:40:27+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "iran-202612020040"
   },
   "summary": "הזירה מאופיינת במתיחות גוברת סביב תוכנית הגרעין האיראנית, מצור ימי אמריקאי ואיומים הדדיים על חופש השיט במפרץ הפרסי. ישראל נערכת לאפשרות של תקיפה עצמאית נגד מתקנים באיראן על רקע הסתייגות אמריקאית זמנית, בזמן שוושינגטון מהדקת סנקציות כלכליות ותעופה. במקביל, שלוחיה של איראן בלבנון ובתימן ממשיכים בפעילות צבאית ובעימותים מקומיים.",
   "fronts": [
    {
     "name": "ישראל וארה\"ב מול איראן",
     "status": "מתיחות גבוהה ואיומים הדדיים לקראת תקיפה אפשרית"
    },
    {
     "name": "חזית המפרץ והורמוז",
     "status": "חיכוך ימי מתמשך ומצור כלכלי"
    },
    {
     "name": "חזית השלוחים (לבנון ותימן)",
     "status": "עימותים פנימיים ופעילות צבאית של המיליציות"
    }
   ],
   "events": [
    {
     "id": "IRAN-12020040-01",
     "title": "חתימת הסכם הגנה בין סעודיה לקטר",
     "summary": "ערב הסעודית וקטר חתמו על הסכם הגנה במטרה לחזק את התיאום המשותף נוכח המתיחות האזורית המוגברת.",
     "axis": "הציר האזורי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T00:00:00+00:00",
     "last_update_at": "2026-12-02T00:00:00+00:00",
     "what_is_not_verified": "פרטים נוספים מעבר לחתימה עצמה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_src_aljazeera",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/2/iran-war-live-saudi-arabia-qatar-sign-defence-pact-for-joint-coordination?traffic_source=rss",
       "published_at": "2026-12-02T00:00:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-02",
     "title": "עימותים והפגנות בביירות בעקבות העברת תיק חומרי נפץ לבית משפט",
     "summary": "תומכי חיזבאללה הפגינו וחסמו צירים בביירות לאחר שממשלת לבנון העבירה תפיסת חומרי נפץ של הארגון לידי גוף משפטי מיוחד, ואירוע דרסות הביא למות חייל צבא לבנון.",
     "axis": "חזית לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T19:46:31+00:00",
     "last_update_at": "2026-12-01T23:42:21+00:00",
     "what_is_not_verified": "היקף הנזק המדויק והשלכות ארוכות הטווח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "fh_81f3c4deeefb1e8e",
       "url": "https://www.france24.com/en/middle-east/20261201-lebanon-hezbollah-explosives-beirut-protests",
       "published_at": "2026-12-01T23:42:21+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_81f3c4deeefb1e8e",
       "url": "https://www.al-monitor.com/originals/2026/12/lebanese-soldier-dies-after-vehicle-runs-him-over-airport-road",
       "published_at": "2026-12-01T19:46:31+00:00"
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
     "id": "IRAN-12020040-03",
     "title": "עצירת מכלית נפט המובילה נפט איראני בים התיכון או הערבי",
     "summary": "האיחוד האירופי ביצע השתלטות על מכלית שהובילה נפט איראני, רוסי וונצואלני.",
     "axis": "המצור והסנקציות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T23:14:53+00:00",
     "last_update_at": "2026-12-01T23:14:53+00:00",
     "what_is_not_verified": "זהות המכלית המלאה והמיקום המדויק בים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_src_iranintl",
       "url": "https://www.iranintl.com/en/202612014990",
       "published_at": "2026-12-01T23:14:53+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-04",
     "title": "הצהרת טראמפ על אישור מכירת מטוסים ווויתור על מערכות S-400 לטורקיה",
     "summary": "נשיא ארצות הברית הודיע כי טורקיה הסכימה להיפטר ממערכות ההגנה הרוסיות S-400 כדי שתוכל לרכוש מטוסי F-35.",
     "axis": "ארה\"ב וטורקיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T22:40:49+00:00",
     "last_update_at": "2026-12-01T23:03:52+00:00",
     "what_is_not_verified": "מועד הביצוע בפועל של העברת המערכות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_fdd",
       "source_root_id": "or_src_fdd",
       "url": "https://www.fdd.org/analysis/dont-let-turkey-shift-its-s-400-problem-to-saudi-arabia/",
       "published_at": "2026-12-01T23:03:52+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_src_fdd",
       "url": "https://www.middleeasteye.net/news/trump-sell-f-35-jets-turkey-after-it-agreed-give-s-400",
       "published_at": "2026-12-01T22:40:49+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-05",
     "title": "פגיעה בעשרות כלי שיט במצר הורמוז",
     "summary": "גורמים איראניים דיווחו כי לפחות שלושים כלי שיט נפגעו ממטענים או תקיפות במצר הורמוז בנובמבר, במסגרת מאבק שליטה במים.",
     "axis": "המפרץ והורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T22:05:21+00:00",
     "last_update_at": "2026-12-01T22:05:21+00:00",
     "what_is_not_verified": "האם הפגיעות נגרמו ממוקשים ימיים או מכטב\"מים וטילים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_src_mee",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/mines-or-missiles-whats-behind-dozens-vessels-being-hit-strait-hormuz",
       "published_at": "2026-12-01T22:05:21+00:00"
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
     "id": "IRAN-12020040-06",
     "title": "חידוש חלקי של פעילות בבית זיקוק באבו דאבי לאחר תקיפה איראנית",
     "summary": "חברת האלומיניום האמירית חידשה כ-75 אחוזים מהפעילות בבית הזיקוק אל טווילה בעקבות פגיעה איראנית קודמת בחודש מרץ.",
     "axis": "המפרץ והורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-03-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T21:00:23+00:00",
     "last_update_at": "2026-12-01T21:00:23+00:00",
     "what_is_not_verified": "מועד החזרה המלאה לפעילות המתוכננת ב-2027",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_src_mee",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/emirates-global-aluminum-says-operations-mostly-restored-after-iranian",
       "published_at": "2026-12-01T21:00:23+00:00"
      }
     ],
     "places": [
      {
       "name": "אל טווילה, איחוד האמירויות",
       "lat": 24.7358,
       "lon": 54.6852
      }
     ]
    },
    {
     "id": "IRAN-12020040-07",
     "title": "שיחה בין דונלד טראמפ לגדי איזנקוט",
     "summary": "נשיא ארצות הברית דונלד טראמפ קיין שיחה בטוחה ובונה עם גדי איזנקוט וציין כי עמדותיהם סביב סוגיית איראן דומות.",
     "axis": "ישראל וארה\"ב מול איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T14:13:40+00:00",
     "last_update_at": "2026-12-01T21:28:47+00:00",
     "what_is_not_verified": "פרטי ההסכמות המדיניות המלאות מאחורי הקלעים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_src_mee",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-says-he-and-eisenkot-have-same-views-iran",
       "published_at": "2026-12-01T21:28:47+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_src_mee",
       "url": "https://www.iranintl.com/en/202612013821",
       "published_at": "2026-12-01T18:07:31+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_src_mee",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/21975772",
       "published_at": "2026-12-01T16:48:58+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_src_mee",
       "url": "https://t.me/abualiexpress/134569",
       "published_at": "2026-12-01T16:45:27+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_src_mee",
       "url": "https://www.ynet.co.il/news/article/s1m5hih17x",
       "published_at": "2026-12-01T14:13:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-08",
     "title": "הפחתת הזרמת החשמל בטהראן בשל משבר אנרגיה",
     "summary": "רשויות איראן הפחיתו את אספקת החשמל בעיר הבירה על רקע העמקת משבר הכלכלה והאנרגיה.",
     "axis": "הפנים באיראן והכלכלה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T20:37:52+00:00",
     "last_update_at": "2026-12-01T20:37:52+00:00",
     "what_is_not_verified": "היקף ההשפעה המדויק על האוכלוסייה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_src_almonitor",
       "url": "https://www.al-monitor.com/originals/2026/12/iran-cuts-power-tehran-energy-crisis-deepens-what-know",
       "published_at": "2026-12-01T20:37:52+00:00"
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
     "id": "IRAN-12020040-09",
     "title": "איומי יו\"ר הפרלמנט האיראני קאליבף בנוגע למצור הימי",
     "summary": "יו\"ר הפרלמנט האיראני מחמד קאליבף הצהיר כי אם איראן לא תוכל לייצא נפט מהמפרץ הפרסי, איש לא יוכל לייצא, וכי איראן תגיב למצור.",
     "axis": "המצור והסנקציות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T16:04:50+00:00",
     "last_update_at": "2026-12-01T19:16:43+00:00",
     "what_is_not_verified": "טיב האמצעים שבהם תנקוט איראן לפריצת המצור",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_src_tg_abualiexpress",
       "url": "https://t.me/abualiexpress/134579",
       "published_at": "2026-12-01T19:16:43+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_src_tg_abualiexpress",
       "url": "https://www.iranintl.com/en/202612014215",
       "published_at": "2026-12-01T17:44:39+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_src_tg_abualiexpress",
       "url": "https://en.irna.ir/news/86338047/Enemy-must-pay-higher-costs-for-naval-blockade-Ghalibaf",
       "published_at": "2026-12-01T16:04:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-10",
     "title": "החמרת סנקציות והשבתת חברות תעופה איראניות בטורקיה",
     "summary": "הרשויות בטורקיה ביטלו היתרי טיסה לחלק מחברות התעופה האיראניות ונסגרה חברת קרקע ששימשה אותן בעקבות לחץ אמריקאי.",
     "axis": "המצור והסנקציות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T18:45:09+00:00",
     "last_update_at": "2026-12-01T18:45:09+00:00",
     "what_is_not_verified": "האם יוקמו חברות חלופיות עוקפות סנקציות בהצלחה מלאה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_fdd",
       "source_root_id": "or_src_fdd",
       "url": "https://www.fdd.org/analysis/policy-briefs/u-s-sanctions-disrupt-iranian-flights-into-turkey-but-enforcement-gaps-remain/",
       "published_at": "2026-12-01T18:45:09+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-11",
     "title": "תקיפה טילים של החות'ים על חיילים תימנים סמוך לגבול סעודיה",
     "summary": "מתקפת טילים של המורדים החות'ים הגיעה אל כוחות צבא תימן בקרבת גבול סעודיה וגרמה לנפגעים רבים.",
     "axis": "השלוחים (חות'ים)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-01T16:02:10+00:00",
     "last_update_at": "2026-12-01T16:02:10+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_src_france24",
       "url": "https://www.france24.com/en/middle-east/20261201-houthi-rebels-kill-60-yemeni-soldiers-in-missile-attack-near-saudi-border",
       "published_at": "2026-12-01T16:02:10+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12020040-12",
     "title": "דיווחים על היערכות ישראלית לתקיפה באיראן ובלימתה על ידי ארה\"ב",
     "summary": "פורסם כי ראש ממשלת ישראל וידא את מוכנות הכוחות לתקיפה אפשרית במתקני גרעין, אנרגיה ונשק כימי באיראן, אך נתקל בהתנגדות מצד ממשל טראמפ שניסה להניאו מכך.",
     "axis": "ישראל וארה\"ב מול איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-30T23:07:34+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-11-30T23:07:34+00:00",
     "last_update_at": "2026-12-01T15:07:31+00:00",
     "what_is_not_verified": "האם התקבלה החלטה סופית על ביצוע התקיפה בפועל",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_src_israelhayom",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/21973478",
       "published_at": "2026-12-01T15:07:31+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_src_israelhayom",
       "url": "https://www.ynet.co.il/news/article/r1rt11ihjxx",
       "published_at": "2026-12-01T14:33:42+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_src_israelhayom",
       "url": "https://www.walla.co.il/news/military/383963987",
       "published_at": "2026-12-01T11:52:09+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_src_israelhayom",
       "url": "https://t.me/lelotsenzura/95182",
       "published_at": "2026-12-01T11:14:03+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_src_israelhayom",
       "url": "https://t.me/alexmehacarmel/50059",
       "published_at": "2026-11-30T23:07:34+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מועדים מדויקים של פעולות צבאיות מתוכננות מצד ישראל באיראן",
    "היקף הנזק המלא ממטענים או טילים במצר הורמוז"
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
     "value": 3.2435,
     "unit": "ILS",
     "change_pct": -2.04,
     "source_id": "src_ecb",
     "as_of": "2026-12-01T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "שבירת המצור הימי האמריקאי והמשך ייצוא נפט",
      "תגובה על פעולות עוינות במפרץ"
     ],
     "inferred": [
      "הפעלת לחץ על השווקים הכלכליים הגלובליים",
      "שימוש בשלוחים כדי להסיט את תשומת הלב מהלחץ הכלכלי הפנימי"
     ],
     "forecast": [
      "הגברת פעילות ימית התקפית במפרץ",
      "המשך ניסיונות לעקוף סנקציות כלכליות ותעופתיות"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "מניעת השגת נשק גרעיני מאיראן"
     ],
     "inferred": [
      "הכנת אופציית תקיפה צבאית עצמאית נגד מתקני אנרגיה וגרעין",
      "בחינת שיתוף פעולה מדיני עם הנהגות עתידיות אפשריות"
     ],
     "forecast": [
      "המשך הכוננות המבצעית לתקיפה",
      "תיאום או לחץ מול הממשל בארה\"ב"
     ]
    },
    {
     "actor": "ארה\"ב",
     "declared": [
      "הטלת מצצור ואכיפת סנקציות כלכליות נרחבות על איראן",
      "מניעת הגעה של נשק וציוד דו-שימושי למדינות המפרץ שיסכן טכנולוגיות מתקדמות"
     ],
     "inferred": [
      "מניעת הידרדרות למלחמה אזורית כוללת בטווח הקצר",
      "אכיפת בידוד מדיני וכלכלי על טהראן"
     ],
     "forecast": [
      "המשך לחץ כלכלי באמצעות מבצעים ימיים וסנקציות",
      "ריסון פעולות צבאיות ישראליות ישירות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/2/iran-war-live-saudi-arabia-qatar-sign-defence-pact-for-joint-coordination?traffic_source=rss",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/iran-cuts-power-tehran-energy-crisis-deepens-what-know",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_fdd",
     "url": "https://www.fdd.org/analysis/policy-briefs/u-s-sanctions-disrupt-iranian-flights-into-turkey-but-enforcement-gaps-remain/",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261201-houthi-rebels-kill-60-yemeni-soldiers-in-missile-attack-near-saudi-border",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612014215",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86338047/Enemy-must-pay-higher-costs-for-naval-blockade-Ghalibaf",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/21973478",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-says-he-and-eisenkot-have-same-views-iran",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134579",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50059",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95182",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383963987",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/r1rt11ihjxx",
     "accessed_at": "2026-12-02T00:40:27+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-01T11:40:29+00:00",
  "changes": {
   "IRAN-12020040-01": {
    "kind": "new"
   },
   "IRAN-12020040-02": {
    "kind": "new"
   },
   "IRAN-12020040-03": {
    "kind": "new"
   },
   "IRAN-12020040-04": {
    "kind": "new"
   },
   "IRAN-12020040-05": {
    "kind": "new"
   },
   "IRAN-12020040-06": {
    "kind": "new"
   },
   "IRAN-12020040-07": {
    "kind": "new"
   },
   "IRAN-12020040-08": {
    "kind": "new"
   },
   "IRAN-12020040-09": {
    "kind": "new"
   },
   "IRAN-12020040-10": {
    "kind": "new"
   },
   "IRAN-12020040-11": {
    "kind": "new"
   },
   "IRAN-12020040-12": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-02T1902__ukraine-202612021902.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-02T19:02:03+00:00",
   "window": {
    "from": "2026-12-01T19:02:03+00:00",
    "to": "2026-12-02T19:02:03+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "ukraine-202612021902"
   },
   "summary": "הלחימה בין רוסיה לאוקראינה נמשכת בעצימות גבוהה, כאשר רוסיה מנהלת גלי תקיפות נרחבים של כטב\"מים וטילים לעבר מרכז קייב וערים נוספות כמו חרקוב וזפוריז'יה, וגורמת לנפגעים רבים ולנזקים בתשתיות אזרחיות. מנגד, אוקראינה ממשיכה בתקיפות עומק נגד מתקני אנרגיה, דלק ותשתיות צבאיות בשטח רוסיה, במקביל לפיתוח אמצעי לחימה טכנולוגיים מתקדמים ולקבלת תמיכה דיפלומטית וכלכלית ממדינות המערב.",
   "fronts": [
    {
     "name": "חזית קייב",
     "status": "פעילה מאוד עם תקיפות אוויריות נרחבות של כטב\"מים ופגיעה במבנים אזרחיים ושגרירויות"
    },
    {
     "name": "חזית זפוריז'יה",
     "status": "פעילה עם לחץ רוסי גובר וביקורי מנהיגים בשטח"
    },
    {
     "name": "חזית חרקוב",
     "status": "פעילה עם פגיעות במוקדים אזרחיים ותחנות הסעה"
    },
    {
     "name": "חזית העומק (רוסיה - בלגורוד ואוסט-לוגה)",
     "status": "תקיפות אוקראיניות בלתי פוסקות על תשתיות אנרגיה, בתי זיקוק ונמלים"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12021902-01",
     "title": "מתקפות כטב\"מים רוסיות בקייב",
     "summary": "רוסיה ביצעה מתקפת כטב\"מים רחבת היקף על קייב, שגרמה להרוגים, פצועים ולנזק למבנים בהם שגרירות גרמניה ובית האופרה.",
     "axis": "תקיפות אוויריות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T01:54:24+00:00",
     "last_update_at": "2026-12-02T18:49:00+00:00",
     "what_is_not_verified": "מספר נפגעים מדויק סופי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_a7a5f825949e05c8",
       "url": "https://www.ukrinform.net/rubric-ato/4191073-kyiv-attack-death-toll-rises-to-10.html",
       "published_at": "2026-12-02T18:49:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_a7a5f825949e05c8",
       "url": "https://www.theguardian.com/world/video/2026/dec/02/russian-launches-wave-of-deadly-drone-strikes-on-central-kyiv-video",
       "published_at": "2026-12-02T18:39:13+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_a7a5f825949e05c8",
       "url": "https://www.ukrinform.net/rubric-ato/4191051-russia-attacks-kyiv-with-29-jetpowered-drones-on-december-2-air-force.html",
       "published_at": "2026-12-02T17:59:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_1b9adb317d5e955d",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/02/8065718/",
       "published_at": "2026-12-02T17:40:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_a7a5f825949e05c8",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/02/8065716/",
       "published_at": "2026-12-02T17:28:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_41baa8cba7b66c32",
       "url": "https://www.theguardian.com/world/2026/dec/02/germany-rejects-call-nato-shoot-down-russian-missiles-over-ukraine",
       "published_at": "2026-12-02T17:12:21+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_110bd2942af4b0cc",
       "url": "https://kyivindependent.com/fire-in-9-story-kyiv-residential-building-as-russian-daytime-attack-kills-1-injures-7/",
       "published_at": "2026-12-02T12:44:13+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_31be70b8abc3b033",
       "url": "https://www.bbc.co.uk/news/videos/ck8dvy601v6zo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-02T01:54:24+00:00"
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
     "id": "UKRAINE-12021902-02",
     "title": "תקיפה רוסית בחרקוב",
     "summary": "תקיפה רוסית פגעה בתחנת אוטובוס בחרקוב וגרמה להרוגים.",
     "axis": "תקיפות אוויריות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T11:10:49+00:00",
     "last_update_at": "2026-12-02T17:12:21+00:00",
     "what_is_not_verified": "מספר נפגעים סופי מדויק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_41baa8cba7b66c32",
       "url": "https://www.theguardian.com/world/2026/dec/02/germany-rejects-call-nato-shoot-down-russian-missiles-over-ukraine",
       "published_at": "2026-12-02T17:12:21+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_41baa8cba7b66c32",
       "url": "https://t.me/alexmehacarmel/50088",
       "published_at": "2026-12-02T11:10:49+00:00"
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
     "id": "UKRAINE-12021902-03",
     "title": "תקיפה רוסית בזפוריז'יה",
     "summary": "פגיעה בבניין מגורים ובאזור בזפוריז'יה גרמה להרוגים ופצועים.",
     "axis": "תקיפות קרקעיות ואוויריות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T17:02:00+00:00",
     "last_update_at": "2026-12-02T17:37:00+00:00",
     "what_is_not_verified": "מספר הנעדרים המדויק מתחת להריסות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4191038-russian-strike-on-zaporizhzhia-kills-two-injures-ten.html",
       "published_at": "2026-12-02T17:37:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/02/8065688/",
       "published_at": "2026-12-02T17:02:00+00:00"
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
     "id": "UKRAINE-12021902-04",
     "title": "פגיעה בתשתיות ובחברת תקשורת בדניפרו",
     "summary": "מתקפה רוסית פגעה במשרדי חברת התקשורת קייבסטאר בדניפרו וגרמה לנפגעים.",
     "axis": "תשתיות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T16:57:22+00:00",
     "last_update_at": "2026-12-02T16:57:22+00:00",
     "what_is_not_verified": "היקף הנזק המלא לתשתיות נוספות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-attack-damages-ukraine-telecoms-giant-killing-1/",
       "published_at": "2026-12-02T16:57:22+00:00"
      }
     ],
     "places": [
      {
       "name": "דניפרו, אוקראינה",
       "lat": 51.5567,
       "lon": 30.6122
      }
     ]
    },
    {
     "id": "UKRAINE-12021902-05",
     "title": "תקיפת כטב\"מים באזור אוסט-לוגה",
     "summary": "תקיפת כטב\"מים אוקראינית על נמל אוסט-לוגה במחוז לנינגרד, שבה דווח על הרוגים בקרב טייסים.",
     "axis": "תקיפות עומק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-11-11T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T18:59:52+00:00",
     "last_update_at": "2026-12-02T18:59:52+00:00",
     "what_is_not_verified": "ההכרה הרשמית של רוסיה באבדות והיקף הפגיעה המלא",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/02/journalists-identify-one-of-the-pilots-killed-in-ukraine-s-drone-attack-on-the-port-of-ust-luga-outside-st-petersburg-russia-has-not-officially-acknowledged-any-losses",
       "published_at": "2026-12-02T18:59:52+00:00"
      }
     ],
     "places": [
      {
       "name": "אוסט-לוגה, רוסיה",
       "lat": 59.6592,
       "lon": 28.2695
      }
     ]
    },
    {
     "id": "UKRAINE-12021902-06",
     "title": "שיבוש חשמל בבלגורוד",
     "summary": "מתקפה אוקראינית ניתקה את אספקת החשמל והמים בעיר בלגורוד ובסביבתה.",
     "axis": "תקיפות עומק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T17:50:46+00:00",
     "last_update_at": "2026-12-02T17:50:46+00:00",
     "what_is_not_verified": "לוח הזמנים המדויק לחידוש מלא של השירותים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/02/ukrainian-strike-blacks-out-belgorod-and-nearby-districts-governor-says-and-water-may-be-next",
       "published_at": "2026-12-02T17:50:46+00:00"
      }
     ],
     "places": [
      {
       "name": "בלגורוד, רוסיה",
       "lat": 50.5956,
       "lon": 36.5873
      }
     ]
    },
    {
     "id": "UKRAINE-12021902-07",
     "title": "פגיעה בתפוקת הדלק ברוסיה עקב תקיפות כטב\"מים",
     "summary": "ירידה בתפוקת הבנזין ברוסיה בעקבות גל תקיפות כטב\"מים אוקראיניים על בתי זיקוק.",
     "axis": "כלכלה ואנרגיה",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T17:42:17+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T17:42:17+00:00",
     "last_update_at": "2026-12-02T17:42:17+00:00",
     "what_is_not_verified": "יתרת כושר הזיקוק המדויקת שנותרה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/02/russia-s-gasoline-output-fell-by-a-quarter-in-november-as-ukrainian-drone-attacks-bring-back-fuel-shortages-reuters-reports",
       "published_at": "2026-12-02T17:42:17+00:00"
      }
     ],
     "places": [
      {
       "name": "מוסקבה, רוסיה",
       "lat": 55.7505,
       "lon": 37.6175
      }
     ]
    },
    {
     "id": "UKRAINE-12021902-08",
     "title": "ביקור זלנסקי בפוסט פיקוד בדניפרופטרובסק ובזפוריז'יה",
     "summary": "נשיא אוקראינה ולדימיר זלנסקי ביקר בפוסט הפיקוד של קבוצת כוחות אבאז והכריז על טיהור דוברופילייה מחדירת כוחות עוינים, לצד ביקור בחזית זפוריז'יה.",
     "axis": "חזית הקרקע",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T15:50:13+00:00",
     "last_update_at": "2026-12-02T18:19:00+00:00",
     "what_is_not_verified": "הפרטים המלאים על היקף ההישגים המבצעיים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4191054-zelensky-visits-azov-command-post-says-dobropillia-cleared-of-russian-infiltrators.html",
       "published_at": "2026-12-02T18:19:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/zelensky-visits-ukrainian-command-posts-on-zaporizhzhia-front-reports-battlefield-gains/",
       "published_at": "2026-12-02T15:50:13+00:00"
      }
     ],
     "places": [
      {
       "name": "דוברופילייה, אוקראינה",
       "lat": 48.4683,
       "lon": 37.0903
      }
     ]
    },
    {
     "id": "UKRAINE-12021902-09",
     "title": "הצגת רחפן FPV חדש מבוסס סטארלינק באוקראינה",
     "summary": "חברה אוקראינית הציגה רחפן FPV חדש המבוסס על תקשורת לוויינית Starlink הנמצא בשימוש מבצעי ראשוני.",
     "axis": "טכנולוגיה צבאית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T18:48:03+00:00",
     "last_update_at": "2026-12-02T18:48:03+00:00",
     "what_is_not_verified": "אמינות הנתונים הטכניים המוצהרים שטרם אומצו עצמאית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_ptashka_drones",
       "url": "https://t.me/alexmehacarmel/50103",
       "published_at": "2026-12-02T18:48:03+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12021902-10",
     "title": "בריטניה מכריזה על חבילת סנקציות חדשה נגד מערכת ראסב",
     "summary": "בריטניה הודיעה על סנקציות נגד חברות המפתחות את מערכת הקשר הלווייני הרוסית ראסב.",
     "axis": "סנקציות וסיוע דיפלומטי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T11:20:30+00:00",
     "last_update_at": "2026-12-02T17:40:57+00:00",
     "what_is_not_verified": "השפעת הסנקציות בפועל על שרשרת האספקה הרוסית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/politics/live/2026/dec/02/kemi-badenoch-conservatives-andy-burnham-labour-ai-pmqs-uk-politics-latest-updates",
       "published_at": "2026-12-02T17:40:57+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cq2d9z7z4j81o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-02T11:20:30+00:00"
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
     "id": "UKRAINE-12021902-11",
     "title": "תדרוך שליחי טראמפ לסנאט בנושא שיחות השלום",
     "summary": "שליחי ארה\"ב סטיב ויטקוף וג'ארד קושנר קיימו תדרוך סגור בפני חברי הסנאט על מאמצי הפסקת האש בין רוסיה לאוקראינה.",
     "axis": "משא ומתן דיפלומטי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T18:06:56+00:00",
     "last_update_at": "2026-12-02T18:06:56+00:00",
     "what_is_not_verified": "הפרטים המלאים מתוך הדיונים הסגורים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/02/witkoff-and-kushner-brief-the-senate-on-russia-ukraine-peace-talks-for-the-first-time-draw-democratic-criticism",
       "published_at": "2026-12-02T18:06:56+00:00"
      }
     ],
     "places": [
      {
       "name": "וושינגטון די.סי., ארצות הברית",
       "lat": 38.8951,
       "lon": -77.0364
      }
     ]
    },
    {
     "id": "UKRAINE-12021902-12",
     "title": "התחייבות נאט\"ו להעברת סיוע תקציבי וצבאי לאוקראינה",
     "summary": "נאט\"ו התחייבה להעניק לאוקראינה סיוע בסך 400 מיליון דולר לצרכים צבאיים.",
     "axis": "סיוע צבאי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T18:30:44+00:00",
     "last_update_at": "2026-12-02T18:30:44+00:00",
     "what_is_not_verified": "לוח הזמנים המדויק להעברת כלל הכספים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2228523",
       "published_at": "2026-12-02T18:30:44+00:00"
      }
     ],
     "places": [
      {
       "name": "בריסל, בלגיה",
       "lat": 50.8467,
       "lon": 4.3525
      }
     ]
    }
   ],
   "not_verified": [
    "ההפסדים המדויקים של רוסיה בתקיפה על נמל אוסט-לוגה וההכרה הרשמית בהם",
    "המאפיינים הטכניים המלאים והיעילות המבצעית של רחפני ה-FPV המבוססים על סטארלינק",
    "זהות הגורם שהטיל את ההגבלות על מערכות Starshield באוקראינה",
    "ההיקף המדויק של הנזק שנגרם לבתי הזיקוק ברוסיה ולמשבר הדלק הנוצר בעקבותיו"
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
     "value": 1.0856,
     "unit": "USD",
     "change_pct": -0.47,
     "source_id": "src_ecb",
     "as_of": "2026-12-02T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "פגיעה בתשתיות קריטיות באוקראינה",
      "המשך פעילות צבאית להשגת יעדי המלחמה"
     ],
     "inferred": [
      "שחיקת המורל והעורף האזרחי באוקראינה באמצעות מתקפות כטב\"מים יומיות",
      "שיבוש שרשרת האספקה והיכולות הכלכליות והאנרגטיות של אוקראינה לקראת החורף"
     ],
     "forecast": [
      "הגברת התקיפות על ערים מרכזיות במטרה ליצור לחץ על ההנהגה בקייב",
      "ניסיון לבלום את פעילות התשתיות האוקראיניות ולפגוע בקווי אספקת החשמל והמים"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "הגנה על ריבונות המדינה וביטחון אזרחיה",
      "קבלת ערבויות ביטחוניות מוצקות וסיוע צבאי ומודיעיני מהמערב ללא עיכובים"
     ],
     "inferred": [
      "שימוש בתקיפות עומק נגד מתקני אנרגיה ודלק בשטח רוסיה כדי לפגוע במאמץ המלחמתי הרוסי",
      "פיתוח וייצור מקומי של אמצעי לחימה טכנולוגיים כגון רחפנים מתקדמים כדי לעoxaת ביתרון יחסי"
     ],
     "forecast": [
      "המשך פגיעה בתשתיות עומק בתוך רוסיה במטרה ליצור משברים כלכליים ואנרגטיים שם",
      "הידוק שיתוף הפעולה הטכנולוגי והצבאי עם בעלות בריתה בנאט\"ו"
     ]
    },
    {
     "actor": "ארצות הברית והמערב",
     "declared": [
      "השגת שלום בר-קיימא והגנה על אוקראינה ריבונית ומאובטחת",
      "הענקת חבילות סיוע צבאיות ותקציביות לאוקראינה"
     ],
     "inferred": [
      "קידום מאמצי תיווך דיפלומטיים חשאיים להשגת הפסקת אש עתידית",
      "הפעלת לחץ כלכלי וסנקציות על מערכות טכנולוגיות וצבאיות המשמשות את רוסיה"
     ],
     "forecast": [
      "המשך הלחץ הדיפלומטי והגברת הפיקוח על יישום סנקציות נגד תעשיית החלל והתקשורת הרוסית",
      "המשך הדיונים והתדרוכים סביב ארכיטקטורת הביטחון שלאחר המלחמה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cq2d9z7z4j81o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-02T19:02:03+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/politics/live/2026/dec/02/kemi-badenoch-conservatives-andy-burnham-labour-ai-pmqs-uk-politics-latest-updates",
     "accessed_at": "2026-12-02T19:02:03+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/zelensky-visits-ukrainian-command-posts-on-zaporizhzhia-front-reports-battlefield-gains/",
     "accessed_at": "2026-12-02T19:02:03+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/feature/2026/12/02/witkoff-and-kushner-brief-the-senate-on-russia-ukraine-peace-talks-for-the-first-time-draw-democratic-criticism",
     "accessed_at": "2026-12-02T19:02:03+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/02/8065688/",
     "accessed_at": "2026-12-02T19:02:03+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2228523",
     "accessed_at": "2026-12-02T19:02:03+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50103",
     "accessed_at": "2026-12-02T19:02:03+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4191054-zelensky-visits-azov-command-post-says-dobropillia-cleared-of-russian-infiltrators.html",
     "accessed_at": "2026-12-02T19:02:03+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-02T00:48:15+00:00",
  "changes": {
   "UKRAINE-12021902-01": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "מתקפת טילים וכטב\"מים משולבת על קייב",
    "score": 0.817
   },
   "UKRAINE-12021902-02": {
    "kind": "new"
   },
   "UKRAINE-12021902-03": {
    "kind": "new"
   },
   "UKRAINE-12021902-04": {
    "kind": "new"
   },
   "UKRAINE-12021902-05": {
    "kind": "possible",
    "prev": "תקיפת גשר באזור צ'רקסי",
    "score": 0.467
   },
   "UKRAINE-12021902-06": {
    "kind": "new"
   },
   "UKRAINE-12021902-07": {
    "kind": "new"
   },
   "UKRAINE-12021902-08": {
    "kind": "new"
   },
   "UKRAINE-12021902-09": {
    "kind": "new"
   },
   "UKRAINE-12021902-10": {
    "kind": "new"
   },
   "UKRAINE-12021902-11": {
    "kind": "new"
   },
   "UKRAINE-12021902-12": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-02T1904__north-202612021904.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-02T19:04:04+00:00",
   "window": {
    "from": "2026-12-01T19:04:04+00:00",
    "to": "2026-12-02T19:04:04+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612021904"
   },
   "summary": "הזירה הצפונית מתאפיינת במתיחות פנימית בלבנון סביב צעדי הממשלה נגד חיזבאללה, הכוללים הפגנות אלימות וחסימות צירים בביירות לצד עימותים עם צבא לבנון. במקביל, נמשכות תקיפות נקודתיות בדרום לבנון, ובזירה הסורית נרשמת התקרבות דיפלומטית וביטחונית מול טורקיה וארצות הברית.",
   "fronts": [
    {
     "name": "החזית הלבנונית-פנימית",
     "status": "פעיל ומתוח עקב עימותים בין חיזבאללה וצבא לבנון"
    },
    {
     "name": "החזית הישראלית-לבנונית",
     "status": "פעיל עם פעילות ארטילרית ודיוני הסדר"
    },
    {
     "name": "החזית הסורית-טורקית",
     "status": "נורמליזציה ושיתוף פעולה דיפלומטי-כלכלי"
    }
   ],
   "events": [
    {
     "id": "NORTH-12021904-01",
     "title": "התפרעויות וחסימות כבישים של תומכי חיזבאללה בביירות",
     "summary": "תומכי חיזבאללה קיימו פעילות מחאה הכוללת חסימות צירי תנועה, הצתות ועימותים עם צבא לבנון בעקבות החלטת הממשלה להעביר את תיק משאית הנפץ למועצה השיפוטית העליונה.",
     "axis": "לבנון-חיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T23:42:21+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T23:42:21+00:00",
     "last_update_at": "2026-12-02T18:46:07+00:00",
     "what_is_not_verified": "היקף הנזק המדויק ומספר הפצועים המלא מעבר לדיווח על חייל שנהרג.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_dc95ff36f52d5069",
       "url": "https://t.me/alexmehacarmel/50101",
       "published_at": "2026-12-02T18:46:07+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "fh_dc95ff36f52d5069",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21985197",
       "published_at": "2026-12-02T18:31:50+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_dc95ff36f52d5069",
       "url": "https://t.me/abualiexpress/134653",
       "published_at": "2026-12-02T18:02:55+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_dc95ff36f52d5069",
       "url": "https://t.me/abualiexpress/134650",
       "published_at": "2026-12-02T17:50:42+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_dc95ff36f52d5069",
       "url": "https://english.almanar.com.lb/article/158267/",
       "published_at": "2026-12-02T16:53:57+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_dc95ff36f52d5069",
       "url": "https://t.me/abualiexpress/134620",
       "published_at": "2026-12-02T13:32:01+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "fh_dc95ff36f52d5069",
       "url": "https://www.france24.com/en/video/20261202-lebanon-hezbollah-supporters-take-to-streets-over-arms-court-referral",
       "published_at": "2026-12-02T11:06:23+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "fh_dc95ff36f52d5069",
       "url": "https://www.france24.com/en/middle-east/20261201-lebanon-hezbollah-explosives-beirut-protests",
       "published_at": "2026-12-01T23:42:21+00:00"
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
     "id": "NORTH-12021904-02",
     "title": "פתיחת שגרירות סוריה בטורקיה",
     "summary": "סוריה פתחה מחדש את השגרירות שלה באנקרה לאחר הפסקה דיפלומטית בת ארבע עשרה שנים.",
     "axis": "סוריה-טורקיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T18:29:00+00:00",
     "last_update_at": "2026-12-02T18:29:00+00:00",
     "what_is_not_verified": "פרטים מלאים על הסכמים נלווים שאינם צוינו בדיווח.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_dailysabah",
       "source_root_id": "or_src_dailysabah",
       "url": "https://www.dailysabah.com/politics/diplomacy/syria-reopens-embassy-in-turkiye-after-14-year-diplomatic-hiatus",
       "published_at": "2026-12-02T18:29:00+00:00"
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
     "id": "NORTH-12021904-03",
     "title": "חתימת הסכם שיתוף פעולה בין טורקיה, סוריה וירדן",
     "summary": "נחתם הסכם שיתוף פעולה בתחומי הרכבות והכבישים בדמשק, הכולל עדיפות לחיבור מסילת ברזל ושחזור קווי רכבת החיג'אז.",
     "axis": "סוריה-טורקיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T15:39:39+00:00",
     "last_update_at": "2026-12-02T15:39:39+00:00",
     "what_is_not_verified": "לוחות הזמנים המדויקים לביצוע כל שלבי הפרויקט.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_src_anadolu",
       "url": "https://www.aa.com.tr/en/economy/turkiye-syria-jordan-sign-rail-road-cooperation-deal-in-damascus/4145748",
       "published_at": "2026-12-02T15:39:39+00:00"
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
     "id": "NORTH-12021904-04",
     "title": "ירי ארטילרי ישראלי בדרום לבנון",
     "summary": "ארטילריה של צבא ישראל תקפה את אזור ואדי זיבקין בדרום לבנון.",
     "axis": "ישראל-לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T15:52:44+00:00",
     "last_update_at": "2026-12-02T15:52:44+00:00",
     "what_is_not_verified": "תוצאות התקיפה המדויקות והיקף הנזק בשטח.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/158242/",
       "published_at": "2026-12-02T15:52:44+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "האם ארצות הברית תעביר בפועל סיוע צבאי מוגדר לסוריה",
    "פרטי מתווה חברות האבטחה הפרטיות בדרום לבנון",
    "לוחות הזמנים לחידוש מסילות הרכבת בין טורקיה, סוריה וירדן"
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
     "value": 3.2645,
     "unit": "ILS",
     "change_pct": 0.65,
     "source_id": "src_ecb",
     "as_of": "2026-12-02T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חיזבאללה",
     "declared": [
      "דחיית ההחלטה הממשלתית להעביר את תיק משאית הנפץ למועצה השיפוטית העליונה",
      "התנגדות לצעדי הרשויות נגד פעילי הארגון"
     ],
     "inferred": [
      "הפעלת לחץ רחוב על ממשלת לבנון כדי למנוע צעדים משפטיים וביטחוניים נגד תשתיות הארגון"
     ],
     "forecast": [
      "המשך המחאות והחיכוך עם צבא לבנון כל עוד הממשלה תמשיך בקו הנוכחי"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "העברת הדיון בתיק משאית הנפץ למועצה השיפוטית העליונה"
     ],
     "inferred": [
      "ניסיון להפעיל ריבונות ואכיפת חוק מול פעילות חריגה של חיזבאללה למרות הלחץ הנגדי"
     ],
     "forecast": [
      "הגברת הלחץ הממשלתי על הארגון תוך התמודדות עם תגובות נגד אלימות ברחובות"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הגבלת גישה לשטחי אש בצפון הארץ ופעילות לניקוי נפלים"
     ],
     "inferred": [
      "שמירה על מוכנות מבצעית בגבול הצפון ובחינת מנגנוני פיקוח חדשים לדרום לבנון"
     ],
     "forecast": [
      "המשך התקיפות והפעילות המודיעינית בהתאם להערכות המצב בגזרה"
     ]
    },
    {
     "actor": "סוריה וטורקיה",
     "declared": [
      "חידוש קשרים דיפלומטיים פתיחת נציגויות ושיתוף פעולה בתשתיות תחבורה"
     ],
     "inferred": [
      "יצירת ציר אזורי יציב וחיזוק השלטון החדש בדמשק"
     ],
     "forecast": [
      "הרחבת שיתופי הפעולה הכלכליים והדיפלומטיים בין המדינות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/158242/",
     "accessed_at": "2026-12-02T19:04:04+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/economy/turkiye-syria-jordan-sign-rail-road-cooperation-deal-in-damascus/4145748",
     "accessed_at": "2026-12-02T19:04:04+00:00"
    },
    {
     "source_id": "src_dailysabah",
     "url": "https://www.dailysabah.com/politics/diplomacy/syria-reopens-embassy-in-turkiye-after-14-year-diplomatic-hiatus",
     "accessed_at": "2026-12-02T19:04:04+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261201-lebanon-hezbollah-explosives-beirut-protests",
     "accessed_at": "2026-12-02T19:04:04+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21985197",
     "accessed_at": "2026-12-02T19:04:04+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134620",
     "accessed_at": "2026-12-02T19:04:04+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50101",
     "accessed_at": "2026-12-02T19:04:04+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-01T12:00:46+00:00",
  "changes": {
   "NORTH-12021904-01": {
    "kind": "possible",
    "prev": "ישיבת ממשלת לבנון והיערכות צבא לבנון סביב החלטות נגד חיזבאללה",
    "score": 0.633
   },
   "NORTH-12021904-02": {
    "kind": "new"
   },
   "NORTH-12021904-03": {
    "kind": "possible",
    "prev": "מעצר הגנרל הסורי לשעבר בסוריה ובלבנון",
    "score": 0.633
   },
   "NORTH-12021904-04": {
    "kind": "possible",
    "prev": "תקיפות והרס בדרום לבנון",
    "score": 0.467
   }
  }
 }
};
