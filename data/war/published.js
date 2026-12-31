/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-31T0713__yemen-202612310713.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-31T07:13:50+00:00",
   "window": {
    "from": "2026-12-30T07:13:50+00:00",
    "to": "2026-12-31T07:13:50+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612310713"
   },
   "summary": "הלחימה בזירה התימנית מסלימה במקביל בשני צירים מרכזיים: חילופי אש ישירים בין החות'ים לסעודיה שכוללים שיגורי טילים בליסטיים לעבר עומק הממלכה ופגיעה במכלית נפט בג'אזאן, לצד התנגשויות עזות בתוך תימן עצמה. כוחות ממשלת תימן מנהלים מבצע צבאי נרחב להסרת המצור על העיר תעז ומבצעים עשרות תקיפות, בעוד העיר סופגת פגיעות טילים באזורי מגורים שגובות נפגעים אזרחיים רבים.",
   "fronts": [
    {
     "name": "גבול תימן - סעודיה ועומק סעודיה",
     "status": "הסלמה הכוללת שיגורי טילים וכטב\"מים אל ערי סעודיה ונמליה, יירוטים ופגיעה במתקני אנרגיה"
    },
    {
     "name": "מחוז תעז",
     "status": "מתקפה נרחבת של כוחות ממשלת תימן במקביל לירי טילים ופצמ\"רים חות'יים לעבר שכונות מגורים"
    },
    {
     "name": "מצר באב אל-מנדב והים האדום",
     "status": "איומים מתמשכים על תנועת השיט ופגיעה במכלית נפט סמוך למתקני זיקוק"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12310713-01",
     "title": "פגיעה במכלית נפט בג'אזאן וטענות חות'יות לתקיפות נרחבות בסעודיה",
     "summary": "סוכנות סחר ימי בריטית דיווחה כי עצם לא מזוהה פגע במכלית נפט במתחם הזיקוק בג'אזאן שלחוף הים האדום ללא נפגעים בצוות. במקביל טענו החות'ים כי תקפו ארבעה יעדים בסעודיה, בהם נמלים, תחנת כוח ונמל תעופה.",
     "axis": "סעודיה - תימן / ים סוף",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T07:31:03+00:00",
     "last_update_at": "2026-12-30T22:30:00+00:00",
     "what_is_not_verified": "אין אימות עצמאי רשמי מסעודיה לטענות החות'ים על תקיפת כלל האתרים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_f7e336779e148263",
       "url": "https://www.theguardian.com/world/2026/dec/30/yemens-houthis-attack-saudi-ports-airport-and-power-station",
       "published_at": "2026-12-30T22:30:00+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_f7e336779e148263",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-they-struck-tanker-saudi-port",
       "published_at": "2026-12-30T19:20:26+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_f7e336779e148263",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthis-say-they-attacked-four-sites-across-saudi-arabia",
       "published_at": "2026-12-30T17:07:03+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_f7e336779e148263",
       "url": "https://www.sabanew.net/viewstory/158624",
       "published_at": "2026-12-30T16:32:41+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "fh_f7e336779e148263",
       "url": "https://www.france24.com/en/tanker-hit-at-saudi-arabian-port",
       "published_at": "2026-12-30T09:34:05+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_f7e336779e148263",
       "url": "https://www.newarab.com/news/cuba-rejects-us-drone-claims-iran-reports-hormuz-tanker-attacks",
       "published_at": "2026-12-30T07:31:03+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'אזאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      },
      {
       "name": "אבהא, סעודיה",
       "lat": 18.2164,
       "lon": 42.5044
      },
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12310713-02",
     "title": "יירוט טיל בליסטי ואיומים על מגדל מסחרי בריאד",
     "summary": "הקואליציה יירטה טיל בליסטי ששוגר לעבר ריאד. קודם לכן נשמע פיצוץ בעיר לאחר שהחות'ים פרסמו אזהרה וקראו לפנות מגדל מסחרי בעיר, והרשויות המקומיות הפיצו התרעה לתושבים על איום אווירי.",
     "axis": "סעודיה - תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T23:43:36+00:00",
     "last_update_at": "2026-12-31T01:07:52+00:00",
     "what_is_not_verified": "הקשר המדויק בין הפיצוץ שנשמע לבין האזהרה החות'ית וההתרעה האווירית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_6ac40437b5b53baa",
       "url": "https://www.sabanew.net/viewstory/158641",
       "published_at": "2026-12-31T01:07:52+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_6ac40437b5b53baa",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/explosion-heard-riyadh-after-houthis-threaten-target-commercial-tower",
       "published_at": "2026-12-30T23:43:36+00:00"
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
     "id": "YEMEN-12310713-03",
     "title": "פגיעת טיל בליסטי בשכונת מגורים בתעז והסלמת הקרבות במחוז",
     "summary": "טיל בליסטי פגע בשכונת מגורים בוואדי אל-קאדי בעיר תעז והוביל להרג של אדם אחד ולפציעת עשרות אזרחים, במקביל למתקפה אווירית וקרקעית של כוחות ממשלת תימן נגד יעדי החות'ים במחוז.",
     "axis": "פנים תימן - תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T15:10:06+00:00",
     "last_update_at": "2026-12-30T21:55:25+00:00",
     "what_is_not_verified": "החות'ים לא קיבלו אחריות על ירי הטיל אל השכונה; מניין הנפגעים הכולל בתקיפות הממשלה מבוסס על הערכות צד אחד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_e53c908320893ebf",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/one-killed-and-dozens-wounded-houthi-missile-attack-taiz-local",
       "published_at": "2026-12-30T21:55:25+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_e53c908320893ebf",
       "url": "https://www.sabanew.net/viewstory/158640",
       "published_at": "2026-12-30T21:19:46+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_9fed4a75d1d37f08",
       "url": "https://www.sabanew.net/viewstory/158639",
       "published_at": "2026-12-30T20:07:15+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_4fcbc3a712168e62",
       "url": "https://www.sabanew.net/viewstory/158629",
       "published_at": "2026-12-30T17:36:56+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_6c439b03a72292e3",
       "url": "https://www.sabanew.net/viewstory/158628",
       "published_at": "2026-12-30T17:11:11+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_e53c908320893ebf",
       "url": "https://www.newarab.com/news/houthi-missile-strike-kills-and-wounds-civilians-yemens-taiz",
       "published_at": "2026-12-30T15:10:06+00:00"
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
     "id": "YEMEN-12310713-04",
     "title": "קריאת מזכ\"ל האו\"ם לשחרור אנשי צוות הארגון המוחזקים בתימן",
     "summary": "מזכ\"ל האו\"ם פנה בדרישה לחות'ים לשחרר עשרות עובדי או\"ם וסיוע הומניטרי המוחזקים במעצר שרירותי באזורי שליטתם בתימן.",
     "axis": "הזירה הבינלאומית מול החות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T16:55:20+00:00",
     "last_update_at": "2026-12-30T17:23:59+00:00",
     "what_is_not_verified": "מצבם ותנאי כליאתם של העצורים בתימן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/guterres-urges-houthis-free-arbitrarily-detained-un-staff",
       "published_at": "2026-12-30T17:23:59+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/outgoing-un-chief-urges-yemens-houthis-free-detained-staff",
       "published_at": "2026-12-30T16:55:20+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12310713-05",
     "title": "הצגת כלי נשק מערביים למכירה בשוק בצפון תימן",
     "summary": "סוחר נשק תימני הציג למכירה פומבית בצפון תימן שורת רובי סער וצלפים מערביים חדישים, על אף אמברגו הנשק המוטל על האזור.",
     "axis": "פנים תימן - צפון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T20:59:02+00:00",
     "last_update_at": "2026-12-30T20:59:02+00:00",
     "what_is_not_verified": "לא אומת האם כלי הנשק מקוריים במלואם או שמא הורכבו ועברו הסבה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50885",
       "published_at": "2026-12-30T20:59:02+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות החות'ים לגבי פגיעה מדויקת בכל ארבעת היעדים בתוך סעודיה",
    "קבלת אחריות רשמית של החות'ים על שיגור הטיל הבליסטי הספציפי שפגע בשכונת ואדי אל-קאדי בתעז",
    "נתוני הנפגעים והציוד שהושמד בקרב החות'ים כפי שפורסמו בידי כוחות ממשלת תימן",
    "מקוריותם והרכבם הטכני של כלי הנשק המערביים שנצפו בשוק המקומי בצפון תימן"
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
     "value": 3.3227,
     "unit": "ILS",
     "change_pct": 0.1,
     "source_id": "src_ecb",
     "as_of": "2026-12-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים (אנצאר אללה)",
     "declared": [
      "פגיעה במתקני אנרגיה, נמלים ונמלי תעופה בסעודיה בתגובה ללחימה",
      "דרישה לפינוי מגדל אל-מג'דול בריאד ונמלי הים האדום"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי וביטחוני על סעודיה כדי להרתיע אותה מתמיכה במתקפות צבא תימן",
      "הסטת תשומת הלב מהלחץ הקרקעי שמופעל עליהם סביב המצור בתעז"
     ],
     "forecast": [
      "המשך ניסיונות שיגור של טילים וכלי טיס בלתי מאוישים לעבר יעדים אסטרטגיים בסעודיה ובים האדום"
     ]
    },
    {
     "actor": "ממשלת תימן והקואליציה בהובלת סעודיה",
     "declared": [
      "שבירת המצור החות'י על העיר תעז במסגרת מבצע צבאי",
      "יירוט והשמדת איומים בליסטיים ואוויריים המכוונים לעבר שטח סעודיה"
     ],
     "inferred": [
      "ניצול נקודת זמן נוכחית לכרסום במאחזי החות'ים במוקדי מפתח קרקעיים בתימן",
      "הגברת הלחץ הבינלאומי על החות'ים על ידי הדגשת פגיעתם באזרחים ובסחר הימי"
     ],
     "forecast": [
      "החרפת התקיפות האוויריות והקרקעיות במחוזות תעז, מארב וחג'ה לצד היערכות הגנתית אווירית מוגברת בסעודיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/tanker-hit-at-saudi-arabian-port",
     "accessed_at": "2026-12-31T07:13:50+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/30/yemens-houthis-attack-saudi-ports-airport-and-power-station",
     "accessed_at": "2026-12-31T07:13:50+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/guterres-urges-houthis-free-arbitrarily-detained-un-staff",
     "accessed_at": "2026-12-31T07:13:50+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/outgoing-un-chief-urges-yemens-houthis-free-detained-staff",
     "accessed_at": "2026-12-31T07:13:50+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158628",
     "accessed_at": "2026-12-31T07:13:50+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50885",
     "accessed_at": "2026-12-31T07:13:50+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-30T18:12:56+00:00",
  "changes": {
   "YEMEN-12310713-01": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "תקיפות הקואליציה נגד אתרי ייצור צבאיים של החות'ים",
    "score": 1.0
   },
   "YEMEN-12310713-02": {
    "kind": "possible",
    "prev": "פגיעת טיל בליסטי של החות'ים בשכונת מגורים בתעז",
    "score": 0.467
   },
   "YEMEN-12310713-03": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "מתקפה נרחבת של כוחות ממשלת תימן להסרת המצור על תעז וקרבות במחוזות שכנים",
    "score": 1.0
   },
   "YEMEN-12310713-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "קריאת מזכ\"ל האו\"ם לשחרור עובדי הארגון המוחזקים בידי החות'ים",
    "score": 1.0
   },
   "YEMEN-12310713-05": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-31T0711__iran-202612310711.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-31T07:11:35+00:00",
   "window": {
    "from": "2026-12-30T07:11:35+00:00",
    "to": "2026-12-31T07:11:35+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612310711"
   },
   "summary": "העימות הצבאי בין ארה\"ב וישראל לבין איראן נמשך בעצימות גבוהה לאחר חודשי לחימה שכללו אלפי תקיפות ופגיעה בבכירי המשטר האיראני. הממשל האמריקני בוחן חידוש מתקפות רחבות היקף באיראן, בעוד ישראל מצויה בכוננות עליונה מחשש לפעולת מנע או ירי תגובה. במקביל, המתיחות הימית סביב מצר הורמוז מסלימה בעקבות פגיעות חוזרות של מוקשים ימיים במכליות נפט, לצד מאמצי אכיפה כלכליים וביטחוניים נגד שלוחותיה של טהראן באזור.",
   "fronts": [
    {
     "name": "המפרץ הפרסי ומצר הורמוז",
     "status": "הסלמה ימית בעקבות פיצוצי מוקשים במכליות ואיומים על נתיבי שיט בינלאומיים."
    },
    {
     "name": "הזירה האווירית והקרקעית באיראן",
     "status": "כוננות מפני גל תקיפות אמריקני נרחב לאחר אלפי גיחות ופגיעות ממוקדות שבוצעו במהלך השנה."
    },
    {
     "name": "ישראל - איראן והעורף הישראלי",
     "status": "כוננות צבאית גבוהה בישראל מפני ירי טילים או מתקפת מנע איראנית, לצד הערכות לאיומים בלתי קונבנציונליים."
    },
    {
     "name": "ציר השלוחות בלבנון והאזור",
     "status": "פעילות סיכול ישראלית נגד משלוחי אמצעי לחימה ותיאום תגובה משותף בין מרכיבי ציר ההתנגדות."
    }
   ],
   "events": [
    {
     "id": "IRAN-12310711-01",
     "title": "התייעצות בממשל האמריקני לגבי תקיפות צבאיות נוספות נגד מטרות באיראן",
     "summary": "הנשיא טראמפ קיים דיון עם יועציו הבכירים לביטחון לאומי בפלורידה בנוגע לאפשרות לפתוח במערכה צבאית חדשה נגד איראן, בין היתר לעבר מתחם הר המכוש, כשברקע מתיחות במפרץ ומחלוקת פנימית בקרב יועציו.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T20:22:19+00:00",
     "last_update_at": "2026-12-31T06:34:01+00:00",
     "what_is_not_verified": "האם התקבלה החלטה סופית לתקוף ואילו יעדים ייבחרו בפועל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136195",
       "published_at": "2026-12-31T06:34:01+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136194",
       "published_at": "2026-12-31T06:25:21+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22180486",
       "published_at": "2026-12-31T04:56:20+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/bj8jjixgqg",
       "published_at": "2026-12-31T04:52:28+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612311624",
       "published_at": "2026-12-31T03:24:37+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/31/trump-us-mulling-new-iran-strikes-reports",
       "published_at": "2026-12-31T02:29:02+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/trump-aides-meet-iran-next-steps-possibly-cuba-sources-say",
       "published_at": "2026-12-30T22:46:28+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hkze36zgql",
       "published_at": "2026-12-30T22:28:49+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1404114",
       "published_at": "2026-12-30T20:22:19+00:00"
      }
     ],
     "places": [
      {
       "name": "מאר-א-לאגו, ארצות הברית",
       "lat": 26.677,
       "lon": -80.0379
      }
     ]
    },
    {
     "id": "IRAN-12310711-02",
     "title": "פגיעות מוקשים במכליות נפט באזור מצר הורמוז",
     "summary": "הצי האיראני דיווח על מכלית נוספת שעלתה באש לאחר שפגעה במוקש ימי באזור מוגבל ממזרח למצר הורמוז, ובכך עלה מספר התקריות הדומות לשישה כלי שיט בתוך יממה.",
     "axis": "איראן - מצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T00:00:00+00:00",
     "last_update_at": "2026-12-31T06:05:20+00:00",
     "what_is_not_verified": "זהות המניחים של המוקשים ומידת הנזק המדויקת למכליות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86364250/Sixth-tanker-catches-fire-east-of-Strait-of-Hormuz-in-24-hours",
       "published_at": "2026-12-31T06:05:20+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/31/iran-war-live-more-tankers-catch-fire-after-hitting-strait-of-hormuz-mines?traffic_source=rss",
       "published_at": "2026-12-31T00:00:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12310711-03",
     "title": "העלאת כוננות בצה\"ל וחשש מפעולת מנע איראנית",
     "summary": "ישראל העלתה את רמת הדריכות והכוננות בצבאה על רקע ההערכות כי ארה\"ב שוקלת לתקוף באיראן, לצד בחינת האפשרות שאיראן תבצע ירי תגובה או מכת מנע לעבר שטח ישראל.",
     "axis": "ישראל - איראן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T22:28:49+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T22:28:49+00:00",
     "last_update_at": "2026-12-31T06:34:01+00:00",
     "what_is_not_verified": "כוונותיה המבצעיות הממשיות של איראן לפתוח במתקפה יזומה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136195",
       "published_at": "2026-12-31T06:34:01+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22180486",
       "published_at": "2026-12-31T04:56:20+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612311624",
       "published_at": "2026-12-31T03:24:37+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hkze36zgql",
       "published_at": "2026-12-30T22:28:49+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12310711-04",
     "title": "הצהרת הרמטכ\"ל האיראני על כוונה לנקום את חיסול המנהיג העליון",
     "summary": "ראש המטה הכללי של הכוחות המזוינים באיראן, עלי עבדולאהי, הצהיר כי הנקמה על הריגתו של המנהיג עלי ח'אמנאי מובטחת וודאית.",
     "axis": "ישראל/ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T06:07:39+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T06:07:39+00:00",
     "last_update_at": "2026-12-31T06:07:39+00:00",
     "what_is_not_verified": "אופי, עיתוי או יעד פעולת הנקמה האיראנית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86364284/Iran-s-top-military-commander-vows-revenge-for-killing-of-martyred",
       "published_at": "2026-12-31T06:07:39+00:00"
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
     "id": "IRAN-12310711-05",
     "title": "חקירת חשד לריגול סביב חיסול חמינאי בצמרת האיראנית",
     "summary": "בטהראן נחקר חשד לפיו יועצו של ח'אמנאי, עלי שמח'אני, שכינס את הבכירים למעון שבו נהרג, שימש כסוכן של שירות ביון זר, לצד חקירה המתנהלת ביחידת עילית.",
     "axis": "ישראל - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T06:18:49+00:00",
     "last_update_at": "2026-12-31T06:18:49+00:00",
     "what_is_not_verified": "אמיתות החשדות והמסקנות הסופיות של חקירת הביון האיראנית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/skt5kpqzqx",
       "published_at": "2026-12-31T06:18:49+00:00"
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
     "id": "IRAN-12310711-06",
     "title": "היקף תקיפות צה\"ל באיראן בשנת 2026",
     "summary": "במסגרת סיכום שנת 2026 של צה\"ל דווח כי בוצעו כ-10,800 תקיפות באיראן, לצד עשרות אלפי מטרות שהותקפו בזירות נוספות.",
     "axis": "ישראל - איראן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T03:59:00+00:00",
     "last_update_at": "2026-12-31T03:59:00+00:00",
     "what_is_not_verified": "רשימת המטרות המדויקת ותוצאות הפגיעה בכל יעד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "fh_2e64e9e2c317b454",
       "url": "https://www.walla.co.il/news/military/383968740",
       "published_at": "2026-12-31T03:59:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12310711-07",
     "title": "הערכת מודיעין אמריקנית על שרידות מאגרי הטילים של איראן",
     "summary": "לפי מסמכי מודיעין אמריקניים מסווגים, איראן שמרה על מעל שבעים אחוזים ממאגרי הטילים והמשגרים הניידים שלה למרות חודשי לחימה ותקיפות מצד ארה\"ב וישראל.",
     "axis": "ישראל/ארה\"ב - איראן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T19:13:38+00:00",
     "last_update_at": "2026-12-30T19:13:38+00:00",
     "what_is_not_verified": "מידת הדיוק של ההערכה המודיעינית והמצב המבצעי בפועל של המשגרים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612309992",
       "published_at": "2026-12-30T19:13:38+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12310711-08",
     "title": "לחץ אמריקני להשעיית טיסות בינלאומיות לאיראן",
     "summary": "משלחת של משרד האוצר האמריקני הפעילה לחץ על הרשויות בטורקיה להשבית טיסות נוסעים ומסחר לאיראן כחלק מצעדי הסנקציות, ובמקביל דווח על לחץ דומה בתאילנד שגרם להשבתת טיסות.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T17:26:44+00:00",
     "last_update_at": "2026-12-30T20:21:27+00:00",
     "what_is_not_verified": "האם המדינות יישמו בפועל את הדרישות להפסקת כל הטיסות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612304170",
       "published_at": "2026-12-30T20:21:27+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/us-says-irans-irgc-members-stranded-thailand-after-flights-grounded",
       "published_at": "2026-12-30T17:26:44+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12310711-09",
     "title": "הערכות בישראל לתרחיש של שימוש איראני בנשק כימי",
     "summary": "מפקד פיקוד העורף הורה על היערכות רחבה לתרחיש של החזקה ושימוש בנשק כימי בידי איראן כדי לצמצם פערי מוכנות בעורף, צעד שעורר ביקורת על קצב הפעילות.",
     "axis": "ישראל - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T20:33:33+00:00",
     "last_update_at": "2026-12-30T20:33:33+00:00",
     "what_is_not_verified": "קיומו של נשק כימי מבצעי בידי איראן ומועד אפשרי להפעלתו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383968716",
       "published_at": "2026-12-30T20:33:33+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12310711-10",
     "title": "האשמת שר החוץ האיראני בתקיפה אמריקנית על מינאב",
     "summary": "שר החוץ האיראני עבאס עראקצ'י טען כי התקיפה בעיר מינאב בוצעה במכוון באמצעות טילים אמריקניים כדי לפגוע באזרחים, וכי איראן תגבר על המערכה הצבאית.",
     "axis": "ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T20:28:43+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T20:28:43+00:00",
     "last_update_at": "2026-12-30T20:28:43+00:00",
     "what_is_not_verified": "אופי החימושים שפגעו והמטרות שהותקפו במינאב.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86364173/Araghchi-Attack-on-Minab-was-deliberate-carried-out-using-American",
       "published_at": "2026-12-30T20:28:43+00:00"
      }
     ],
     "places": [
      {
       "name": "מינאב, איראן",
       "lat": 27.1506,
       "lon": 57.0753
      }
     ]
    },
    {
     "id": "IRAN-12310711-11",
     "title": "פגיעה במשלוח אמצעי לחימה של חזבאללה בטריפולי שבלבנון",
     "summary": "צבא ישראל תקף כלי רכב אזרחי שהוביל משלוח נשק עבור חזבאללה בעיר טריפולי שבצפון לבנון; בארגון חזבאללה הכחישו את הטענה וטענו כי מדובר באוטובוס ללא נשק.",
     "axis": "ישראל - חזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T16:46:28+00:00",
     "last_update_at": "2026-12-30T16:46:28+00:00",
     "what_is_not_verified": "האם כלי הרכב שהותקף אכן נשא אמצעי לחימה או שימש להסעה אזרחית בלבד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/israeli-military-says-it-struck-weapons-shipment-lebanon-intended-hezbollah",
       "published_at": "2026-12-30T16:46:28+00:00"
      }
     ],
     "places": [
      {
       "name": "טריפולי, לבנון",
       "lat": 34.4374,
       "lon": 35.8349
      }
     ]
    },
    {
     "id": "IRAN-12310711-12",
     "title": "תיאום תגובה אזורית בתוך ציר ההתנגדות לאחר חיסול בכיר חזבאללה",
     "summary": "בכיר בארגון חזבאללה מסר כי התקיימה הערכת מצב משותפת בין גורמי הציר הכולל את איראן, חזבאללה, החות'ים ומיליציות עיראקיות, וסוכם כי ההסלמה הישראלית תיענה בתגובה.",
     "axis": "ישראל - שלוחות איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T15:12:25+00:00",
     "last_update_at": "2026-12-30T15:12:25+00:00",
     "what_is_not_verified": "פרטי התגובה הצבאית המתוכננת של הציר ומועדה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/lebanon-braces-turbulent-new-year-hezbollah-stand-collides-israeli",
       "published_at": "2026-12-30T15:12:25+00:00"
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
     "id": "IRAN-12310711-13",
     "title": "טענה לחיסול מדען גרעין איראני בפיצוץ רכבו",
     "summary": "בערוץ טלגרם צוטט דיווח מסוכנות תסנים לפיו ישראל התנקשה בחיי מדען גרעין איראני באמצעות פיצוץ מכוניתו כעשרה ימים קודם לכן.",
     "axis": "ישראל - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T11:53:49+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T11:53:49+00:00",
     "last_update_at": "2026-12-30T11:53:49+00:00",
     "what_is_not_verified": "זהות המדען, נסיבות הפיצוץ והאימות הרשמי לקיום האירוע.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95526",
       "published_at": "2026-12-30T11:53:49+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "ההחלטה של נשיא ארה\"ב לפתוח בתקיפה מיידית במתחם הר המכוש או ביעדים אחרים באיראן.",
    "האחראים הישירים להנחת המוקשים הימיים שפגעו בשש מכליות מחוץ למצר הורמוז.",
    "החשד שיועצו של ח'אמנאי, עלי שמח'אני, פעל בשירות ביון זר בעת חיסול המנהיג.",
    "הדיווח לפיו ישראל התנקשה בחיי מדען גרעין איראני בפיצוץ רכבו.",
    "יכולתה וכוונתה של איראן להשתמש בנשק כימי נגד ישראל.",
    "היקף מאגרי הטילים והמשגרים שנותרו ברשות איראן לפי הדלפות המודיעין האמריקני."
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
     "value": 3.3227,
     "unit": "ILS",
     "change_pct": 0.1,
     "source_id": "src_ecb",
     "as_of": "2026-12-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ארצות הברית",
     "declared": [
      "הפעלת לחץ כלכלי וסנקציות לעצירת פעילות המשטר האיראני ובידוד טיסותיו."
     ],
     "inferred": [
      "שימוש באיום צבאי ישיר להרתעת איראן מפגיעה בחופש השיט ובאינטרסים אמריקניים במפרץ.",
      "הגבלת יכולת התגובה וההתחמשות של איראן לפני כניסת שינויים פוליטיים בקונגרס."
     ],
     "forecast": [
      "המשך התלבטות בממשל לגבי היקף המבצע הצבאי לנוכח חשש מעליית מחירי האנרגיה העולמיים."
     ]
    },
    {
     "actor": "איראן",
     "declared": [
      "הוצאה לפועל של נקמה ודאית על חיסול מנהיג המהפכה עלי ח'אמנאי.",
      "עמידה איתנה מול המערכה הצבאית האמריקנית והמשך הפעילות בציר ההתנגדות."
     ],
     "inferred": [
      "שיבוש תנועת הנפט במצר הורמוז כמנוף לחץ על הכלכלה הבינלאומית ועל ארה\"ב.",
      "שימור מאגרי הטילים הקיימים לצורך הרתעה הדדית והימנעות מקריסה פנימית."
     ],
     "forecast": [
      "החרפת העימות האסימטרי בנתיבי השיט והידוק שיתוף הפעולה הצבאי עם השלוחות האזוריות."
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "סיכול העברות אמצעי לחימה מתקדמים לידי שלוחות איראן בלבנון ובאזור."
     ],
     "inferred": [
      "היערכות מקדימה לספיגת מטחי תגובה מאיראן ומניעת הפתעה צבאית באמצעות כוננות שיא.",
      "פגיעה ממושכת ביכולותיה האסטרטגיות של איראן ובמערכי הגרעין והטילים שלה."
     ],
     "forecast": [
      "המשך תקיפות ממוקדות נגד שיירות נשק והגברת המוכנות של מערכי ההגנה והעורף."
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/31/iran-war-live-more-tankers-catch-fire-after-hitting-strait-of-hormuz-mines?traffic_source=rss",
     "accessed_at": "2026-12-31T07:11:35+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/israeli-military-says-it-struck-weapons-shipment-lebanon-intended-hezbollah",
     "accessed_at": "2026-12-31T07:11:35+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/31/trump-us-mulling-new-iran-strikes-reports",
     "accessed_at": "2026-12-31T07:11:35+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612304170",
     "accessed_at": "2026-12-31T07:11:35+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86364173/Araghchi-Attack-on-Minab-was-deliberate-carried-out-using-American",
     "accessed_at": "2026-12-31T07:11:35+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22180486",
     "accessed_at": "2026-12-31T07:11:35+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1404114",
     "accessed_at": "2026-12-31T07:11:35+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/lebanon-braces-turbulent-new-year-hezbollah-stand-collides-israeli",
     "accessed_at": "2026-12-31T07:11:35+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136195",
     "accessed_at": "2026-12-31T07:11:35+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95526",
     "accessed_at": "2026-12-31T07:11:35+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383968716",
     "accessed_at": "2026-12-31T07:11:35+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/skt5kpqzqx",
     "accessed_at": "2026-12-31T07:11:35+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-30T17:57:54+00:00",
  "changes": {
   "IRAN-12310711-01": {
    "kind": "new"
   },
   "IRAN-12310711-02": {
    "kind": "possible",
    "prev": "תנאי איראן לפתיחת מצר הורמוז ומגעים עם ארצות הברית",
    "score": 0.467
   },
   "IRAN-12310711-03": {
    "kind": "new"
   },
   "IRAN-12310711-04": {
    "kind": "new"
   },
   "IRAN-12310711-05": {
    "kind": "new"
   },
   "IRAN-12310711-06": {
    "kind": "new"
   },
   "IRAN-12310711-07": {
    "kind": "new"
   },
   "IRAN-12310711-08": {
    "kind": "new"
   },
   "IRAN-12310711-09": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "היערכות בישראל להגנה מפני אפשרות של נשק כימי איראני",
    "score": 0.65
   },
   "IRAN-12310711-10": {
    "kind": "new"
   },
   "IRAN-12310711-11": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "תקיפה ישראלית נגד משלוח אמל\"ח עבור חזבאללה בטריפולי",
    "score": 1.0
   },
   "IRAN-12310711-12": {
    "kind": "new"
   },
   "IRAN-12310711-13": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "האשמות איראן על חיסול מדען ואיש בסיג בפיצוץ רכב באזור טהראן",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-31T0712__ukraine-202612310712.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-31T07:12:47+00:00",
   "window": {
    "from": "2026-12-30T07:12:47+00:00",
    "to": "2026-12-31T07:12:47+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612310712"
   },
   "summary": "הפסקת אש זמנית של ארבעים ושמונה שעות לרגל השנה האזרחית החדשה נכנסה לתוקפה בחסות תיווך אמריקאי, לצד השלמת עסקת חילופי שבויים בגבול בלארוס. שעות ספורות לפני נצירת האש החליפו הצדדים מהלומות אוויריות קשות שכללו מתקפה רוסית נרחבת על רשת החשמל של ערי אוקראינה ותקיפת כטב\"מים אוקראינית קטלנית במחוז קורסק. הלחימה הקרקעית נמשכת בעוצמה גבוהה במוקדי החיכוך בדונבאס, בהם גזרת קוסטנטיניבקה ונפת פוקרובסק.",
   "fronts": [
    {
     "name": "גזרת קוסטנטיניבקה",
     "status": "קרבות עזים ולחימה אינטנסיבית"
    },
    {
     "name": "גזרת פוקרובסק (ביליצקה)",
     "status": "התקדמות של כוחות רוסיים"
    },
    {
     "name": "מחוז קורסק (לגוב)",
     "status": "תקיפות כטב\"מים ופגיעה בתשתיות"
    },
    {
     "name": "עומק אוקראינה (קייב, חרקוב, דניפרו, זפוריז'יה, סומי, צ'רניהיב)",
     "status": "פגיעות קשות בתשתיות אנרגיה וחשמל ממתקפות טילים וכטב\"מים"
    },
    {
     "name": "גבול אוקראינה-בלארוס (נובה הוטה)",
     "status": "מוקד לוגיסטי לחילופי שבויי מלחמה"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12310712-01",
     "title": "כניסת הפסקת האש של השנה האזרחית החדשה לתוקף ופיקוח אמריקאי",
     "summary": "הפסקת אש בת ארבעים ושמונה שעות נכנסה לתוקף בסוף שלושים בדצמבר ומתוכננת להימשך עד אחד בינואר. פיקוד אירופה של צבא ארצות הברית מפעיל מנגנון מעקב לתיאום ושקיפות בין הצדדים.",
     "axis": "מדיני / כללי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T21:01:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T21:10:28+00:00",
     "last_update_at": "2026-12-31T06:49:42+00:00",
     "what_is_not_verified": "מידת השמירה המלאה על הפסקת האש בכל החזיתות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_8c69798bdc7c6de0",
       "url": "https://www.bbc.co.uk/news/articles/ckz66dxqwvqyo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-31T06:49:42+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_8c69798bdc7c6de0",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/31/8070178/",
       "published_at": "2026-12-31T05:59:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_8c69798bdc7c6de0",
       "url": "https://kyivindependent.com/us-monitors-new-year-ceasefire-as-2nd-russia-ukraine-holiday-truce-underway/",
       "published_at": "2026-12-31T05:46:13+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_8c69798bdc7c6de0",
       "url": "https://www.ukrinform.net/rubric-ato/4200525-new-year-ceasefire-to-cover-all-of-ukraine-and-black-sea.html",
       "published_at": "2026-12-31T05:22:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_8c69798bdc7c6de0",
       "url": "https://www.theguardian.com/world/2026/dec/31/ukraine-war-briefing-new-year-truce-begins-russia",
       "published_at": "2026-12-31T01:08:01+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_8c69798bdc7c6de0",
       "url": "https://meduza.io/en/news/2026/12/31/new-year-s-ceasefire-between-russia-and-ukraine-takes-effect",
       "published_at": "2026-12-30T21:43:56+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_8c69798bdc7c6de0",
       "url": "https://t.me/alexmehacarmel/50886",
       "published_at": "2026-12-30T21:10:28+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12310712-02",
     "title": "ביצוע חילופי שבויי מלחמה בגבול בלארוס",
     "summary": "רוסיה ואוקראינה ביצעו חילופי שבויי מלחמה במתכונת של שלוש מאות וחמישים תמורת שלוש מאות וחמישים במעבר הגבול נובה הוטה, בעקבות סיכומים בתיווך אמריקאי שהושגו באבו דאבי.",
     "axis": "משא ומתן ושבויים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T18:33:54+00:00",
     "last_update_at": "2026-12-31T05:34:00+00:00",
     "what_is_not_verified": "מועד השלמת השלב הבא המתוכנן לאחר השנה החדשה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/31/8070177/",
       "published_at": "2026-12-31T05:34:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/31/ukraine-war-briefing-new-year-truce-begins-russia",
       "published_at": "2026-12-31T01:08:01+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/30/russia-and-ukraine-swap-350-prisoners-each-at-the-belarusian-border-continuing-the-war-s-largest-exchange",
       "published_at": "2026-12-30T18:33:54+00:00"
      }
     ],
     "places": [
      {
       "name": "הומל, בלארוס",
       "lat": 52.4239,
       "lon": 31.0132
      },
      {
       "name": "נובה הוטה, בלארוס",
       "lat": 53.6867,
       "lon": 25.573
      }
     ]
    },
    {
     "id": "UKRAINE-12310712-03",
     "title": "תקיפה אוקראינית קטלנית בעיר לגוב במחוז קורסק",
     "summary": "רשויות ברוסיה דיווחו על תקיפה אווירית של כלי טיס בלתי מאוישים בעיר לגוב במחוז קורסק, שגרמה לעשרות נפגעים, הרס מבנים ופגיעה בתשתיות חשמל.",
     "axis": "עומק רוסיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T21:38:11+00:00",
     "last_update_at": "2026-12-31T06:42:16+00:00",
     "what_is_not_verified": "מספר ההרוגים המדויק (נע בין שמונה עשר לתשעה עשר לפי מקורות שונים) והיעדר תגובה אוקראינית רשמית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/emergencies/2243823",
       "published_at": "2026-12-31T06:42:16+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-governor-claims-ukrainian-attack-on-kursk-oblast-killed-18-injured-40/",
       "published_at": "2026-12-30T22:25:54+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/31/new-year-s-ceasefire-between-russia-and-ukraine-takes-effect",
       "published_at": "2026-12-30T21:43:56+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50887",
       "published_at": "2026-12-30T21:38:11+00:00"
      }
     ],
     "places": [
      {
       "name": "לגוב, רוסיה",
       "lat": 51.6907,
       "lon": 35.284
      }
     ]
    },
    {
     "id": "UKRAINE-12310712-04",
     "title": "מתקפת טילים וכטב\"מים רוסית נרחבת על ערי ותשתיות אוקראינה טרם הפסקת האש",
     "summary": "שעות לפני כניסת הפסקת האש לתוקף תקפו כוחות רוסיים באמצעות טילים וכלי טיס בלתי מאוישים מטרות תשתית אנרגיה בערים רבות, והביאו לניתוקי חשמל באזורים נרחבים כולל קייב.",
     "axis": "עומק אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T20:05:19+00:00",
     "last_update_at": "2026-12-31T01:08:01+00:00",
     "what_is_not_verified": "היקף הנזק המלא לרשת החשמל הארצית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/31/ukraine-war-briefing-new-year-truce-begins-russia",
       "published_at": "2026-12-31T01:08:01+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/30/ukraine-hit-by-huge-missile-and-drone-attack-on-eve-of-new-year-ceasefire",
       "published_at": "2026-12-30T23:18:16+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/31/new-year-s-ceasefire-between-russia-and-ukraine-takes-effect",
       "published_at": "2026-12-30T21:43:56+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-drone-attack-critically-injures-12-day-old-baby-in-kherson-hours-before-new-years-ceasefire/",
       "published_at": "2026-12-30T20:05:19+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      },
      {
       "name": "חרסון, אוקראינה",
       "lat": 46.6401,
       "lon": 32.6144
      }
     ]
    },
    {
     "id": "UKRAINE-12310712-05",
     "title": "התקדמות כוחות רוסיים במחוז דונצק וקרבות בחזית קוסטנטיניבקה",
     "summary": "אנליסטים צבאיים אוקראינים דיווחו על התקדמות רוסית ליד ביליצקה בנפת פוקרובסק, בעוד הצבא האוקראיני דיווח על מעל מאה היתקלויות קרביות לאורך החזית, עם מוקד לחימה מרכזי בגזרת קוסטנטיניבקה.",
     "axis": "דונבאס",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T03:45:00+00:00",
     "last_update_at": "2026-12-31T06:55:00+00:00",
     "what_is_not_verified": "עומק ההתקדמות המדויק סמוך לביליצקה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4200537-war-update-114-clashes-on-front-line-over-past-day-kostiantynivka-sector-sees-fiercest-fighting.html",
       "published_at": "2026-12-31T06:55:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/31/8070174/",
       "published_at": "2026-12-31T03:45:00+00:00"
      }
     ],
     "places": [
      {
       "name": "ביליצקה, אוקראינה",
       "lat": 48.4078,
       "lon": 37.1765
      },
      {
       "name": "קוסטנטיניבקה, אוקראינה",
       "lat": 48.5349,
       "lon": 37.6924
      }
     ]
    },
    {
     "id": "UKRAINE-12310712-06",
     "title": "דיווחים רוסיים על תקיפות אוקראיניות בגורלובקה ואנטרציט",
     "summary": "גורמים רשמיים באזורים הנתונים לשליטה רוסית דיווחו על תקיפות של צבא אוקראינה באזור גורלובקה ובאנטרציט שבמחוז לוהנסק, שגרמו לנפגעים.",
     "axis": "דונבאס",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T20:33:31+00:00",
     "last_update_at": "2026-12-30T23:40:01+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק באנטרציט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2243763",
       "published_at": "2026-12-30T23:40:01+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/politics/2243737",
       "published_at": "2026-12-30T20:33:31+00:00"
      }
     ],
     "places": [
      {
       "name": "גורלובקה, אוקראינה",
       "lat": 48.3059,
       "lon": 38.0028
      },
      {
       "name": "אנטרציט, אוקראינה",
       "lat": 48.1164,
       "lon": 39.0886
      }
     ]
    },
    {
     "id": "UKRAINE-12310712-07",
     "title": "פרסום נתוני אבדות הצבא הרוסי על ידי המטה הכללי של אוקראינה",
     "summary": "צבא אוקראינה דיווח כי ביממה האחרונה נהרגו ונפצעו קרוב לאלפיים חיילים רוסים, והציג פירוט אבדות של אמצעי לחימה מאז תחילת הפלישה.",
     "axis": "נתוני לחימה",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T04:42:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T04:42:00+00:00",
     "last_update_at": "2026-12-31T06:10:00+00:00",
     "what_is_not_verified": "אימות עצמאי לנתוני הנפגעים והציוד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_090e244dc0d16b5d",
       "url": "https://www.ukrinform.net/rubric-ato/4200530-russias-war-casualty-toll-in-ukraine-up-by-1933-over-past-day.html",
       "published_at": "2026-12-31T06:10:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_090e244dc0d16b5d",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/31/8070176/",
       "published_at": "2026-12-31T04:42:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12310712-08",
     "title": "היערכות למגעים מדיניים באבו דאבי ודחיית עמדת מוסקבה בידי קייב",
     "summary": "עוזר מדיני בקרמלין מסר כי שליחים אמריקאים פועלים לכינוס סבב שיחות באבו דאבי בינואר. במקביל, נשיא אוקראינה דחה את הטענות לפיהן רוסיה חותרת לשלום והגדיר את מתקפותיה כהוכחה לחוסר רצונה בהפוגה.",
     "axis": "משא ומתן ומדיני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T18:55:00+00:00",
     "last_update_at": "2026-12-31T01:08:01+00:00",
     "what_is_not_verified": "קיומו ומועדו הוודאי של סבב השיחות באבו דאבי בינואר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/31/ukraine-war-briefing-new-year-truce-begins-russia",
       "published_at": "2026-12-31T01:08:01+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/all-he-really-wants-is-to-inflict-pain-zelensky-rebuffs-trumps-claim-putin-wants-peace/",
       "published_at": "2026-12-30T18:55:00+00:00"
      }
     ],
     "places": [
      {
       "name": "אבו דאבי, איחוד האמירויות",
       "lat": 24.4538,
       "lon": 54.3774
      }
     ]
    }
   ],
   "not_verified": [
    "מספר ההרוגים המדויק בתקיפה בעיר לגוב (דיווחים שנעים בין 18 ל-19 הרוגים)",
    "מידת ההקפדה המוחלטת על הפסקת האש לאורך כל קווי המגע",
    "היקף אבדות החיילים והציוד הרוסי שנמסרו בידי צבא אוקראינה",
    "קיום מועד מדויק לסבב שיחות משא ומתן באבו דאבי בינואר"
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
     "value": 1.0597,
     "unit": "USD",
     "change_pct": -0.61,
     "source_id": "src_ecb",
     "as_of": "2026-12-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "שחרור שבויי מלחמה ושמירה על עצמאות המדינה",
      "הגנה על מרחב האוויר והמשך יירוט איומים אוויריים"
     ],
     "inferred": [
      "הפעלת לחץ בעומק השטח הרוסי באמצעות פגיעה במטרות שלטון ותשתית במחוזות סמוכים",
      "המחשת חוסר האמינות של מוסקבה במגעים מדיניים בעיני המערב"
     ],
     "forecast": [
      "המשך חידוש המתקפות האוויריות לאחר תום ארבעים ושמונה שעות ההפוגה",
      "המשך מאמצים להשלמת פעימות חילופי שבויים נוספות בינואר"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "המשך חיזוק השותפות האסטרטגית עם סין והיענות להסדרי חילופי שבויים",
      "שמירה על הפסקת האש תוך הבטחה להגיב בהתאם על כל הפרה"
     ],
     "inferred": [
      "שחיקת כושר העמידה האזרחי והאנרגטי של אוקראינה במהלך החורף",
      "הרחבת השליטה הקרקעית בנפות מחוז דונצק לפני הגעה לשיחות מדיניות"
     ],
     "forecast": [
      "חידוש מתקפות הטילים והכטב\"מים על רשת החשמל מיד עם סיום הפוגת החג",
      "המשך ניסיונות התקדמות מוגבלים בצירי פוקרובסק וקוסטנטיניבקה"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "הפעלת מנגנון מעקב בפיקוד אירופה להבטחת שקיפות ותקשורת בין הצדדים",
      "תיווך הפסקות אש וסבבי שיחות לקראת סיום המלחמה"
     ],
     "inferred": [
      "יצירת מסגרת הדרגתית להפחתת הסלמה שתאפשר מגעים ישירים באבו דאבי",
      "צמצום הסיכונים להתרחבות הלחימה תוך מעורבות מבוקרת"
     ],
     "forecast": [
      "קידום פעימת הפסקת האש השלישית סביב חג המולד האורתודוקסי בינואר",
      "המשך ניטור מודיעיני וטכנולוגי של מהלכי הצדדים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/ckz66dxqwvqyo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-31T07:12:47+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/31/ukraine-war-briefing-new-year-truce-begins-russia",
     "accessed_at": "2026-12-31T07:12:47+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/all-he-really-wants-is-to-inflict-pain-zelensky-rebuffs-trumps-claim-putin-wants-peace/",
     "accessed_at": "2026-12-31T07:12:47+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/31/new-year-s-ceasefire-between-russia-and-ukraine-takes-effect",
     "accessed_at": "2026-12-31T07:12:47+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/31/8070176/",
     "accessed_at": "2026-12-31T07:12:47+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2243737",
     "accessed_at": "2026-12-31T07:12:47+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50887",
     "accessed_at": "2026-12-31T07:12:47+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4200530-russias-war-casualty-toll-in-ukraine-up-by-1933-over-past-day.html",
     "accessed_at": "2026-12-31T07:12:47+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-30T18:01:54+00:00",
  "changes": {
   "UKRAINE-12310712-01": {
    "kind": "new"
   },
   "UKRAINE-12310712-02": {
    "kind": "possible",
    "prev": "החלפת מאות שבויי מלחמה בין רוסיה לאוקראינה",
    "score": 0.467
   },
   "UKRAINE-12310712-03": {
    "kind": "new"
   },
   "UKRAINE-12310712-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתקפות אוויריות רוסיות על מתקני אנרגיה ותשתיות באוקראינה",
    "score": 1.0
   },
   "UKRAINE-12310712-05": {
    "kind": "new"
   },
   "UKRAINE-12310712-06": {
    "kind": "possible",
    "prev": "פגיעות וקורבנות באזורי גבול ברוסיה מתקיפות אוקראיניות",
    "score": 0.467
   },
   "UKRAINE-12310712-07": {
    "kind": "possible",
    "prev": "תקיפת צבא אוקראינה נגד מטרות צבאיות רוסיות בשטחים כבושים",
    "score": 0.467
   },
   "UKRAINE-12310712-08": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-31T0715__north-202612310715.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-31T07:15:24+00:00",
   "window": {
    "from": "2026-12-30T07:15:24+00:00",
    "to": "2026-12-31T07:15:24+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612310715"
   },
   "summary": "הזירה הצפונית מתאפיינת בלחימה וחיכוך נמשכים בגבול לבנון הכוללים תקיפות אוויריות של צה\"ל והשמדת תשתיות של חיזבאללה, לצד עימותים וחילופי אש במרחב האבטחה בדרום סוריה. במקביל, נרשמת מתיחות מדינית סביב נסיגתו המתוכננת של כוח יוניפי\"ל מלבנון והכחשות לבנוניות בנוגע להברחות אמל\"ח דרך צפון המדינה.",
   "fronts": [
    {
     "name": "חזית לבנון וחיזבאללה",
     "status": "פעיל - תקיפות אוויריות, השמדת תת-קרקע והסלמה מול חיזבאללה"
    },
    {
     "name": "חזית סוריה",
     "status": "פעיל - פעילות מבצעית במרחב האבטחה, חילופי אש ותקיפות במסוקים"
    }
   ],
   "events": [
    {
     "id": "NORTH-12310715-01",
     "title": "ירי לעבר כוחות צה\"ל בדרום סוריה",
     "summary": "בוצע ירי לעבר כוחות צה\"ל במרחב האבטחה בדרום סוריה, ללא נפגעים, והכוחות פתחו בסריקות בליווי כלי טיס.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T19:36:17+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T19:36:17+00:00",
     "last_update_at": "2026-12-31T06:46:01+00:00",
     "what_is_not_verified": "זהות היורים אינה מפורטת מעבר לדיווח על אש מחבלים או ירי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136198",
       "published_at": "2026-12-31T06:46:01+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50889",
       "published_at": "2026-12-30T23:35:59+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383968713",
       "published_at": "2026-12-30T19:49:33+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25936",
       "published_at": "2026-12-30T19:45:21+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95537",
       "published_at": "2026-12-30T19:36:17+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12310715-02",
     "title": "תקיפת פיר תת-קרקעי בזבקין שבדרום לבנון",
     "summary": "צה\"ל תקף והשמיד פיר תת-קרקעי של חיזבאללה בסמוך למסגד באזור זבקין.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T21:55:28+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T21:55:28+00:00",
     "last_update_at": "2026-12-31T06:40:18+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136196",
       "published_at": "2026-12-31T06:40:18+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h1zx9afmme",
       "published_at": "2026-12-30T22:18:09+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/defense/article/22180318",
       "published_at": "2026-12-30T21:58:27+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1404141",
       "published_at": "2026-12-30T21:57:38+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25937",
       "published_at": "2026-12-30T21:55:28+00:00"
      }
     ],
     "places": [
      {
       "name": "זבקין, לבנון",
       "lat": 33.1644,
       "lon": 35.2665
      }
     ]
    },
    {
     "id": "NORTH-12310715-03",
     "title": "תקיפת רכב בצפון לבנון",
     "summary": "כלי טיס ישראלי תקף אוטובוס נוסעים בעל לוחיות רישוי סוריות באזור טריפולי שבצפון לבנון. ישראל טענה כי שימש להעברת אמל\"ח לחיזבאללה, בעוד לבנון וחיזבאללה הכחישו זאת.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T14:30:29+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T14:30:29+00:00",
     "last_update_at": "2026-12-31T00:45:45+00:00",
     "what_is_not_verified": "הטענה הישראלית שמדובר במשלוח נשק לחיזבאללה מול הטענה הלבנונית שלא נמצאו נשק או תחמושת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_al_jazeera",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/31/aje-onl-nf_israeli-drone-strikes-syrian-bus-in-north-lebanon-301226?traffic_source=rss",
       "published_at": "2026-12-31T00:45:45+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_al_jazeera",
       "url": "https://www.ynet.co.il/news/article/h1zx9afmme",
       "published_at": "2026-12-30T22:18:09+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_al_jazeera",
       "url": "https://english.almanar.com.lb/article/169902/",
       "published_at": "2026-12-30T19:57:40+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_al_jazeera",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/hezbollah-denies-arms-bus-hit-israel",
       "published_at": "2026-12-30T19:02:04+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_al_jazeera",
       "url": "https://www.al-monitor.com/originals/2026/12/israeli-military-says-it-struck-weapons-shipment-lebanon-intended-hezbollah",
       "published_at": "2026-12-30T16:46:28+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_al_jazeera",
       "url": "https://www.al-monitor.com/originals/2026/12/israel-says-hezbollah-arms-shipment-hit-rare-strike-lebanons-tripoli",
       "published_at": "2026-12-30T16:07:40+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_al_jazeera",
       "url": "https://www.newarab.com/news/israeli-army-strikes-bus-tripoli-northern-lebanon",
       "published_at": "2026-12-30T15:32:14+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_al_jazeera",
       "url": "https://t.me/alexmehacarmel/50877",
       "published_at": "2026-12-30T15:23:20+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_al_jazeera",
       "url": "https://t.me/alexmehacarmel/50874",
       "published_at": "2026-12-30T14:56:05+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_al_jazeera",
       "url": "https://t.me/lelotsenzura/95531",
       "published_at": "2026-12-30T14:30:29+00:00"
      }
     ],
     "places": [
      {
       "name": "טריפולי, לבנון",
       "lat": 34.4374,
       "lon": 35.8349
      }
     ]
    },
    {
     "id": "NORTH-12310715-04",
     "title": "מסירת גופות הרוגים מסוריה ליד רמת הגולן",
     "summary": "סוריה קיבלה מכוחות האו\"ם ליד קוניטרה את גופותיהם של שישה גברים שנהרגו בידי כוחות ישראל מוקדם יותר החודש באזור גבול רמת הגולן.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T21:14:38+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T21:14:38+00:00",
     "last_update_at": "2026-12-30T22:38:49+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_afp",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/syria-receives-bodies-six-men-killed-israel-near-golan-heights",
       "published_at": "2026-12-30T22:38:49+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_afp",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-helicopter-fire-wounds-civilian-syrias-daraa",
       "published_at": "2026-12-30T21:14:38+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12310715-05",
     "title": "סיום מנדט יוניפי\"ל בלבנון",
     "summary": "כוח שמירת השלום של האו\"ם יוניפי\"ל מסיים את תפקידו, והוכרז תהליך נסיגה ופירוק מדורג שיימשך עד סוף 2027.",
     "axis": "לבנון וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T22:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-30T22:00:00+00:00",
     "last_update_at": "2026-12-31T03:03:33+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_al_jazeera",
       "url": "https://www.aljazeera.com/news/2026/12/31/guterres-praises-unifil-mission-in-lebanon-as-peacekeepers-mandate-ends?traffic_source=rss",
       "published_at": "2026-12-31T03:03:33+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_al_jazeera",
       "url": "https://www.maariv.co.il/breaking-news/article-1404145",
       "published_at": "2026-12-30T23:41:09+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_al_jazeera",
       "url": "https://www.aa.com.tr/en/middle-east/unifil-concludes-mandate-in-lebanon-begins-one-year-withdrawal-process/4176330",
       "published_at": "2026-12-30T22:14:41+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_al_jazeera",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22179553",
       "published_at": "2026-12-30T22:00:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12310715-06",
     "title": "ירי במסוק ישראלי והתקפות בדרום סוריה",
     "summary": "אש מסוקים ישראלי פצעה אזרחי אחד ונרשמה הפגזה בכפר עבידין במחוז דרעא.",
     "axis": "סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T21:14:38+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T21:14:38+00:00",
     "last_update_at": "2026-12-30T21:59:51+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-forces-injure-several-civilians-abduct-two-in-southern-syria-incursion/4176325",
       "published_at": "2026-12-30T21:59:51+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-helicopter-fire-wounds-civilian-syrias-daraa",
       "published_at": "2026-12-30T21:14:38+00:00"
      }
     ],
     "places": [
      {
       "name": "עבידין, סוריה",
       "lat": 32.7805,
       "lon": 35.8247
      },
      {
       "name": "דרעא, סוריה",
       "lat": 32.6228,
       "lon": 36.1068
      }
     ]
    }
   ],
   "not_verified": [
    "האם האוטובוס שהותקף בטריפולי אכן הוביל אמצעי לחימה לחיזבאללה או הובלו בו אזרחים בלבד",
    "קיומו של אור ירוק אמריקאי למבצע קרקעי רחב בעומק לבנון"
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
     "value": 3.3227,
     "unit": "ILS",
     "change_pct": 0.1,
     "source_id": "src_ecb",
     "as_of": "2026-12-30T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "הסרת איומים על אזרחי המדינה והכוחות",
      "מניעת שיקום כוחו הצבאי של חיזבאללה"
     ],
     "inferred": [
      "אכיפת חופש פעולה מבצעי בכל מרחב לבנון וסוריה",
      "תגובה צבאית אגרסיבית לכל ניסיון התבססות או הברחת אמל\"ח"
     ],
     "forecast": [
      "המשך תקיפות ממוקדות נגד תשתיות חיזבאללה",
      "שימור נוכחות ופעילות במרחבי האבטחה בסוריה"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "דחיית הטענות על הברחת נשק באוטובוסים אזרחיים",
      "התנגדות להסכמי מסגרת ופגיעה בריבונות לבנון"
     ],
     "inferred": [
      "ניסיון להציג את התקיפות הישראליות כהפרה של ההסכמים",
      "שימור יכולות במסווה אזרחי"
     ],
     "forecast": [
      "המשך גינויים מדיניים ואיומים בהסלמה",
      "היערכות חשאית לחידוש העימות לכשיתאפשר"
     ]
    },
    {
     "actor": "לבנון (רשמי / צבא)",
     "declared": [
      "הכחשת הימצאות נשק באוטובוסים אזרחיים",
      "חקירת האירועים סביב התקיפה בצפון המדינה"
     ],
     "inferred": [
      "חולשה מול הפעילות הצבאית הישראלית לצד לחץ פנימי גובר"
     ],
     "forecast": [
      "המשך דרישה לבלימת תקיפות ישראליות בשטחן",
      "התמודדות עם פירוק יוניפי\"ל והשלכותיו"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/31/guterres-praises-unifil-mission-in-lebanon-as-peacekeepers-mandate-ends?traffic_source=rss",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/169902/",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/israel-says-hezbollah-arms-shipment-hit-rare-strike-lebanons-tripoli",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/israeli-forces-injure-several-civilians-abduct-two-in-southern-syria-incursion/4176325",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22179553",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1404145",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israeli-helicopter-fire-wounds-civilian-syrias-daraa",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/israeli-army-strikes-bus-tripoli-northern-lebanon",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136196",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50874",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25937",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95531",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383968713",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/h1zx9afmme",
     "accessed_at": "2026-12-31T07:15:24+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-30T18:24:17+00:00",
  "changes": {
   "NORTH-12310715-01": {
    "kind": "possible",
    "prev": "מעבר לשימוש בלירה סורית והגבלת הלירה הטורקית בצפון-מערב סוריה",
    "score": 0.467
   },
   "NORTH-12310715-02": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "סיום משימת חטיבת כפיר בדרום לבנון",
    "score": 0.65
   },
   "NORTH-12310715-03": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "תקיפת אוטובוס בצפון לבנון על ידי כוחות ישראליים",
    "score": 1.0
   },
   "NORTH-12310715-04": {
    "kind": "possible",
    "prev": "החזרת שש גופות מחבלים לסוריה",
    "score": 0.467
   },
   "NORTH-12310715-05": {
    "kind": "new"
   },
   "NORTH-12310715-06": {
    "kind": "new"
   }
  }
 }
};
